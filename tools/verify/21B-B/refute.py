"""Independent re-derivation (no archlib)."""
import random
def mul(x, y):       # the printed loop, by hand
    X, Y, P = x & 65535, y & 65535, 0
    for _ in range(16):
        e, Y = Y & 1, Y >> 1
        if e: P = P + X & 65535
        X = X << 1 & 65535
    return P
for _ in range(2000):
    a, b = random.randint(-32768, 32767), random.randint(-32768, 32767); assert mul(a, b) == a * b & 65535
assert mul(-7, 6) == -42 & 65535
def ops(q): b = f"{q:08b}" + "0"; return sum(b[i] != b[i + 1] for i in range(8))
assert (ops(0b00011110), ops(0b01010101), ops(0b11110000)) == (2, 8, 1) and 7 * 32 - 7 * 2 == 210
u = 0x33323130; e = u >> 23 & 255
assert (u, e, e - 127) == (858927408, 102, -25) and f"{(1 + (u & 0x7FFFFF) / 2**23) * 2.0**-25:.4e}" == "4.1489e-08"
assert 1024 // 32 == 32 and 32 // 4 == 8 and 32 - 5 - 3 == 24
f = lambda a: (a >> 5 & 7, a >> 8)
assert f(0x20202034) == f(0x20202038) == (1, 0x202020) and 0x20202038 & 31 == 24 and 0x20202034 & ~31 == 0x20202020
print("21B-B refute ok")
