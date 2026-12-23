import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from archlib import *

# Q1a
assert format(twos(-2021, 16), "04X") == "F81B" and format(2021, "X") == "7E5"
assert float_hex(-2021.0) == "C4FCA000" and float_parts("C4FCA000")["biased"] == 137
assert float_parts("C4FCA000")["frac"] == "11111001010000000000000"
assert le_bytes(0xF81B, 2) + le_bytes(0xC4FCA000, 4) == "1B F8 00 A0 FC C4".split()
# Q1b
data = lsb(0x1B) + lsb(0xF8)
assert data == "1101100000011111" and stuff(data) == data
assert usb([0x1B, 0xF8]) == "1100010101000000"
assert i2c_write(456, [2, 0xF8, 0x1B]) == "S 11110010 A 11001000 A 00000010 A 11111000 A 00011011 A P"
# PID table of the course: type nibble + complement
for p in (0x1E, 0x3C, 0x2D):
    assert (p >> 4) + (p & 15) == 15
# Q2a
mem = [0x2200, 0x3300, 0x2201, 0x3301, 0x7800, 0x9300, 0x6300, 0x6301, 0x4105, 0x3302]
code = {0x100 + i: w for i, w in enumerate(mem)}
for arr in ([5, 7, 9], [-4, 2], [0]):
    d = {0x200: 0x400, 0x201: -len(arr)}
    d.update({0x400 + i: v for i, v in enumerate(arr)})
    r = run_basic((code, 0x100), d)
    assert r["mem"][0x302] == twos(sum(arr), 16) and r["pc"] == 0x10A
    assert r["mem"][0x300] == 0x400 + len(arr)
# Q3
src = """
la $a0, Vec
li $t0, 25
loop: lw $t1, 0($a0)
srl $t2, $t1, 16
sll $t3, $t1, 16
or $t1, $t2, $t3
sw $t1, 0($a0)
addi $a0, $a0, 4
addi $t0, $t0, -1
bne $t0, $zero, loop
"""
BASE = 0x40404040
vals = [0x12345678, 0x80010002, 0, 0xFFFFFFFF, 0x0000FFFF] * 5
mem = {BASE + 4 * i + j: v >> 8 * j & 255 for i, v in enumerate(vals) for j in range(4)}
r = run_mips(src, {"Vec": BASE}, mem)
for i, v in enumerate(vals):
    assert word(r["mem"], BASE + 4 * i) == (v >> 16 | (v & 0xFFFF) << 16)
p = pipeline(r["ins"], r["order"][:6])
assert p[3]["E"] - (p[2]["E"] + 1) == 2  # lw -> srl
c = Cache(2048, 256, 2)
for a, w in r["data"]:
    c.access(a, w)
assert (c.tagbits, c.sets, c.misses, c.hits) == (22, 4, 1, 49)
t = c.table()
assert len(t) == 1 and t[0]["block"] == 0 and t[0]["lru"] == 0 and t[0]["base"] == 0x40404000
assert BASE + 99 == 0x404040A3
# Q4a
T = 1 / (1 / 3 + (2 / 3) / 4)
assert abs(T - 2) < 1e-12
assert abs((1 / 3 + 2 / 3 / 10) - 0.4) < 1e-12 and abs(amdahl(1 / 3, 10) - 2.5) < 1e-9
print("21A-A OK")
