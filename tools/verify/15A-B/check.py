"""Asserts every computed value of 15A-B (solutions and steps)."""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "verify"))
import archlib as L
E = json.loads((ROOT / "raw" / "15A-B.json").read_text(encoding="utf-8"))
Q = {(q["num"], q.get("part", "")): q for q in E["questions"]}
def blocks(k): return re.findall(r"```\n(.*?)\n```", Q[k]["solution"], re.S)
def nums(k): return [s["answer"] for s in Q[k]["steps"] if s["type"] == "numeric"]

def micro(text, ac, m, ea, indirect=0):
    prog, lab, at = {}, {"FETCH": 64, "INDRCT": 67}, 0
    for ln in text.split("\n"):
        ln = ln.split("/")[0].strip()
        if not ln: continue
        if ln.startswith("ORG"): at = int(ln.split()[1]); continue
        g = re.match(r"(\w+):\s*(.*)", ln)
        if g: lab[g[1]] = at; ln = g[2]
        t = ln.replace(", ", ",").split(); assert at not in prog; prog[at] = t; at += 1
    M = {ea: m & 0xFFFF}; ptr = 0x700
    AR = ea
    if indirect: M[ptr] = ea; AR = ptr
    DR = indirect << 15 | 12 << 11 | AR; AC = ac & 0xFFFF; pc = 48; ret = None
    for _ in range(100000):
        if pc == 64: return L.signed(M[ea], 16)
        if pc == 67: DR = M[AR]; AR = DR & 0x7FF; pc = ret; continue
        ops, cd, br = prog[pc][:3]
        cond = {"U": True, "I": DR >> 15, "S": AC >> 15, "Z": AC == 0}[cd]
        a, d = AC, DR
        for op in ops.split(","):
            if op == "READ": DR = M[AR]
            elif op == "WRITE": M[AR] = d
            elif op == "SUB": AC = (a - d) & 0xFFFF
            elif op == "ADD": AC = (a + d) & 0xFFFF
            elif op == "COM": AC = a ^ 0xFFFF
            elif op == "INCAC": AC = (a + 1) & 0xFFFF
            elif op == "ACTDR": DR = a
            elif op == "DRTAC": AC = d
            elif op == "SHL": AC = (a << 1) & 0xFFFF
            elif op == "SHR": AC = a >> 1
            else: assert op == "NOP", op
        if br == "NEXT": pc += 1; continue
        assert br in ("JMP", "CALL"), br
        tgt = prog[pc][3]
        nx = pc + 1 if tgt == "NEXT" else lab[tgt]
        if br == "CALL" and cond: ret = pc + 1
        pc = nx if cond else pc + 1
    raise RuntimeError("loop")
def alu_check(table, nsel, expect):
    seen = set()
    for row in table.split("\n")[1:]:
        c = re.split(r"\s{2,}", row.strip())
        sel = int("".join(c[:nsel]), 2); xs, ys, cin = c[nsel], c[nsel + 1], int(c[nsel + 2]); seen.add(sel)
        assert cin == sel & 1                                     # Cin = S0
        for a in range(16):
            for b in range(16):
                carry, res = cin, 0
                for i in range(4):
                    A = lambda k: a >> k & 1
                    x = {"A(i)": A(i), "B(i)": b >> i & 1, "A(i+1)": A(min(i + 1, 3)), "A(i-1 mod 4)": A((i - 1) % 4)}[xs]
                    y = {"0": 0, "1": 1, "B(i)": b >> i & 1, "not B(i)": 1 - (b >> i & 1)}[ys]
                    res |= (x ^ y ^ carry) << i; carry = (x & y) | (carry & (x ^ y))
                assert res == expect(sel, a, b), (sel, a, b, res)
    assert seen == set(range(1 << nsel))

