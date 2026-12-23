"""Independent refutation of 25A-A (archlib not imported)."""
import struct
def fib(cnt):
    """the MIPS program, register by register; returns executed-instruction count, loop count, written words"""
    t4 = cnt; n = 8; w = [0, 1]; t0, t1 = 0, 1; t4 -= 1; it = 0
    while True:
        t2 = t1 + t0; w.append(t2); t0, t1 = t1, t2; t4 -= 1; n += 7; it += 1
        if t4 == 0: return n, it, w
n, it, w = fib(6)
assert (n, it, w) == (43, 5, [0, 1, 1, 2, 3, 5, 8]) and round(3900 / 43, 2) == 90.70
assert fib(7)[:2] == (50, 6) and len(fib(7)[2]) == 8     # 50 needs cnt2=7, and would write 8 words
assert fib(5)[2] == [0, 1, 1, 2, 3, 5]                    # the 6-word listing alone fits 4 iterations
blk = []
for i in list(range(1, 9)) + list(range(9, 16)) * 5:
    b = 0x06202024 + 4 * (i - 1) >> 4
    if b in blk: blk.remove(b)
    blk.append(b)
assert [b & 31 for b in blk] == [2, 3, 4, 5] and {b >> 5 for b in blk} == {0x31010}
base = 4 + 6 + 4 + 4 + 6 + 4 + 4 + 5 + 4                  # ION LDA CMA INC ADD SNA, IOF STA ION
assert (base + 5, base + 8) == (46, 49)
assert -8.3705e21 < struct.unpack("<f", bytes(range(0xE0, 0xE4)))[0] < -8.3695e21
assert "11110" + format(222, "010b")[:2] + "0" == "11110000"
# official chart (E waits for the previous W, also between the two loads): 23 and 18
w1 = 5; w2 = w1 + 3; w3 = w2 + 3; w4 = w3 + 3; e5 = w4 + 1; w6 = e5 + 5; assert w6 + 3 == 23
e7 = max(w4 + 1, e5 + 1); assert e7 + 2 == 18
print("25A-A refute ok")
