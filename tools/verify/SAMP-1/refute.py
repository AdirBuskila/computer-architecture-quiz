"""Independent re-derivation for SAMP-1 (refuter). Own code, archlib not used."""
import json, pathlib, struct
ROOT = pathlib.Path(__file__).resolve().parents[2]
RAW = json.loads((ROOT / "raw" / "SAMP-1.json").read_text(encoding="utf-8"))
K = {(q["num"], q.get("part", "")): [s.get("answer", (s.get("accept") or [None])[0]) for s in q["steps"] if s["type"] in ("numeric", "text")] for q in RAW["questions"]}
def syn(w):
    s = 0
    for i, c in enumerate(w, 1): s ^= i * int(c)
    return s
def fl(h): return struct.unpack(">f", bytes.fromhex(h))[0]
A = [0x4e0c, 0x4e0a, 0x4e3c, 0x4e38, 0x4e04, 0x4e02, 0x4e08, 0x4e3a, 0x4e04, 0x4e00]
assert len({a // 16 for a in A}) == 2 and K[1, "\u05d2"] == [2, 80]
assert [(a // 16 % 8, a // 128) for a in (0x4e0c, 0x4e3c)] == [(0, 0x9c), (3, 0x9c)]
assert K[1, "\u05d0"] == [16, 8, 25] and K[1, "\u05d1"] == [3, 12, "20", 0]
v = -(1 + sum(2.0 ** -k for k in (6, 7, 8, 14, 16, 23))) * 2.0 ** -118
assert fl("84838281") == v and abs(v / -3.09e-36 - 1) < .002 and K[2, ""] == ["84838281", 9, -118]
# Booth as in the course slides: A, S, P of 2n+1 bits, n=4, exhaustive; only multiplicand -2^(n-1) may overflow
def booth(m, r, n):
    L = 2 * n + 1; M = (1 << L) - 1
    a = (m << n + 1) & M; s = (-m << n + 1) & M; p = (r & (1 << n) - 1) << 1
    for _ in range(n):
        p = (p + {1: a, 2: s}.get(p & 3, 0)) & M
        p = p >> 1 | (p >> L - 1) << L - 1
    p >>= 1; return p - (1 << 2 * n) if p >> 2 * n - 1 else p
bad = {m for m in range(-8, 8) for r in range(-8, 8) if booth(m, r, 4) != m * r}
assert bad <= {-8} and booth(3, -4, 4) == -12
assert 32 + 32 + 1 == 65 and K[4, ""] == [32, 5]
print("OK refute SAMP-1")
