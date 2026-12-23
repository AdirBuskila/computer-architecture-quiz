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

w = "000011100101"
assert syndrome(w) == 2 and int(data(w)[::-1], 2) == 0xAE
# the official "bit 6" fails in every reading: left first, right first, even or odd parity
assert syndrome(flip(w, 6)) == 4
assert 6 not in [syndrome(x, o) for x in (w, w[::-1]) for o in (0, 1)]
print("syndromes L-even L-odd R-even R-odd:", [syndrome(x, o) for x in (w, w[::-1]) for o in (0, 1)])
assert w[1:9] == "00011100" and w[1:10].count("1") == 4 and w[10:] == "01"
m = table(E["contexts"]["c2"]["text"]); ac, e, pc, mm, _, tr = basic(m, 0x22F, stop=0x235)
assert ac == mm[0x22E] == 0xBDD5 and 0xB22B ^ 0xFFFF == 0x4DD4 and len(tr) == 6
x = code(blk(2, 1)); r = basic({**m, **x}, 0x22F, stop=0x23A); assert r[3][0x22D] == 0x422B and r[2] == 0x23A
for v in (0, 7, 65535, 0x8001): assert basic(x, 0x235, v, 0x23A)[3][0x22D] == abs(s16(v))
alu(blk(3, 0), 3, lambda s, a, b: [a, a - b, a + b, a + 1, a - 1, b + 1, b - 1, b][s])
q = 1
for c, l in zip("0110100", nrzi("0110100")):
    d = int(c) ^ (1 - q); jk = 1 - int(c); assert d == int(l) == ((1 - q) if jk else q); q = d
assert nrzi("010") == "001"
off = "ORG 48\nNOP I CALL INDRCT\nREAD U JMP NEXT\nDRTAC S JMP PLUS\nSHL U JMP MEM\nORG 70\nPLUS: SHL U JMP NEXT\nINCAC U JMP NEXT\nMEM: ACTDR U JMP NEXT\nWRITE U JMP FETCH"
bad = 0
for v in range(0, 65536, 97):
    want = (v << 1 | v >> 15) & 65535
    for a in (0, -1):
        for i in (0, 1):
            assert micro(blk(4), a, v, i, 0) == micro(blk(4), a, v, i, 1) == want == micro(off, a, v, i, 1); bad += micro(off, a, v, i, 0) != want
assert bad
b = 0x20255050; miss, end = cache([b + 4 * i for i in range(100)], 64, 2, 4)
assert len(miss) == 7 and (b >> 7) == 0x404AA0 and cache([b], 64, 2, 4)[1] == {(1, 4): (0x20255040, 0)} and ans(5, 0) == [25, 12, 7, 93]
print("15B-A refute ok")
