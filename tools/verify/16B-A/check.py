# -*- coding: utf-8 -*-
import json, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
sys.path[:0] = [str(HERE.parent), str(HERE.parent / "17B-A")]
from archlib import *
import micro

E = json.loads((HERE.parents[1] / "raw" / "16B-A.json").read_text(encoding="utf-8"))
Q = {(q["num"], q.get("part")): q for q in E["questions"]}
nums = lambda k: [s["answer"] for s in Q[k]["steps"] if s["type"] == "numeric"]
assert sum(q["points"] for q in E["questions"]) == 100
assert all(sum(r["points"] for r in q["rubric"]) == q["points"] for q in E["questions"])

# Q1
x = twos(-5, 16)
assert x == 0xFFFB and le_bytes(x, 2) == ["FB", "FF"]
code = hamming_encode(format(x, "016b")[::-1])
assert code == "001010111111111111111" and len(code) - 16 == 5 and hamming_syndrome(code) == 0
assert "  ".join(code) in Q[1, "ב"]["solution"]
frames = [rs232(b, "even", 2) for b in (0xFB, 0xFF)]
assert frames == ["0" "11011111" "1" "11", "0" "11111111" "0" "11"]
bits = sum(map(len, frames))
data = lsb(0xFB) + lsb(0xFF)
assert stuff(data) == "110111111011111101" and usb([0xFB, 0xFF]) == "110000000111111100"
assert stuff(data) in Q[1, "ב"]["solution"] and usb([0xFB, 0xFF]) in Q[1, "ב"]["solution"]
assert nums((1, "ב")) == [5, bits, bits / 38400 * 1e6, len(stuff(data)) - len(data)] == [5, 24, 625, 2]

# Q3a: run the shipped assembly on every kind of value
src = micro.block(Q[3, "א"]["solution"], "ORG 22C").split("\n", 1)[1]
m = assemble(src)[0]
for line in src.splitlines():
    if "/" in line:
        a, c = line.split("/")[1].split()[:2]
        assert m[int(a, 16)] == int(c, 16), line
for v in (0, 1, 6, 7, 0x7FFF, 0x8000, 0xFFF9, 0xFFFF, 0xFFFB):
    for e in (0, 1):
        assert run_basic(src, data={0x300: v}, e=e)["mem"][0x300] == twos(signed(v, 16) >> 1, 16), v

# Q3b: run the shipped microprogram
prog = micro.block(Q[3, "ב"]["solution"], "ORG 56")
assert micro.assemble(prog)[1]["MYSH"] == 56 == nums((3, "ב"))[0] == 0b1110 << 2
for ind in (False, True):
    for v in (0, 1, 6, 0x7FFF, 0x8000, 0xFFF9, 0xFFFF):
        for old in (0, 0xFFFF):
            d = {0x300: v} if not ind else {0x300: 0x301, 0x301: v}
            out = micro.run_instruction(prog, 0b1110, 0x300, d, ac=old, indirect=ind)[0]
            assert out[0x301 if ind else 0x300] == (v >> 1 if v >> 15 else v << 1 & 0xFFFF)

# Q4
mem = {}
for line in E["contexts"]["c2"]["code"].splitlines()[1:]:
    a, *bs = line.split()
    assert len(bs) == 16
    for i, b in enumerate(bs):
        mem[int(a, 16) + i] = int(b, 16)
c = Cache(512, 16, 4)
assert c.sets == 8 and c.tagbits == 25
for i in range(0, 7, 2):
    c.access(0x4DD0 + 2 * i); c.access(0x4E50 + 2 * i)
assert len(c.log) == 8 and c.misses == 2 and c.hits == 6 and c.rate == 0.75
assert [(t["block"], t["set"], t["lru"], t["tag"], t["dirty"]) for t in c.table()] == [
    (20, 5, 1, 0x9B, False), (21, 5, 0, 0x9C, False)]
for base in (0x4DD0, 0x4E50):
    assert " ".join("%02x" % mem[base + i] for i in range(16)) in Q[4, "ג"]["solution"]
c32 = Cache(512, 16, 4)
for i in range(0, 7, 2):
    c32.access(0x4DD0 + 4 * i); c32.access(0x4E50 + 4 * i)
assert c32.rate == 0.5 and len(c32.table()) == 4
assert nums((4, "א")) == [8, 25] and nums((4, "ב")) == [2] and nums((4, "ג")) == [8, 5, 2, 75]

# Q5
assert abs(amdahl(0.25, 5) - 2.5) < 1e-9 and gustafson(0.25, 5) == 4 and nums((5, "א")) == [2.5]
prog15 = "\n".join(f"add ${r}, $s0, $s1" for r in "t0 t1 t2 t3 t4 t5 t6 t7 t8 t9 s2 s3 s4 s5 s6".split())
w = pipeline(mips_parse(prog15)[0])[-1]["W"]
assert w == 19 and nums((5, "ב")) == [19, 3.8]
print("OK 16B-A")
