import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from archlib import *

# Q1
assert format(twos(-203, 16), "04X") == "FF35" and float_hex(-203.0) == "C34B0000"
assert float_parts("C34B0000")["biased"] == 134
assert le_bytes(0xFF35, 2) + le_bytes(0xC34B0000, 4) == "35 FF 00 00 4B C3".split()
data = lsb(0x35) + lsb(0xFF)
assert data == "1010110011111111" and stuff(data) == "10101100111111011"
assert usb([0x35, 0xFF]) == "10011101111111000"
assert i2c_write(0x88, [0xFF, 0x35], ten=True) == "S 11110000 A 10001000 A 11111111 A 00110101 A P"

# Q2a: every microoperation of the basic computer that touches memory (Mano table), by opcode D0..D7
READS = {"fetch": "R'T1", "indirect": "D7'IT3", "AND": "D0T4", "ADD": "D1T4", "LDA": "D2T4", "ISZ": "D6T4"}
WRITES = {"interrupt": "RT1", "STA": "D3T4", "BSA": "D5T4", "ISZ": "D6T6"}
def read(R, T, I, D):  return (not R and T == 1) or (D != 7 and I and T == 3) or (D in (0, 1, 2, 6) and T == 4)
def write(R, T, I, D): return (R and T == 1) or (D in (3, 5) and T == 4) or (D == 6 and T == 6)
assert all(not (read(r, t, i, d) and write(r, t, i, d)) for r in (0, 1) for t in range(7) for i in (0, 1) for d in range(8))
assert sum(write(0, t, 0, d) for t in range(7) for d in range(7)) == 3 and len(WRITES) == 4 and len(READS) == 6

# Q3a: official stores 4i+1, the fix stores i+1
def prog(line):
    return f"""
la $a0, Vec
li $a1, 25
move $t0, $zero
loop: sll $t1, $t0, 2
add $t2, $a0, $t1
{line}
sw $t1, 0($t2)
addi $t0, $t0, 1
slt $t3, $t0, $a1
bne $t3, $zero, loop
"""
for line, want in (("addi $t1, $t0, 1", [i + 1 for i in range(25)]), ("addi $t1, $t1, 1", [4 * i + 1 for i in range(25)])):
    r = run_mips(prog(line), {"Vec": 0x1000})
    assert [word(r["mem"], 0x1000 + 4 * i) for i in range(25)] == want
    assert word(r["mem"], 0x1000 + 100) == 0
p = pipeline(r["ins"], r["order"][:10])
assert p[4]["E"] - (p[3]["E"] + 1) == 2
# Q4a
assert abs(1 / amdahl(0.2, 6) - 1 / 3) < 1e-12
assert min(n for n in range(1, 100) if 1 / amdahl(0.2, n) < 1 / 3 - 1e-9) == 7
assert abs(1 / amdahl(0.2, 7) - 0.314) < 1e-3
# Q4b
c = Cache(1024, 128, 4)
for j in range(120):
    c.access(0x10203040 + 4 * j)
assert (c.sets, c.tagbits, c.misses, c.hits) == (2, 24, 5, 115) and round(100 * c.rate, 2) == 95.83
assert [(t["block"], t["base"], t["lru"]) for t in c.table()] == [
    (0, 0x10203000, 2), (1, 0x10203100, 1), (2, 0x10203200, 0), (4, 0x10203080, 1), (5, 0x10203180, 0)]
print("20B-A OK")
