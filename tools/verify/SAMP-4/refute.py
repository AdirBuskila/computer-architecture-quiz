"""Independent re-derivation for SAMP-4 (refuter). Own code, archlib not used."""
import json, pathlib, struct
ROOT = pathlib.Path(__file__).resolve().parents[2]
RAW = json.loads((ROOT / "raw" / "SAMP-4.json").read_text(encoding="utf-8"))
K = {(q["num"], q.get("part", "")): [s.get("answer", (s.get("accept") or [None])[0]) for s in q["steps"] if s["type"] in ("numeric", "text")] for q in RAW["questions"]}
def syn(w):
    s = 0
    for i, c in enumerate(w, 1): s ^= i * int(c)
    return s
def fl(h): return struct.unpack(">f", bytes.fromhex(h))[0]
q, off = "111101101111", "011111111110"
assert q == q[::-1] and off == off[::-1] and q != off          # reading direction explains nothing
assert syn(q) == 1 and syn(off) == 1
fix = "0" + q[1:]; assert syn(fix) == 0
P = (3, 5, 6, 7, 9, 10, 11, 12)
d = [int(fix[i - 1]) for i in P]
lsb = sum(b << i for i, b in enumerate(d)); msb = int("".join(map(str, d)), 2)
assert (lsb, lsb - 256, msb, msb - 256) == (0xFD, -3, 0xBF, -65) and K[1, ""] == [1, fix, "FD", -3]
assert int("".join(off[i - 1] for i in P), 2) == 0xFE          # so the official took position 3 as MSB
assert [a % 8 for a in range(0x2016, 0x201a)] == [6, 7, 0, 1] and 32 - 5 - 4 == 23
# rotator: the official MUX inputs, tested over all Y in both bit numberings
O = [(3, 0, 1), (0, 1, 2), (1, 2, 3), (2, 3, 0)]
W = [format(v, "04b") for v in range(16)]
def ok(left0, k):
    f = (lambda s: s) if left0 else (lambda s: s[::-1])         # string <-> indexed by bit number
    return all(f("".join(f(s)[O[i][k - 1]] for i in range(4))) == s[-k:] + s[:-k] for s in W)
assert [ok(True, k) for k in (1, 2, 3)] == [True, False, True]     # bit 0 leftmost: ROR2 still wrong
assert [ok(False, k) for k in (1, 2, 3)] == [False, False, False]  # bit 3 leftmost (as printed)
for s in W:
    for k in (1, 2, 3): assert "".join(s[::-1][(i + k) % 4] for i in range(4))[::-1] == s[-k:] + s[:-k]
assert (6 + 4 + 4, 6 + 4 + 4 + 4 + 5 + 4) == (14, 27) == tuple(K[4, "\u05d1"])
print("OK refute SAMP-4")
