"""Independent re-derivation (no archlib)."""
def line(bits, lv=1):
    o = ""
    for b in bits: lv = lv if b == "1" else 1 - lv; o += str(lv)
    return o
u = 0xF7F6F5F4; e = u >> 23 & 255
assert (u >> 31, e, e - 127) == (1, 239, 112) and f"{-(1 + (u & 0x7FFFFF) / 2**23) * 2.0**112:.4e}" == "-1.0018e+34"
f = lambda a: (a >> 4 & 15, a >> 8)
assert f(0x20202024) == f(0x20202020) == (2, 0x202020) and f(0x20204028) == f(0x20204024) == (2, 0x202040)
assert 0x20204024 >> 8 != 0x204020 and 2 * 4 == 8            # official tag and block number
w = f"{0xF1F2:016b}"[::-1]
assert w == "0100111110001111" and "111111" not in w and line(w) == "0010000001011111"      # = official line
assert line(f"{0xF2F1:016b}"[::-1]) == "1010000011011111"
assert f"{0xF2:08b}" == "11110010" != "11110100" and f"{0x44 << 1:08b}" == "10001000"
for v in range(0, 2**32, 99991 * 7):
    ms, ls = v >> 16, v & 65535
    assert ((ms >> 15) << 15 | ms >> 1) << 16 | (ms & 1) << 15 | ls >> 1 == (v >> 1 | v & 1 << 31)
assert min(n for n in range(1, 99) if 1 / (.15 + .85 / n) > 4) == 9
m = [0, 1]
for i in range(8): m.append(m[i] + m[i + 1])
assert m == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
def E(seq):          # hand rule: E >= previous E + 1, and E > W = E + 2 of every producer
    t, reg = 2, {}
    out = []
    for dst, src in seq:
        t = max([t + 1] + [reg[r] + 3 for r in src if r in reg]); out.append(t)
        if dst: reg[dst] = t
    return out
i1, i2, i3, i4 = ("t0", []), (None, ["t0"]), ("t1", []), (None, ["t0", "t1"])
assert E([i1, i2, i3, i4]) == [3, 6, 7, 10] and E([i3, i1, i2, i4]) == [3, 4, 7, 8]
print("22A-A refute ok")
