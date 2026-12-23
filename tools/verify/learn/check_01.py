"""Numbers of the worked examples in briefs 01-05."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from archlib import *

# 01 number_rep
assert format(300, "04X") == "012C" and format(~300 & 0xFFFF, "04X") == "FED3"
assert format(twos(-300, 16), "04X") == "FED4" and format(twos(-300, 32), "08X") == "FFFFFED4"
assert le_bytes(twos(-300, 16), 2) == ["D4", "FE"] and le_bytes(twos(-300, 32), 4) == ["D4", "FE", "FF", "FF"]
assert le_word(["D4", "FE"]) == 65236 and signed(65236, 16) == -300

# 02 floating_point
assert float_hex(-300.0) == "C3960000" and float_parts("C3960000") == {"sign": 1, "biased": 135, "exp": 8, "frac": "001011".ljust(23, "0")}
assert le_bytes(0xC3960000, 4) == ["00", "00", "96", "C3"]
assert float_hex(13.625) == "415A0000" and float_parts("415A0000")["biased"] == 130
assert le_word("00 00 20 41".split()) == 0x41200000 and float_of("41200000") == 10.0

# 03 error_codes
for m, r in ((7, 4), (8, 4), (16, 5)):
    assert len(hamming_encode("0" * m)) == m + r
word = hamming_encode(format(0x5A, "08b")[::-1])
assert word == "000010101010" and 5 ^ 7 ^ 9 ^ 11 == 0
assert hamming_syndrome("000011101010") == 6
assert crc("1101011", "100101") == "10100"

# 04 serial_comm
assert format(twos(-300, 16), "04X") == "FED4"
a, b = rs232(0xD4, "even"), rs232(0xFE, "even")
assert (a, b) == ("00010101101", "00111111111") and len(a + b) == 22 and round(22 / 9600 * 1000, 2) == 2.29
assert lsb(0xD4) + lsb(0xFE) == "0010101101111111"
assert stuff(lsb(0xD4) + lsb(0xFE)) == "00101011011111101"
assert usb([0xD4, 0xFE]) == "01100111000000011"
assert i2c_write(300, [2, 0xFE, 0xD4]) == "S 11110010 A 00101100 A 00000010 A 11111110 A 11010100 A P"
assert i2c_write(0x3C, [0xFE, 0xD4]) == "S 01111000 A 11111110 A 11010100 A P"
# PID table: nibbles are complements; wire order of DATA0 and ACK
for p in (0x1E, 0x96, 0x5A, 0xD2, 0x3C, 0xB4, 0x2D, 0xA5, 0xE1):
    assert (p >> 4) + (p & 15) == 15
assert lsb(0xC3) == "11000011" and lsb(0xD2) == "01001011"

# 05 logic_circuits
A, B = 0b0101, 0b0011
ys = {0: B, 1: 0, 2: 15, 3: ~B & 15}
assert [format((A + ys[s] + (s & 1)) & 15, "04b") for s in range(4)] == ["1000", "0110", "0100", "0010"]
ror = lambda x, k: (x >> k | x << 4 - k) & 15
assert ror(0b1001, 1) == 0b1100 and ror(0b1001, 3) == 0b0011
assert nrzi("0110") == "0001"
for d in (0, 1):
    for q in (0, 1):
        nxt = 1 - (d ^ q)
        j = k = 1 - d
        assert nxt == int(nrzi(str(d), q)) == (j & (1 - q) | (1 - k) & q) == q ^ (1 - d)
# second pass: numbers derived without archlib
assert divmod(300, 16) == (18, 12) and divmod(18, 16) == (1, 2)
assert (-300).to_bytes(2, "big", signed=True).hex().upper() == "FED4" and (-300).to_bytes(4, "big", signed=True).hex().upper() == "FFFFFED4"
for h, v in (("C3960000", -300.0), ("415A0000", 13.625), ("41200000", 10.0)):
    u = int(h, 16); s, E, F = u >> 31, u >> 23 & 255, u & 0x7FFFFF
    assert (-1) ** s * (2 ** 23 + F) * 2.0 ** (E - 150) == v
# Hamming coverage table up to position 21
cover = {1: list(range(1, 22, 2)), 2: [2, 3, 6, 7, 10, 11, 14, 15, 18, 19], 4: [4, 5, 6, 7, 12, 13, 14, 15, 20, 21],
         8: list(range(8, 16)), 16: list(range(16, 22))}
for k, v in cover.items(): assert v == [i for i in range(1, 22) if i & k]
for m, r in ((7, 4), (8, 4), (16, 5)): assert 2 ** r >= m + r + 1 and 2 ** (r - 1) < m + r
# both bit orders of the course: slide example (printed order) and 15A-A-Q1a
assert hamming_encode("10011010") == "011100101010" != hamming_encode("10011010"[::-1])
assert hamming_encode("0101010101010001") == "010110110101010010001"
rem = 0b1101011 << 5
for i in range(11, 4, -1):
    if rem >> i & 1: rem ^= 0b100101 << i - 5
assert format(rem, "05b") == "10100"
# USB: decode back, PID wire order (type LSB first, then its complement) against the course table
line = nrzi_decode("01100111000000011"); assert line == "00101011011111101" and line[:15] + line[16:] == "0010101101111111"
wire = lambda h: format(h >> 4, "04b")[::-1] + format(h & 15, "04b")[::-1]
assert [wire(h) for h in (0x3C, 0x2D, 0x1E, 0x96)] == ["11000011", "01001011", "10000111", "10010110"] and lsb(0x3C) == "00111100"
# rotate: D_i = Q[(i+k)%n] is right when Q[n-1] is leftmost, left when Q[0] is leftmost
q = "10110010"
for k in range(1, 8):
    right, left = q[-k:] + q[:-k], q[k:] + q[:k]
    m = q[::-1]                                             # m[i] = Q_i, MSB leftmost
    assert "".join(m[(i + k) % 8] for i in range(8))[::-1] == right and "".join(m[(i - k) % 8] for i in range(8))[::-1] == left
    assert "".join(q[(i + k) % 8] for i in range(8)) == left  # Q_0 leftmost
# arithmetic table, every A and B
for a4 in range(16):
    n = ~a4 & 15; sar = a4 >> 1 | a4 & 8
    for x, y, c, want in ((a4, 0, 1, a4 + 1), (a4, 15, 0, a4 - 1), (a4, 0, 0, a4), (a4, 15, 1, a4), (n, 0, 0, n), (n, 0, 1, -a4), (a4, n, 1, 0), (sar, 0, 0, sar)):
        assert (x + y + c) & 15 == want & 15
    for b4 in range(16): assert (a4 + (~b4 & 15) + 1) & 15 == (a4 - b4) & 15
print("check_01: OK")
