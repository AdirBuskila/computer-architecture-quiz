import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from archlib import *

# Q1
assert format(twos(-202, 16), "04X") == "FF36" and float_hex(-202.0) == "C34A0000"
assert le_bytes(0xFF36, 2) + le_bytes(0xC34A0000, 4) == "36 FF 00 00 4A C3".split()
data = lsb(0x36) + lsb(0xFF)
assert data == "0110110011111111" and stuff(data) == "01101100111111011"
assert usb([0x36, 0xFF]) == "00011101111111000"
assert i2c_write(0x22, [0xFF, 0x36]) == "S 01000100 A 11111111 A 00110110 A P"
# Q2a
prog = """
ORG 100
LDA ADR
STA PTR
LDA M10
STA CNT
LOOP, LDA PTR I
SNA
BUN NEXT
CMA
INC
STA PTR I
NEXT, ISZ PTR
ISZ CNT
BUN LOOP
HLT
ADR, HEX 300
PTR, HEX 0
M10, DEC -10
CNT, HEX 0
END
"""
vals = [5, -5, 0, -1, 1, 32767, -32767, -32768, -200, 7]
r = run_basic(prog, {0x300 + i: v for i, v in enumerate(vals)} | {0x30A: -3})
assert [r["mem"][0x300 + i] for i in range(10)] == [abs(v) & 0xFFFF for v in vals]
assert r["mem"][0x30A] == twos(-3, 16) and r["trace"][-1][1] == 0x7001
# Q3b: balanced p-stage pipeline with independent instructions
assert pipeline([("add", ["$t0", "$t1", "$t2"], "")] * 100)[-1]["W"] == 5 + 100 - 1 == 104
# Q4
for ways, tag, blocks, lru in ((None, 25, [0, 1, 2, 3], [3, 2, 1, 0]), (4, 24, [0, 1, 4, 5], [1, 0, 1, 0])):
    c = Cache(1024, 128, ways)
    for k in range(120):
        c.access(0x22002020 + 4 * k)
    assert (c.tagbits, c.misses, c.hits) == (tag, 4, 116) and round(100 * c.rate, 2) == 96.67
    t = c.table()
    assert [x["block"] for x in t] == blocks and [x["lru"] for x in t] == lru
    if ways == 4:
        assert [x["base"] for x in t] == [0x22002000, 0x22002100, 0x22002080, 0x22002180]
assert (0x22002080 - 0x22002020) // 4 == 24 and 0x22002020 + 479 == 0x220021FF
# Q5
assert abs(1 / amdahl(0.2, 4) - 0.4) < 1e-12
print("20A-C OK")
