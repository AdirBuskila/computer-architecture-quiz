"""Independent re-derivation (no archlib)."""
def line(bits, lv=1):
    o = ""
    for b in bits: lv = lv if b == "1" else 1 - lv; o += str(lv)
    return o
assert 0x05000468 + 3 * 4 == 0x05000474
B = 0x2500248A; mem = {}
for i in range(10): mem.update({B + 4 * i + j: v for j, v in enumerate((-10).to_bytes(4, "little", signed=True))})
seen, miss = set(), 0
for i in range(10):
    for _ in ("lw", "sw"):
        bl = {(B + 4 * i + j) >> 4 for j in range(4)}; miss += not bl <= seen; seen |= bl
assert miss == 4 and sorted((b & 7, b >> 3) for b in seen) == [(s, 0x4A0049) for s in range(4)]
assert [mem.get(0x25002490 + j) for j in range(4)] == [255, 255, 0xF6, 255] and max(mem) == 0x250024B1
pid = "0011"[::-1] + "1100"[::-1]                    # slide 57: DATA0 on the wire
w = pid + f"{0x32:08b}"[::-1] + f"{0x33:08b}"[::-1]
assert pid == "11000011" and "111111" not in w and line(w) == "110101110010001000100010"
sp = lambda k: 25 * k / (k + 24)
assert min(k for k in range(1, 30) if sp(k) > 4) == 5 and (round(sp(4), 2), round(sp(5), 2)) == (3.57, 4.31)
for v in (0xA380A380, 0x6380A380, 1, 0xFFFFFFFF, 0x00010000):
    ms, ls = v >> 16, v & 65535
    assert ((ms >> 15) << 15 | ms >> 1) << 16 | (ms & 1) << 15 | ls >> 1 == (v >> 1 | v & 1 << 31)
print("23A-B refute ok")
