"""Independent refutation of 26A-A: own simulators, archlib not imported."""
import struct
def sx(v): v &= 0xFFFF; return v - 65536 if v >> 15 else v
def prog(x, y, cle):
    """hand model of the accumulator program, one line per instruction"""
    s = (x + y) & 0xFFFF; e = s >> 15                       # LDA ADD STA, CIL: E = sign
    ac = e << 15 | s >> 1; e = s & 1                        # LDA CIR
    if ac >> 15:                                            # SNA / BUN PLUS
        ac = (ac ^ 0xFFFF) + 1 & 0xFFFF                     # CMA INC (INC leaves E)
        if cle: e = 0
    if e: ac = ac + 1 & 0xFFFF                              # SZE INC
    return sx(ac)
rng = list(range(-70, 71)) + [-16384, -16383, -12345, 12345, 16383]
bad = set(); n = 0
for x in rng:
    for y in rng:
        s = x + y; q, r = divmod(abs(s), 2); want = q + r   # truncate |avg|, add 1 if there is a remainder
        assert prog(x, y, True) == want, (x, y); n += 1
        if prog(x, y, False) != want: bad.add((s < 0 and s % 2 == 1)); assert prog(x, y, False) == want + 1
assert bad == {True}                                        # official fails exactly on odd negative sums
assert prog(-7, 4, False) == 3 and prog(-7, 4, True) == 2 and prog(7, 4, True) == 6 and prog(-7, -4, False) == 7 and prog(0, 0, True) == 0 and prog(-1, 0, True) == 1
assert struct.pack("<i", -2026).hex() == "16f8ffff" and struct.pack("<f", -2026.0).hex() == "0040fdc4"
b = format(-2026 & 0xFFFFFFFF, "032b") + "0"
assert sum(b[i] != b[i + 1] for i in range(32)) == 5
vec = [0x0A0A0A0A + i for i in range(1, 11)]; by = b"".join(struct.pack("<I", v) for v in vec)
assert (by[0], by[36], by[39]) == (0x0B, 0x14, 0x0A)
pcs = [0, 1, 2] + list(range(3, 10)) * 10; seen = {}
for p in pcs: seen.setdefault((0x08202028 + 4 * p) >> 4, []).append(p + 1)
assert len(pcs) == 73 and [(k & 15, k >> 4, min(v), max(v)) for k, v in seen.items()] == [(2, 0x82020, 1, 2), (3, 0x82020, 3, 6), (4, 0x82020, 7, 10)]
assert round(7000 / 73, 2) == 95.89 and .2 + .8 / 8 < .3 + 1e-9
print("26A-A refute ok", n, "pairs")
