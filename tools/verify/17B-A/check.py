# -*- coding: utf-8 -*-
import json, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
sys.path[:0] = [str(HERE), str(HERE.parent)]
from archlib import *
import micro

E = json.loads((HERE.parents[1] / "raw" / "17B-A.json").read_text(encoding="utf-8"))
Q = {(q["num"], q.get("part")): q for q in E["questions"]}
nums = lambda k: [s["answer"] for s in Q[k]["steps"] if s["type"] == "numeric"]
assert sum(q["points"] for q in E["questions"]) == 100
assert all(sum(r["points"] for r in q["rubric"]) == q["points"] for q in E["questions"])

mem = {}
for line in E["contexts"]["c2"]["code"].splitlines()[1:]:
    a, *bs = line.split()
    assert len(bs) == 16
    for i, b in enumerate(bs):
        mem[int(a, 16) + i] = int(b, 16)

# Q1a: run the shipped assembly
src = micro.block(Q[1, "א"]["solution"], "ORG 300")
src = src.split("\n", 1)[1]
rows = [l.split("/") for l in src.splitlines() if l.count("/")]
m, _, start = assemble(src)
assert start == 0x300
for l in rows:
    a, code, = l[1].split()[:2]
    assert m[int(a, 16)] == int(code, 16), l
assert m[0x301] == 0x2700 and m[0x303] == 0x4306 and m[0x307] == 0x3700
for v in (0, 1, 2020, 0x7FFF, 0x8000, 0x8001, 0xFFFF, 0xFFFB, 0x4001):
    r = run_basic(src, data={0x700: v}, e=1, ac=0x1234)
    assert r["mem"][0x700] == (v >> 1 if v >> 15 else v << 1 & 0xFFFF), v
    assert r["cycles"] == 28
assert nums((1, "א")) == [28]

# Q1b: run the shipped microprogram
prog = micro.block(Q[1, "ב"]["solution"], "ORG 48")
for ind in (False, True):
    for v in (0, 1, 2020, 0x7FFF, 0x8000, 0x8001, 0xFFFF):
        for old in (0, 0xFFFF):
            data = {0x700: v} if not ind else {0x700: 0x701, 0x701: v}
            out, ac = micro.run_instruction(prog, 0b1100, 0x700, data, ac=old, indirect=ind)
            assert out[0x701 if ind else 0x700] == (v >> 1 if v >> 15 else v << 1 & 0xFFFF), (v, old, ind)
assert micro.assemble(prog)[1]["SHRL"] == 48 == nums((1, "ב"))[0] == 0b1100 << 2
# the official microprogram really is wrong
official = """ORG 48
SHRL: NOP I CALL INDRCT
READ U JMP NEXT
NOP S JMP OVER
SHR U JMP STORE
ORG 90
OVER: SHL U JMP NEXT
STORE: ACTDR U JMP NEXT
WRITE U JMP FETCH"""
assert micro.run_instruction(official, 0b1100, 0x700, {0x700: 5})[0][0x700] != 10

# Q2
for target, n in ((2, 3), (3, 9)):
    assert abs(amdahl(0.25, n) - target) < 1e-9
assert amdahl(0.25, 10 ** 9) < 4
assert nums((2, "א")) == [3, 9, 3]
stages = max(p["W"] for p in pipeline(mips_parse("\n".join("add $t0, $s0, $s1".replace("$t0", "$%s" % r) for r in
             "t0 t1 t2 t3 t4 t5 t6 t7 t8 t9 s2 s3 s4 s5 s6 s7 a0 a1 a2 a3 v0 v1 k0 k1 gp".split()))[0]))
assert stages == 29 and stages / 5 == 5.8 < 25 / 4
assert nums((2, "ב")) == [29, 5.8, 6.25]
assert round(25 / 5.8, 2) == 4.31

# Q3a
w = mem[0x4E36] | mem[0x4E37] << 8
assert w == 10
h = "%08X" % le_word(["%02x" % mem[0x4E56 + i] for i in range(4)])
assert h == "20000A0D"
p = float_parts(h)
assert p["sign"] == 0 and p["biased"] == 64 and p["exp"] == -63 and p["frac"] == "00000000000101000001101"
val = 2 ** -63 * (1 + sum(2 ** -k for k in (12, 14, 20, 21, 23)))
assert val == float_of(h) and "%.4e" % val == "1.0845e-19"
assert nums((3, "א")) == [10, 64, -63]

# Q3b
for ways, blocks, tag in ((1, (3, 5), 23), (None, (0, 1), 28), (2, (6, 10), 24)):
    c = Cache(512, 16, ways)
    c.access(0x4E36); c.access(0x4E56)
    assert tuple(l[3] for l in c.log) == blocks and c.tagbits == tag
    if ways is None:
        assert [x["lru"] for x in c.table()] == [1, 0]
assert nums((3, "ב")) == [32, 3, 10, 1]
for base in (0x4E30, 0x4E50):
    assert " ".join("%02x" % mem[base + i] for i in range(16)) in Q[3, "ב"]["solution"]

# Q3c
assert [rs232(b, "odd", 1) for b in (0x0A, 0)] == ["0" + "01010000" + "1" + "1", "0" + "00000000" + "1" + "1"]
bits = lsb(0x0A) + lsb(0)
assert bits == "0101000000000000" and stuff(bits) == bits
assert usb([0x0A, 0]) == "0011010101010101"
assert Q[3, "ג"]["steps"][2]["accept"] == [usb([0x0A])]
assert not any("\\" + chr(34) in q["solution"] for q in E["questions"])  # no literal backslash before a quote
print("OK 17B-A")
