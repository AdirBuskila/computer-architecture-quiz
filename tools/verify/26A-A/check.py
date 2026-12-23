"""Checks every computable value of 26A-A (solutions and steps)."""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve()
sys.path.insert(0, str(HERE.parents[1]))
sys.path.insert(0, str(HERE.parents[2] / "gen"))
from archlib import *

raw = json.loads((HERE.parents[2] / "raw" / "26A-A.json").read_text(encoding="utf-8"))
Q = {(q["num"], q["part"]): q for q in raw["questions"]}

# Q1a
vi, vf = le_bytes(twos(-2026), 4), le_bytes(int(float_hex(-2026.0), 16), 4)
assert twos(2026) == 0x7EA and format(twos(-2026), "08X") == "FFFFF816" and float_hex(-2026.0) == "C4FD4000"
assert vi + vf == ["16", "F8", "FF", "FF", "00", "40", "FD", "C4"]
assert float_parts("C4FD4000")["biased"] == 137
assert "       ".join(vi + vf) in Q[1, "א"]["solution"]
# Q1b
frame = i2c_write(202, [2, 0xFF, 0xFF, 0xF8, 0x16])
assert frame.replace(" A", " ACK") in Q[1, "ב"]["solution"]
# Q1c
b = booth(-2026, -2026, 32)
assert b["ops"] == 5 and b["shifts"] == 32 and b["product"] == 2026 ** 2
s = format(twos(-2026), "032b")
assert " ".join(s[i:i + 4] for i in range(0, 32, 4)) + " [0]" in Q[1, "ג"]["solution"]

# Q2a: run the fixed program and the official one
sol = Q[2, "א"]["solution"]
fixed = sol.split("```\n")[1].split("\n```")[0]
official = fixed.replace("CLE ", "    ")
official = "\n".join(l for l in official.splitlines() if "fix:" not in l and l.strip() not in ("HLT",))
assert "CLE" not in official


def run(src, x, y):
    r = run_basic(src, {0x300: x, 0x301: y})
    return signed(r["mem"][0x303], 16), r


vals = list(range(-12, 13)) + [-16384, -16383, 16383, 100, -101]
bad = 0
for x in vals:
    for y in vals:
        want = (abs(x + y) + 1) // 2
        if not -32768 <= x + y <= 32767:
            continue
        assert run(fixed, x, y)[0] == want, (x, y)
        bad += run(official, x, y)[0] != want
assert bad > 0
assert run(fixed, -7, 4)[0] == 2 and run(fixed, 7, 4)[0] == 6
assert run(official, -7, 4)[0] == 3 and run(official, -7, -4)[0] == 7
# AC right after CIR for (-7, 4)
tr = run(fixed, -7, 4)[1]["trace"]
assert [signed(ac, 16) for _, ir, ac, e in tr if ir == RRI["CIR"]] == [-2]
# the findbug variant really fails
bug = fixed.replace("CLE ", "CME ")
assert any(run(bug, x, y)[0] != (abs(x + y) + 1) // 2 for x in range(-8, 9) for y in range(-8, 9))

# Q3
import importlib.util
spec = importlib.util.spec_from_file_location("g", HERE.parents[2] / "gen" / "gen_26A-A.py")
g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)


def run_prog(src):
    return run_mips(src, {"cnt": 0x1000, "vec": 0x1004}, {0x1000: 10, **{0x1004 + i: 0x0A for i in range(40)}}, base=0x08202028)


r = run_prog(g.ORIG)
assert r["mem"][0x1004] == 0x0B and r["mem"][0x1004 + 39] == 0x0A and r["mem"][0x1004 + 36] == 0x14
assert len(r["code"]) == 73
c = Cache(1024, 16, 4)
for a in r["code"]:
    c.access(a)
assert (c.hits, c.misses, c.sets, c.tagbits, c.split(0x08202028)[1]) == (70, 3, 16, 24, 2)
assert [(t["set"], t["block"], t["lru"], t["tag"]) for t in c.table()] == [(2, 8, 0, 0x082020), (3, 12, 0, 0x082020), (4, 16, 0, 0x082020)]
assert f"{100 * c.rate:.2f}" == "95.89"
# which instructions miss
assert [r["order"][i] + 1 for i, x in enumerate(c.log) if not x[1]] == [1, 3, 7]
assert run_prog(g.NEW)["mem"] == r["mem"]
better = g.NEW.split("Loop1")[0] + """Loop1: lw $t0, 0($t1)
addi $t3, $t3, 1
addi $t4, $t4, -1
addu $t0, $t0, $t3
addi $t1, $t1, 4
sw $t0, 0xFFFFFFFC($t1)
bne $t4, $zero, Loop1"""
assert run_prog(better)["mem"] == r["mem"]
one = g.ONE
p0 = pipeline(mips_parse(g.ORIG)[0], one)
p1 = pipeline(mips_parse(g.NEW)[0], one)
p2 = pipeline(mips_parse(better)[0], one)
assert p0[3]["E"] == 7 and p1[3]["E"] == 6 and p0[-1]["W"] - p1[-1]["W"] == 1 and p2[-1]["W"] < p1[-1]["W"]
assert p0[6]["E"] > p0[6]["D"] + 1 and p0[5]["E"] > p0[5]["D"] + 1

# Q4b
t = 0.2 + 0.8 / 4
assert abs(t - 0.4) < 1e-9 and abs(1 / amdahl(.2, 8) - .75 * t) < 1e-9
print("26A-A ok")
