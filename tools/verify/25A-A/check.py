"""Checks every computable value of 25A-A (solutions and steps)."""
import importlib.util, itertools, json, pathlib, sys

HERE = pathlib.Path(__file__).resolve()
sys.path.insert(0, str(HERE.parents[1]))
from archlib import *

raw = json.loads((HERE.parents[2] / "raw" / "25A-A.json").read_text(encoding="utf-8"))
Q = {(q["num"], q.get("part")): q for q in raw["questions"]}
spec = importlib.util.spec_from_file_location("g", HERE.parents[2] / "gen" / "gen_25A-A.py")
g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)

# Q1a
vals = (-16000, -7, -4, -1, 0, 1, 4, 7, 16000)
for x, y in itertools.product(vals, vals):
    r = run_basic(g.BASIC, {0x300: x, 0x301: y}, stop=0x10C)
    assert r["mem"][0x302] == abs(x - y) and r["cycles"] == (49 if x - y < 0 else 46), (x, y, r["cycles"])
# the per-line clock column in the listing
for line in g.BASIC.splitlines()[1:]:
    op = line.split()[0]
    assert int(line.split()[-1]) == (CYC[MRI[op]] if op in MRI else 4), line
# RD/WR control lines against the register-transfer table (the official D7'T3 term also reads when I=0)
for D, T, I, R in itertools.product(range(8), range(7), (0, 1), (0, 1)):
    rd = (not R and T == 1) or (D != 7 and I and T == 3) or (D in (0, 1, 2, 6) and T == 4)
    want = (T == 1 and not R) or (T == 3 and D != 7 and I == 1) or (T == 4 and D in (0, 1, 2, 6))
    assert bool(rd) == bool(want)
assert CYC[6] == 7  # ISZ writes at T6

# Q1b
ins, _ = mips_parse(g.VEC)


chart = [[int(v) for v in l.split()] for l in Q[1, "ב"]["solution"].split("instr   F   D   E   M   W\n")[1].split("\n```")[0].splitlines()]
E = [c[3] for c in chart]
assert E == [3, 6, 9, 12, 15, 18, 21] and chart[-1][5] == 23 and max(E[3] + 3, E[4] + 1) + 2 == 18 and all(c[4] == c[3] + 1 and c[5] == c[4] + 1 for c in chart)
# 23 clocks when instruction 6 runs: fetched after E5, then sw waits for its W
e6_f = E[4] + 1; w6 = e6_f + 4; e7 = w6 + 1
assert (e6_f, w6, e7 + 2) == (16, 20, 23)
good = pipeline(ins, [0, 1, 2, 3, 4, 6]); bad = pipeline(ins, predict=False)
assert (good[-1]["W"], bad[-1]["W"], good[1]["E"], good[2]["E"]) == (16, 21, 6, 7)
for x, y in ((9, 5), (5, 9), (3, 3), (-7, 4)):
    m = run_mips(g.VEC, {"vec": 0}, {**{i: (twos(x) >> 8 * i) & 255 for i in range(4)}, **{4 + i: (twos(y) >> 8 * i) & 255 for i in range(4)}})["mem"]
    assert word(m, 8) == abs(x - y)

# Q2
r = run_mips(g.FIB, {"vec2": 0x100, "cnt2": 0x80}, {0x80: 6}, base=0x06202024)
assert [word(r["mem"], 0x100 + 4 * i) for i in range(8)] == [0, 1, 1, 2, 3, 5, 8, 0]
assert " ".join(f"{v:08X}" for v in (0, 1, 1, 2, 3, 5)) in Q[2, "א"]["solution"]
assert len(r["code"]) == 43 and r["order"].count(8) == 5
c = Cache(2048, 16, 4)
for a in r["code"]:
    c.access(a)
assert (c.hits, c.misses, c.sets, c.idx, c.tagbits) == (39, 4, 32, 5, 23)
assert [(t["set"], t["block"], t["lru"], t["tag"]) for t in c.table()] == [(2, 8, 0, 0x31010), (3, 12, 0, 0x31010), (4, 16, 0, 0x31010), (5, 20, 0, 0x31010)]
assert f"{100 * c.rate:.2f}" == "90.70"
f = Cache(2048, 16, None)
for a in r["code"]:
    f.access(a)
assert (f.hits, f.misses) == (39, 4) and [(t["block"], t["lru"]) for t in f.table()] == [(0, 3), (1, 2), (2, 1), (3, 0)]

# Q3
w = le_word("E0 E1 E2 E3".split())
assert w == 0xE3E2E1E0
p = float_parts("E3E2E1E0")
assert (p["sign"], p["biased"], p["exp"]) == (1, 199, 72)
assert f"1 {199:08b} {p['frac']}" in Q[3, "א"]["solution"] and f"{float_of('E3E2E1E0') / 1e21:.3f}" == "-8.370"
h = le_word(["C2", "C3"])
assert h == 0xC3C2
data = lsb(0xC2) + lsb(0xC3); line = usb([0xC2, 0xC3])
grp = lambda s: " ".join(s[i:i + 8] for i in range(0, len(s), 8))
assert stuff(data) == data and grp(data) in Q[3, "ב"]["solution"] and grp(line) in Q[3, "ב"]["solution"]
assert line.startswith("00101000") and line != "0010101111010111"
assert i2c_write(222, [2, 0xC3, 0xC2], ten=True).replace(" A", " ACK") in Q[3, "ב"]["solution"]

# Q4
assert abs(1 / amdahl(.2, 4) - .4) < 1e-9 and abs(1 / amdahl(.2, 8) - .3) < 1e-9
print("25A-A ok")
