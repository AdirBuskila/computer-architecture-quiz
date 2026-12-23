# -*- coding: utf-8 -*-
import json, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
sys.path[:0] = [str(HERE.parent), str(HERE.parent / "17B-A")]
from archlib import *
import micro

E = json.loads((HERE.parents[1] / "raw" / "16B-B.json").read_text(encoding="utf-8"))
Q = {(q["num"], q.get("part")): q for q in E["questions"]}
nums = lambda k: [s["answer"] for s in Q[k]["steps"] if s["type"] == "numeric"]
assert sum(q["points"] for q in E["questions"]) == 100
assert all(sum(r["points"] for r in q["rubric"]) == q["points"] for q in E["questions"])

mem = {}
for line in E["contexts"]["c1"]["code"].splitlines()[1:]:
    a, *bs = line.split()
    assert len(bs) == 16
    for i, b in enumerate(bs):
        mem[int(a, 16) + i] = int(b, 16)

# Q1a
w = mem[0x4DA4] | mem[0x4DA5] << 8
assert signed(w, 16) == 8192 == w
h = "%08X" % le_word(["%02x" % mem[0x4E50 + i] for i in range(4)])
p = float_parts(h)
assert h == "494C2045" and p["sign"] == 0 and p["biased"] == 146 and p["exp"] == 19
assert p["frac"] == "10011000010000001000101" and int(p["frac"], 2) == 0x4C2045
assert float_of(h) == 836100.3125 == (1 + 0x4C2045 / 2 ** 23) * 2 ** 19
assert nums((1, "א")) == [8192, 19, 836100.3125]

# Q1b
for ways, blocks in ((4, (8, 20)), (1, (26, 5))):
    c = Cache(512, 16, ways)
    c.access(0x4DA4); c.access(0x4E50)
    assert tuple(l[3] for l in c.log) == blocks
assert 0x4DA == 1242 and 0x4E5 == 1253 and nums((1, "ב")) == [2, 20, 26]

# Q1c
code = hamming_encode(format(w, "016b")[::-1])
assert code == "110000000000000100100" and "  ".join(code) in Q[1, "ג"]["solution"]
assert [i for i in range(1, 22) if code[i - 1] == "1"] == [1, 2, 16, 19]
frames = [rs232(int(b, 16), "even", 2) for b in le_bytes(w, 2)]
assert frames == ["0" "00000000" "0" "11", "0" "00000100" "1" "11"]
bits = lsb(0x00) + lsb(0x20)
assert bits == "0000000000000100" and stuff(bits) == bits and usb([0, 0x20]) == "0101010101010010"
assert nums((1, "ג")) == [19, 1]

# Q2: the MUX + full adder circuit, all inputs
spec = [lambda a, b: a - 1, lambda a, b: a + 1, lambda a, b: a + b, lambda a, b: a - b,
        lambda a, b: a, lambda a, b: 0, lambda a, b: a, lambda a, b: a]
for s in range(8):
    for a in range(16):
        for b in range(16):
            c = s & 1; y = 0
            for i in range(4):
                ai, bi = a >> i & 1, b >> i & 1
                m = [1, 0, bi, 1 - bi, 0, 1 - ai, 0, 1][s]
                t = ai + m + c; y |= (t & 1) << i; c = t >> 1
            assert y == spec[s](a, b) & 15, (s, a, b)

# Q3a
src = micro.block(Q[3, "א"]["solution"], "ORG 100").split("\n", 1)[1]
m = assemble(src)[0]
for line in src.splitlines():
    if "/" in line:
        a, c = line.split("/")[1].split()[:2]
        assert m[int(a, 16)] == int(c, 16), line
for a in (0, 1, 5, 9, -7, 100, -32768, 32767):
    for b in (0, 1, 9, -4, 32767):
        r = run_basic(src, data={0x200: a, 0x201: b})
        assert r["mem"][0x202] == twos(a - b, 16)
assert nums((3, "א")) == [-4] and signed(run_basic(src, data={0x200: 5, 0x201: 9})["mem"][0x202], 16) == -4

# Q4
assert abs(amdahl(0.25, 3) - 2) < 1e-9 and amdahl(0.25, 10 ** 9) < 4
prog = "\n".join(f"add ${r}, $s0, $s1" for r in "t0 t1 t2 t3 t4 t5 t6 t7 t8 t9 s2 s3 s4 s5 s6 s7 a0 a1 a2 a3".split())
assert pipeline(mips_parse(prog)[0])[-1]["W"] == 24
assert nums((4, "א")) == [3, 4] and nums((4, "ב")) == [24, 4.8] and 24 / 5 < 20 / 4 and round(5 / 24, 3) == 0.208
# Q3a order step: exactly one order works (INC and ADD are one block, they commute)
import itertools
L = next(s["lines"] for s in Q[3, "א"]["steps"] if s["type"] == "order")
def ok(p):
    try:
        return all(run_basic("\n".join(p), data={0x200: a, 0x201: b}, limit=60)["mem"].get(0x202) == twos(a - b, 16)
                   for a in (0, 5, -7) for b in (1, 9, -4))
    except Exception:
        return False
assert [p for p in itertools.permutations(L) if ok(p)] == [tuple(L)]
print("OK 16B-B")
