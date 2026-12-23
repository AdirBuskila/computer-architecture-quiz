"""Independent re-derivation for SAMP-3 (refuter). Own code, archlib not used."""
import json, pathlib, struct
ROOT = pathlib.Path(__file__).resolve().parents[2]
RAW = json.loads((ROOT / "raw" / "SAMP-3.json").read_text(encoding="utf-8"))
K = {(q["num"], q.get("part", "")): [s.get("answer", (s.get("accept") or [None])[0]) for s in q["steps"] if s["type"] in ("numeric", "text")] for q in RAW["questions"]}
def syn(w):
    s = 0
    for i, c in enumerate(w, 1): s ^= i * int(c)
    return s
def fl(h): return struct.unpack(">f", bytes.fromhex(h))[0]
assert K[2, "\u05d0"] == ["2000", 0x2000, 146, fl("494C2045")]
assert [0x4da4 // 16 % 8 * 4, 0x4e50 // 16 % 8 * 4, 0x4da4 // 16 % 32, 23] == K[2, "\u05d1"] and 0x4e50 // 16 % 32 == 5
w = K[2, "\u05d2"][2]
d = [int(w[i - 1]) for i in range(1, 22) if i & i - 1]
assert len(w) == 21 and syn(w) == 0 and sum(b << i for i, b in enumerate(d)) == 0x2000 and K[2, "\u05d2"][:2] == [5, 19]
assert w == "11" + "0" + "0" + "000" + "0" + "0000000" + "1" + "00100"      # the official line
for a in range(16):
    for b in range(16):
        y = [15, 0, b, 15 - b, 0, 15 - a, 0, 15]
        assert [(a + y[s] + (s & 1)) % 16 for s in range(8)] == [(a - 1) % 16, (a + 1) % 16, (a + b) % 16, (a - b) % 16, a, 0, a, a]
print("OK refute SAMP-3")
