# -*- coding: utf-8 -*-
"""Independent refuter: own arithmetic and simulators (no check.py, no archlib). ASCII output."""
import json, pathlib, re
HERE = pathlib.Path(__file__).resolve().parent
E = json.loads((HERE.parents[1] / "raw" / (HERE.name + ".json")).read_text(encoding="utf-8"))
Q = {(q["num"], q.get("part")): q for q in E["questions"]}
H = "\u05d0\u05d1\u05d2\u05d3"          # part letters
def sol(n, p=None): return Q[n, H[p] if p is not None else None]["solution"]
def blk(n, p=None, i=0): return re.findall(r"```\n(.*?)\n```", sol(n, p), re.S)[i]
def ans(n, p=None): return [s["answer"] for s in Q[n, H[p] if p is not None else None]["steps"] if s["type"] == "numeric"]
def micro(text, ac, m, ind, post):
    """post=False: condition sampled before the clock edge (slides 31-32). post=True: after the micro-operation."""
    rom, lab, at = {}, {}, 0
    for l in text.splitlines():
        l = l.split("/")[0].strip()
        if l.startswith("ORG"): at = int(l[3:]); continue
        if ":" in l: n, l = l.split(":"); lab[n] = at
        if l.strip(): rom[at] = l.split(); at += 1
    mem = {0x123: m & 65535, 0x55: 0x123}; ar = 0x55 if ind else 0x123
    dr = ind << 15 | 0x6000 | ar; ac &= 65535; car = 48
    for _ in range(400000):
        op, cd, br, ad = rom[car]                      # KeyError = ran into empty control memory
        t = {"U": 1, "I": dr >> 15, "S": ac >> 15, "Z": ac == 0}
        o = (ac, dr)
        if op == "READ": dr = mem[ar]
        elif op == "WRITE": mem[ar] = o[1]
        elif op == "ACTDR": dr = o[0]
        elif op != "NOP":
            ac = {"DRTAC": o[1], "ADD": sum(o), "SUB": o[0] - o[1], "COM": ~o[0], "INCAC": o[0] + 1, "SHL": o[0] * 2, "SHR": o[0] // 2}[op] & 65535
        if post: t = {"U": 1, "I": dr >> 15, "S": ac >> 15, "Z": ac == 0}
        if not t[cd]: car += 1; continue
        if br == "CALL": dr = mem[ar]; ar = dr & 2047; car += 1; continue
        if ad == "FETCH": return mem[0x123]
        car = car + 1 if ad == "NEXT" else lab[ad]
def s16(x): return x - 65536 if x >> 15 else x
def basic(mem, pc, ac=0, stop=None, n=50):
    """mini basic computer: returns ac, e, pc, mem, clocks, trace"""
    mem = dict(mem); e = clk = 0; tr = []
    while pc != stop and n:
        n -= 1; ir = mem[pc]; tr.append(pc); pc += 1; op = ir >> 12 & 7; a = ir & 4095
        if op == 7:
            clk += 4
            if ir == 0x7800: ac = 0
            elif ir == 0x7400: e = 0
            elif ir == 0x7200: ac ^= 65535
            elif ir == 0x7100: e ^= 1
            elif ir == 0x7080: ac, e = ac >> 1 | e << 15, ac & 1
            elif ir == 0x7020: ac = ac + 1 & 65535
            elif ir == 0x7008: pc += ac >> 15
            elif ir == 0x7001: break
            else: assert ir in (0xF080, 0xF400), hex(ir)
            continue
        if ir >> 15: a = mem[a] & 4095
        if op == 1: ac += mem[a]; e = ac >> 16; ac &= 65535; clk += 6
        elif op == 2: ac = mem[a]; clk += 6
        elif op == 3: mem[a] = ac; clk += 5
        elif op == 4: pc = a; clk += 5
        else: assert 0
    return ac, e, pc, mem, clk, tr
def table(text):
    r = text.split("```")[1].strip().splitlines()
    return {int(a, 16): int(v, 16) for a, v in zip(r[0].split()[1:], r[1].split()[1:])}
def code(text): return {int(a, 16): int(v, 16) for a, v in re.findall(r"/ (\w{3}): (\w{4})", text)}
def cache(addrs, bsize, sets, ways):
    c = [[] for _ in range(sets)]; slot = {}; miss = []          # each set: most recent first
    for a in addrs:
        b = a // bsize; s = c[b % sets]
        if b in s: s.remove(b)
        else:
            miss.append(a); w = len(s)
            if w == ways: w = slot.pop(s.pop())
            slot[b] = w
        s.insert(0, b)
    return miss, {(i, i * ways + slot[b]): (b * bsize, k) for i, s in enumerate(c) for k, b in enumerate(s)}
def syndrome(w, odd=0):
    n = 0
    for p in (1, 2, 4, 8, 16):
        if p <= len(w) and (sum(int(b) for i, b in enumerate(w, 1) if i & p) + odd) % 2: n += p
    return n
def flip(w, p): return w[:p - 1] + str(1 - int(w[p - 1])) + w[p:]
def data(w): return "".join(b for i, b in enumerate(w, 1) if i & (i - 1))
def alu(text, k, want):
    rows = [re.split(r"\s{2,}", r.strip()) for r in text.splitlines()[1:]]
    for r in rows:
        s = int("".join(r[:k]), 2)
        for a in range(16):
            for b in range(16):
                A = [a >> i & 1 for i in range(4)]; B = [b >> i & 1 for i in range(4)]
                src = {"A(i)": A, "B(i)": B, "not B(i)": [1 - x for x in B], "0": [0] * 4, "1": [1] * 4, "A(i+1)": A[1:] + A[3:], "A(i-1 mod 4)": A[3:] + A[:3]}
                x, y = (sum(v << i for i, v in enumerate(src[n])) for n in r[k:k + 2])
                assert x + y + int(r[k + 2]) & 15 == want(s, a, b) & 15, (s, a, b)
    assert len(rows) == 2 ** k
def nrzi(d, q=1):
    o = ""
    for c in d: q ^= c == "0"; o += str(int(q))
    return o

cw = "010110110101010010001"; assert syndrome(cw) == 0 and data(cw) == "0101010101010001" and cw in sol(1, 0)
cl = "001101011010100001010"; assert syndrome(cl) == 0 and data(cl) == "1010101010001010" and cl in sol(1, 0)
assert syndrome("110010100101011110110") == 0 and data("110010100101011110110") == "0101010101110110"      # official word: right for 55 76
def frame(v): d = format(v, "08b")[::-1]; return "0" + d + str(d.count("1") % 2) + "1"
assert frame(0x55) + " " + frame(0x51) in sol(1, 1) and round(22 / 19.2, 3) == 1.146
assert nrzi("0101010101110110") == "0011001100001110"                  # official line: same rule and same order
n = nrzi("0101010101010001"); assert n[:8] + " " + n[8:] in sol(1, 2)
n = nrzi("1010101010001010"); assert n[:8] + " " + n[8:] in sol(1, 2)
alu(blk(2, 0), 2, lambda s, a, b: [a + b, a + 1, a >> 1 | a & 8, b][s])
m = table(Q[3, None]["question"]); r = basic(m, 0x22F, 0x4000, 0x235)
assert (r[0], r[2], r[4], r[5]) == (0x5000, 0x235, 22, [0x22F, 0x230, 0x232, 0x233, 0x234])
off = ("ORG 48\nNOP I CALL INDRCT\nNOP S JMP COPY\nNOP Z JMP COPY\nREAD %s JMP CALCUL\nORG 90\nCOPY: ACTDR U JMP NEXT\nWRITE U JMP FETCH\n"
       "CALCUL: SUB Z JMP COPY\nNOP S JMP CPLCOPY\nNOP U JMP CALCUL\nCPLCOPY: ADD U JMP COPY")
for a in range(-4, 40):
    for v in (1, 3, 7, 50):
        want = (a % v if a > 0 else a) & 65535
        for i in (0, 1):
            for post in (0, 1): assert micro(blk(4), a, v, i, post) == want
            assert micro(off % "U", a, v, i, 1) == want                 # SUB Z is right only if tested afterwards
assert micro(off % "U", 15, 3, 0, 0) == 65533
for post in (0, 1):
    try: micro(off % "I", 14, 3, 0, post)
    except KeyError: continue                                           # falls into empty control memory
    raise AssertionError("READ I should fall through")
b = 0x20152020; miss, end = cache([b + 4 * i for i in range(100)], 32, 4, 2); assert len(miss) == 13
for l in blk(5, 0).splitlines()[1:]:
    s, k, lo, hi, u = map(int, re.findall(r"\d+", l)); assert end[s, k] == (b + 4 * (lo - 1), u), l
assert len(end) == 8 and ans(5, 0) == [25, 87] and sum(q["points"] for q in Q.values()) == 100
print("15A-A refute ok")
