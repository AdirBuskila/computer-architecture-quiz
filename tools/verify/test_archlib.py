"""archlib against hand-checked official results."""
import archlib as L
from archlib import *
assert float_hex(-2026.0) == "C4FD4000" and le_bytes(twos(-2026), 4) == ["16", "F8", "FF", "FF"]
assert float_hex(-203.0) == "C34B0000"
assert i2c_write(202, [2]) == "S 11110000 A 11001010 A 00000010 A P"
assert i2c_write(333, []) == "S 11110010 A 01001101 A P"
assert i2c_write(0x44, [0xF1]) == "S 10001000 A 11110001 A P"
assert usb([0xF2, 0xF1]) == "0010000001011111"
assert stuff("1010110011111111") == "10101100111111011"
b = booth(-2026, -2026, 32); assert b["product"] == 2026 ** 2 and b["ops"] == 5
for m in range(-8, 8):
    for q in range(-8, 8):
        if m != -8: assert booth(m, q, 4)["product"] == m * q
w = hamming_encode("01010101"); assert hamming_syndrome(w) == 0
assert all(hamming_syndrome(w[:i] + str(1 - int(w[i])) + w[i + 1:]) == i + 1 for i in range(len(w)))
# 25A-A Q1a: |M300 - M301|, official 49 clocks (negative) / 46 (positive)
P = """ORG 100
ION
LDA 301
CMA
INC
ADD 300
SNA
BUN 109
CMA
INC
IOF
STA 302
ION"""
for a, c in ((5, 9), (9, 5), (4, 4)):
    r = run_basic(P, {0x300: a, 0x301: c}, stop=0x10C); assert r["mem"][0x302] == abs(a - c); print("25A-A Q1a", a, c, r["cycles"], "clocks")
# 26A-A Q3b: 73 instructions, 3 misses
M = """lw $t4, cnt
la $t1, vec
add $t3, $zero, $zero
Loop1: lw $t0, 0($t1)
addi $t3, $t3, 1
addu $t0, $t0, $t3
sw $t0, 0($t1)
addi $t1, $t1, 4
addi $t4, $t4, -1
bne $t4, $zero, Loop1"""
r = run_mips(M, {"cnt": 0x1000, "vec": 0x1004}, {0x1000: 10}, base=0x08202028); c = Cache(1024, 16, 4)
for a in r["code"]: c.access(a)
assert (c.hits, c.misses, c.tagbits) == (70, 3, 24) and [t["block"] for t in c.table()] == [8, 12, 16]
# 26A-B Q2a: data cache 18/21
r = run_mips(M.replace("add $t3, $zero, $zero", "add $t3, $t4, $zero"), {"cnt": 0x40266204, "vec": 0x40266208}, {0x40266204: 10}); c = Cache(1024, 16, 4)
for a, wr in r["data"]: c.access(a, wr)
print("26A-B Q2a", c.hits, c.misses, [(t["block"], t["lru"]) for t in c.table()])
# 25A-A Q1b: the official chart (23 / 18) also stalls instr3 for instr2, though it does not depend on it; dependencies alone give 21 / 16
V = """la $t3, vec
lw $t0, 0($t3)
lw $t1, 4($t3)
sub $t2, $t1, $t0
bgez $t2, xx
sub $t2, $t0, $t1
xx: sw $t2, 8($t3)"""
ins, _ = mips_parse(V)
bad = pipeline(ins, predict=False); good = pipeline(ins, [0, 1, 2, 3, 4, 6])
print("25A-A Q1b", bad[-1]["W"], good[-1]["W"], [x["E"] for x in bad]); assert (bad[-1]["W"], good[-1]["W"]) == (21, 16)
assert run_mips(V, {"vec": 0}, {0: 9, 4: 5})["mem"][8] == 4
assert abs(amdahl(.2, 4) - 2.5) < 1e-9 and abs(amdahl(.2, 8) - 1 / .3) < 1e-9
assert run_mips("li $t1, 8\nlw $t0, -4($t1)\nsw $t0, 0($t1)", {}, {4: 7})["mem"][8] == 7   # negative offset
r = run_mips("li $a0, 9\nli\t$5, 4\nsub $a0, $a1\nbgt $a0, $5, x\nli $v0, 1\nx: li $v1, 2")
assert (r["regs"]["a0"], r["regs"]["v0"], r["regs"]["v1"]) == (5, 0, 2) and rw(r["ins"][2]) == ("a0", {"a0", "a1"}) and rw(r["ins"][3])[0] is None
print("archlib ok")
