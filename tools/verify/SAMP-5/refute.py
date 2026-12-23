"""Independent re-derivation for SAMP-5 (refuter). Own code, archlib not used."""
import json, pathlib, struct
ROOT = pathlib.Path(__file__).resolve().parents[2]
RAW = json.loads((ROOT / "raw" / "SAMP-5.json").read_text(encoding="utf-8"))
K = {(q["num"], q.get("part", "")): [s.get("answer", (s.get("accept") or [None])[0]) for s in q["steps"] if s["type"] in ("numeric", "text")] for q in RAW["questions"]}
def syn(w):
    s = 0
    for i, c in enumerate(w, 1): s ^= i * int(c)
    return s
def fl(h): return struct.unpack(">f", bytes.fromhex(h))[0]
q, off = "10011111001", "11001110011"
assert q == q[::-1] and off == off[::-1] and syn(q) == 2 and syn(off) == 6
fix = "11" + q[2:]; assert syn(fix) == 0
assert "".join(fix[i - 1] for i in (3, 5, 6, 7, 9, 10, 11)) == "0111001" and K[1, ""] == [2, fix, 7, "0111001"[::-1]]
assert [a % 8 for a in range(0x556, 0x55a)] == [6, 7, 0, 1] and 32 - 4 - 3 == 25
lo = 0x6349 + 0x4347; hi = 0x5348 + 0x3346 + (lo >> 16)
assert (lo, hi) == (0xA690, 0x868E) and 0x53486349 + 0x33464347 == 0x868EA690
assert 0x5347 + 0x3346 == 0x868D                                # the operand printed officially (5347) does not give 8689 either
assert K[4, "\u05d0"] == [349, "868E"] and K[4, "\u05d1"] == ["868E", "209"] and K[4, "\u05d2"] == [5, 46]
for b in range(16):
    sb = b - 16 if b > 7 else b
    assert (15 + b + 1) % 16 == b and ((b & 8) | b >> 1) == (sb >> 1) % 16
    for a in range(16): assert (a + (~b & 15) + 1) % 16 == (a - b) % 16
print("OK refute SAMP-5")
