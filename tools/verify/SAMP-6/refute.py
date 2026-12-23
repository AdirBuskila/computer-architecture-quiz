"""Independent re-derivation for SAMP-6 (refuter). Own code, archlib not used."""
import json, pathlib, struct
ROOT = pathlib.Path(__file__).resolve().parents[2]
RAW = json.loads((ROOT / "raw" / "SAMP-6.json").read_text(encoding="utf-8"))
K = {(q["num"], q.get("part", "")): [s.get("answer", (s.get("accept") or [None])[0]) for s in q["steps"] if s["type"] in ("numeric", "text")] for q in RAW["questions"]}
def syn(w):
    s = 0
    for i, c in enumerate(w, 1): s ^= i * int(c)
    return s
def fl(h): return struct.unpack(">f", bytes.fromhex(h))[0]
q = "10011111001"; assert syn(q) == 2
fix = "11" + q[2:]
assert K[1, ""] == [2, fix, "".join(fix[i - 1] for i in (11, 10, 9, 7, 6, 5, 3))]
assert K[2, ""] == [4096 // 16 // 8, 32 - 5 - 4]
for a in range(16):
    sa = a - 16 if a > 7 else a
    assert (a + 15) % 16 == (a - 1) % 16 and ((a & 8) | a >> 1) == (sa >> 1) % 16 and (a + 15 + 1) % 16 == a
s = 0x4000 + 0x7000; assert s == 0xB000 and s >> 16 == 0
r = (~s & 0xFFFF) + 1; assert r == 0x5000 and ~s & 0xFFFF == 0x4FFF and r != s
assert K[4, "\u05d1"] == ["%X" % r, r, "%X" % (0x241 + 1), "7000"] and K[4, "\u05d2"] == [6, 6 + 4 + 4 + 4 + 5 + 4]
print("OK refute SAMP-6")
