"""Independent re-derivation (no archlib)."""
def line(bits, lv=1):
    o = ""
    for b in bits: lv = lv if b == "1" else 1 - lv; o += str(lv)
    return o
import re
w = f"{2024:016b}"[::-1]; st = re.sub("111111", "1111110", w)
assert f"{2024:04X}" == "07E8" and st == "00010111111000000" and line(st) == "01001111111010101"
assert f"{124 << 1:08b}" == "11111000" and (0b11110000 | (421 >> 8) << 1, 421 & 255) == (0b11110010, 0b10100101)
a = (4 * .5 - 1) / 3; assert abs(a - 1 / 3) < 1e-9 and round((1 - a) / (.45 - a), 2) == 5.71
assert (0x83828180 - 2**32) >> 8 == 0xFF838281 - 2**32 == -8158591
assert -(7*16**5 + 12*16**4 + 7*16**3 + 14*16**2 + 7*16 + 15) != -8158591     # official expansion
adr = [0x08080808 + 4 * i for i in [0, 1] + list(range(2, 8)) * 8]
assert len(adr) == 50 and {(x >> 5 & 7, x >> 8) for x in adr} == {(0, 0x80808), (1, 0x80808)}
assert (0x0A0A0A0A >> 5 & 7, 0x0A0A0A0A >> 8, 0x0A0A0A0A & ~31) == (0, 0x0A0A0A, 0x0A0A0A00)
print("24A-A refute ok")
