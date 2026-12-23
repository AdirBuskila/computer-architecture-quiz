"""Asserts every computed value of 15B-B (solutions and steps)."""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "verify"))
import archlib as L
Q = {(q["num"], q.get("part", "")): q for q in json.loads((ROOT / "raw" / "15B-B.json").read_text(encoding="utf-8"))["questions"]}
def blocks(k): return re.findall(r"```\n(.*?)\n```", Q[k]["solution"], re.S)
def nums(k): return [s["answer"] for s in Q[k]["steps"] if s["type"] == "numeric"]

# Q1
assert nums((1, "א")) == [1]

# Q2: run the printed program over all 16-bit values
src = blocks((2, ""))[0]
mem, lab, start = L.assemble(src)
assert [format(mem[a], "04X") for a in sorted(mem)] == "7400 2300 7100 7008 7400 7080 3301 7001".split() and start == 0x22F
for v in list(range(0, 0x10000, 97)) + [0, 1, 0x7FFF, 0x8000, 0xFFFF, 0x0033, 0xFFA8, 0x8006]:
    r = L.run_basic(src, {0x300: v})
    assert r["mem"][0x301] == L.twos(L.signed(v, 16) >> 1, 16), v
assert L.run_basic(src, {0x300: 0x33})["mem"][0x301] == 0x19
assert L.run_basic(src, {0x300: 0xFFA8})["mem"][0x301] == 0xFFD4
assert L.run_basic(src, {0x300: 0x8006})["mem"][0x301] == 0xC003
assert L.RRI["CLE"] == 0x7400 and L.RRI["CME"] == 0x7100 and L.RRI["CLA"] == 0x7800

# Q3
seq = [int(x, 16) for x in "5400 5404 540C 5408 54F4 54F0 5402 5404 5418 541C 540C".split()][::-1]
c = L.Cache(64, 8, 2)
for a in seq: c.access(a)
assert (c.tagbits, c.off, c.sets) == (27, 3, 4) and nums((3, "א")) == [3, 4, 27]
assert (c.hits, c.misses) == (7, 4)
assert [(t["set"], t["block"], t["base"], t["lru"]) for t in c.table()] == [(0, 0, 0x5400, 0), (1, 2, 0x5408, 0), (2, 4, 0x54F0, 0), (3, 6, 0x5418, 0)]
rows = [l.split() for l in blocks((3, "ב"))[0].split("\n")[1:]]
assert [(int(r[0], 16), int(r[1]), r[2] == "hit") for r in rows] == [(a, st, h) for a, h, st, _ in c.log]
assert nums((3, "ב")) == [c.split(0x54F0)[1], 4, round(100 * c.rate, 1)]

# Q4: microprogram simulator (conditions sample the registers before the micro-operation takes effect)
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
p = blocks((4, ""))[0]
for ac in (0, 1, -1, 7, -300, 1234):
    for m in (0, 1, -1, 50, -2000):
        for i in (0, 1):
            assert micro(p, ac, m, 0x100, i) == m - ac, (ac, m, i)
assert 0b0110000 == 48 == nums((4, ""))[0]

# Q5
assert abs(L.amdahl(.5, 5) - 1 / .6) < 1e-12 and nums((5, "א")) == [0.6, 1.67]
ins, _ = L.mips_parse("\n".join("add $t%d, $s0, $s1" % (i % 8) for i in range(10)))
assert L.pipeline(ins)[-1]["W"] == 14 and nums((5, "ב")) == [5, 14]
assert sum(q["points"] for q in Q.values()) == 100
for q in Q.values(): assert sum(r["points"] for r in q["rubric"]) == q["points"]
print("15B-B ok")
