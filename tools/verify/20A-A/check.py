import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from archlib import *

# Q1a
y = le_word("80 81 82 83".split())
assert y == 0x83828180
p = float_parts("83828180")
assert (p["sign"], p["biased"], p["exp"]) == (1, 7, -120)
assert [i for i, c in enumerate(p["frac"], 1) if c == "1"] == [6, 8, 15, 16]
assert float_of("83828180") == -2.0 ** -120 * (1 + 2 ** -6 + 2 ** -8 + 2 ** -15 + 2 ** -16)
assert abs(float_of("83828180") / -7.67e-37 - 1) < 1e-3
# Q1b
assert le_word(["92", "93"]) == 0x9392
assert rs232(0x92, "even") == "00100100111" and rs232(0x93, "even") == "01100100101"
assert abs(22 / 19200 * 1000 - 1.146) < 0.001
assert (rs232(0x92, "even") + rs232(0x93, "even"))[::-1] == "10100100110" + "11100100100"
# Q1c
assert i2c_write(333, [0x93, 0x92]) == "S 11110010 A 01001101 A 10010011 A 10010010 A P"
# Q1d
line = lsb(0x92) + lsb(0x93)
assert line == "0100100111001001"
d = nrzi_decode(line, 1)
assert d == "0001001011010010"
assert [int(d[:8][::-1], 2), int(d[8:][::-1], 2)] == [0x48, 0x4B]
# the PID verdict does not depend on the starting level
for bits in (d, nrzi_decode(line, 0), nrzi_decode(line[1:], int(line[0]))):
    b = int(bits[:8][::-1], 2)
    assert (b >> 4) + (b & 15) != 15
assert nrzi_decode(line[1:], 0) == "001001011010010"  # first line bit as initial level: 15 bits, official has 16 different ones
# Q2: rotate left wiring, for both numberings of the register
off = lambda j, k: f"DIN{j}" if k == 0 else f"Q{(j + k) % 8}"   # official: Q0 is the leftmost cell
alt = lambda j, k: f"DIN{j}" if k == 0 else f"Q{(j - k) % 8}"   # Q7 is the leftmost cell
assert [off(0, k) for k in range(8)] == "DIN0 Q1 Q2 Q3 Q4 Q5 Q6 Q7".split() and [off(1, k) for k in range(8)] == "DIN1 Q2 Q3 Q4 Q5 Q6 Q7 Q0".split()
assert [alt(0, k) for k in range(8)] == "DIN0 Q7 Q6 Q5 Q4 Q3 Q2 Q1".split() and [alt(1, k) for k in range(8)] == "DIN1 Q0 Q7 Q6 Q5 Q4 Q3 Q2".split()
left = "Q0 Q1 Q2 Q3 Q4 Q5 Q6 Q7".split()
for k in range(1, 8):
    assert [off(j, k) for j in range(8)] == left[k:] + left[:k]
    r = left[::-1]
    assert [alt(j, k) for j in range(7, -1, -1)] == r[k:] + r[:k]
# Q3
src = """
lw $t4, val1
la $t1, vec2
Loop1: lw $t0, 4($sp)
addi $sp, $sp, -4
sub $a0, $a0, $a1
and $t2, $t2, $t1
addi $t4, $t4, -1
or $s0, $s0, $t0
addi $sp, $sp, -4
addi $t1, $t1, 4
bne $t4, $zero, Loop1
"""
r = run_mips(src, {"val1": 0x100, "vec2": 0x104}, {0x100: 10}, base=0x2028)
assert len(r["code"]) == 92 and r["code"][0] == 0x2028 and max(r["code"]) + 3 == 0x2053
c = Cache(512, 16, 4)
for a in r["code"]:
    c.access(a)
assert (c.tagbits, c.sets, c.misses, c.hits) == (25, 8, 4, 88) and round(100 * c.rate, 2) == 95.65
assert [t["block"] for t in c.table()] == [8, 12, 16, 20]
pl = pipeline(r["ins"], r["order"])
assert pl[-1]["W"] == 96 and 96 / 5 == 19.2
# Q4a
prog = """
ORG 100
LDA ADD300
STA PTR
LDA MINUS10
STA COUNT
LOOP, LDA PTR I
CMA
INC
STA PTR I
ISZ PTR
ISZ COUNT
BUN LOOP
HLT
ORG 200
ADD300, HEX 300
PTR, HEX 0
MINUS10, DEC -10
COUNT, HEX 0
END
"""
mem = assemble(prog)[0]
assert [mem[0x100 + i] for i in range(12)] == [0x2200, 0x3201, 0x2202, 0x3203, 0xA201, 0x7200, 0x7020, 0xB201, 0x6201, 0x6203, 0x4104, 0x7001]
vals = [7, -7, 0, 1, -1, 100, -100, 32767, -32768, 5]
data = {0x300 + i: v for i, v in enumerate(vals)} | {0x30A: 9}
r = run_basic(prog, data)
assert [r["mem"][0x300 + i] for i in range(10)] == [-v & 0xFFFF for v in vals] and r["mem"][0x30A] == 9
official = prog.replace("ISZ PTR\n", "")
assert run_basic(official, data)["mem"][0x300] == 7
# Q5
assert abs(1 / amdahl(0.25, 9) - 1 / 3) < 1e-12 and abs(1 / amdahl(0.25, 10) - 1 / 3) > 0.005
print("20A-A OK")