# Q1
w = "010111110101"
assert L.hamming_syndrome(w) == 12 == nums((1, "א"))[0]
fx = w[:11] + "0"; assert L.hamming_syndrome(fx) == 0
data = "".join(fx[i - 1] for i in (3, 5, 6, 7, 9, 10, 11, 12)); assert data == "01110100" and int(data[::-1], 2) == 0x2E
start, d, par, stop = w[0], w[1:9], w[9], w[10:]
assert (start, d, par, stop) == ("0", "10111110", "1", "01") and int(d[::-1], 2) == 0x7D
assert (d + par).count("1") == 7 == nums((1, "ב"))[0]

# Q2
ctx = E["contexts"]["c2"]["text"].split("```")[1].strip().split("\n")
mem = {int(a, 16): int(v, 16) for a, v in zip(ctx[0].split()[1:], ctx[1].split()[1:])}
r = L.run_basic((mem, 0x22F), limit=9)
assert [t[0] for t in r["trace"]] == [0x22F] + [0x32F, 0x42F] * 4 and r["n"] == 9

# Q3a
def ops3(s, a, b): return [a + b, a + 1, a - 1, a - b, b - 1, b + 1, (a << 1 | a >> 3), a][s] & 15
alu_check(blocks((3, "א"))[0], 3, ops3)

# Q4
p = blocks((4, ""))[0]
for m in list(range(0, 0x10000, 251)) + [0xAE, 0x8001, 0xFFFF]:
    for ac in (0, 1, 0x7FFF, 0x8000, 0xFFD5):
        got = micro(p, ac, m, 0x100, m & 1) & 0xFFFF
        assert got == ((m << 1) & 0xFFFF if ac >> 15 else m >> 1), (m, ac)
assert micro(p, 0xFFD5, 0xAE, 0x100) & 0xFF == 0b01011100 and micro(p, 0x55, 0xAE, 0x100) & 0xFF == 0b01010111
assert micro(p, 0x8000, 0x8001, 0x100) & 0xFFFF == 2

# Q5a
c = L.Cache(256, 32, 2); base = 0x20155020
for i in range(100): c.access(base + 4 * i)
assert (c.tagbits, c.sets, c.misses, c.hits) == (25, 4, 13, 87) and c.split(base)[1:] == (1, 0)
d2 = L.Cache(256, 32, 2)
for i in range(16): d2.access(base + 4 * i)
assert [(t["set"], t["block"], (t["base"] - base) // 4, t["lru"]) for t in d2.table()] == [(1, 2, 0, 0), (2, 4, 8, 0)]
assert nums((5, "א")) == [25, 1, 13, 87]

# Q5b
def run(order):
    import random
    rnd = random.Random(2); a = [rnd.randint(1, 9) + i for i in range(100)]; a[0] = 7
    sa = sb = sc = sd = 0; out = {k: [None] * 100 for k in ("difab", "sumab", "divcd", "mulcd")}
    div = lambda x, y: int(x / y) if y else 0
    def A(i):
        nonlocal sa, sb
        sa += a[i]; sb += a[i] * a[i]; out["difab"][i] = sb - sa; out["sumab"][i] = sa + sb
    def B(i):
        nonlocal sc, sd
        sc += a[i] * i; sd += a[i] - i; out["divcd"][i] = div(sc, sd); out["mulcd"][i] = sc * sd
    if order == "orig":
        for i in range(100): A(i); B(i)
    elif order == "fixed":
        for i in range(100): A(i)
        for i in range(100): B(i)
    else:
        for i in range(100): A(i); sc += a[i] * i; sd += a[i] - i
        for i in range(100): out["divcd"][i] = div(sc, sd); out["mulcd"][i] = sc * sd
    return out
assert run("orig") == run("fixed") and run("official")["divcd"] != run("orig")["divcd"]

assert sum(q["points"] for q in Q.values()) == 100
for q in Q.values(): assert sum(r["points"] for r in q["rubric"]) == q["points"]
print("15A-B ok")
