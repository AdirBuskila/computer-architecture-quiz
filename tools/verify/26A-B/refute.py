"""Independent refutation of 26A-B and the NRZI conventions search (archlib not imported)."""
import itertools, struct
def enc(bits, lvl, toggle_on="0"):
    out = ""
    for b in bits:
        if b == toggle_on: lvl ^= 1
        out += str(lvl)
    return out
def conventions(bs):
    """every byte order x bit order x start level x polarity"""
    for order, rev, lvl, tog in itertools.product((1, -1), (0, 1), (0, 1), "01"):
        bits = "".join(format(b, "08b")[::-1 if rev else 1] for b in bs[::order])
        yield (order, rev, lvl, tog), enc(bits, lvl, tog)
# course slide example: 10111111 0 11011001 after sync 1 -> 1 0000000 1 11000100
assert enc("10111111011011001", 1) == "10000000111000100"
b = [0xD4, 0xD5, 0xD6, 0xD7]
assert enc("".join(format(x, "08b")[::-1] for x in b), 1) == "01100111100110001110011111100111"
print("26A-B official prefix matches:", [k for k, v in conventions(b) if v.startswith("01100001100")])
print("25A-A official line matches  :", [k for k, v in conventions([0xC2, 0xC3]) if v == "0010101111010111"])
assert enc("0100001111000011", 1) == "0010100000101000"
a, f = struct.unpack("<if", bytes(range(0xD0, 0xD8)))
assert a == -741158448 and -4.7245e14 < f < -4.7235e14
acc = [0x40266204] + [0x40266208 + 4 * i for i in range(10) for _ in (0, 1)]
blk = [x >> 4 for x in acc]; assert len(acc) == 21 and sorted(set(blk)) == [0x4026620, 0x4026621, 0x4026622] and round(1800 / 21, 2) == 85.71
assert abs((.2 + .08) / .4 - .7) < 1e-9
print("26A-B refute ok")
