"""Independent re-derivation for SAMP-2 (refuter). Own code, archlib not used."""
import json, pathlib, struct
ROOT = pathlib.Path(__file__).resolve().parents[2]
RAW = json.loads((ROOT / "raw" / "SAMP-2.json").read_text(encoding="utf-8"))
K = {(q["num"], q.get("part", "")): [s.get("answer", (s.get("accept") or [None])[0]) for s in q["steps"] if s["type"] in ("numeric", "text")] for q in RAW["questions"]}
def syn(w):
    s = 0
    for i, c in enumerate(w, 1): s ^= i * int(c)
    return s
def fl(h): return struct.unpack(">f", bytes.fromhex(h))[0]
m = {}
for a, s in ((0x4da0, "4e 47 0d 0a 00 20 56 61 6c 75 65 20 3d 20 00 20"), (0x4e50, "45 20 4c 49 53 54 0d 0a 00 20 34 2e 20 47 53 4d"), (0x4e60, "20 4d 4f 44 45 4d 20 3a 20 44 45 4c 45 54 45 20")):
    for i, b in enumerate(s.split()): m[a + i] = int(b, 16)
X = m[0x4da9] * 256 + m[0x4da8]
Y = "".join("%02X" % m[a] for a in (0x4e61, 0x4e60, 0x4e5f, 0x4e5e))
assert K[3, "\u05d0"] == ["%X" % X, X, Y, 27, int(fl(Y))] and fl(Y) == 168088880
assert [a // 16 % 8 * 4 for a in (0x4da8, 0x4e5e, 0x4e61)] == [8, 20, 24] == K[3, "\u05d1"]
assert K[3, "\u05d2"] == ["20", 2] and K[3, "\u05d3"] == [0x4e5e % 4]
def prog(x):                                                    # Q2, own model of the few instructions
    ac, e = x >> 1, x & 1
    if e: return ac
    if x >> 15: e ^= 1
    return e << 15 | x >> 1
for x in range(65536):
    s = x - 65536 if x > 32767 else x
    assert prog(x) == (x >> 1 if x & 1 else (s >> 1) & 65535)
assert "%X" % prog(0xFFFC) == K[2, ""][0]
print("OK refute SAMP-2")
