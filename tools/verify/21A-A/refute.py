"""Independent re-derivation (own code; archlib only simulates the programs printed in the raw solution)."""
import sys, pathlib, json, re
R = pathlib.Path(__file__).resolve().parents[1]; sys.path.insert(0, str(R))
import archlib as A
from fractions import Fraction as F
CODE = "21A-A"
RAW = json.loads((R.parent / "raw" / (CODE + ".json")).read_text(encoding="utf-8"))
Q = {(q["num"], q.get("part")): q for q in RAW["questions"]}
def sol(n, p=None): return Q[n, p]["solution"]
def code(n, p): return re.search(r"```asm\n(.*?)```", sol(n, p), re.S)[1]
def mips(t): return "\n".join(l for l in t.splitlines() if ".space" not in l)
def ieee(neg, m):                       # integer magnitude -> 8 hex digits, by hand
    e = m.bit_length() - 1
    return "%08X" % (neg << 31 | (127 + e) << 23 | (m << 23 - e) & 0x7FFFFF)
def wire(word):                         # 16-bit word, LSB first: data, stuffed, NRZI from level 1
    d = [word >> i & 1 for i in range(16)]; s = []
    for b in d:
        s.append(b)
        if s[-6:] == [1] * 6 : s.append(0)
    z = [(1 + sum(1 for x in s[:i + 1] if x == 0)) % 2 for i in range(len(s))]
    return ["".join(map(str, x)) for x in (d, s, z)]
def lru(addrs, block, sets, ways):      # ordered lists, most recent first
    S = [[] for _ in range(sets)]; miss = 0
    for a in addrs:
        b = a // block; L = S[b % sets]
        if b in L: L.remove(b)
        else: miss += 1
        L.insert(0, b); del L[ways:]
    return miss, [[hex(b * block) for b in L] for L in S]
def total():
    assert sum(q["points"] for q in RAW["questions"]) == 100
    for q in RAW["questions"]: assert sum(r["points"] for r in q["rubric"]) == q["points"]
total()

assert 65536 - 2021 == 0xF81B and ieee(1, 2021) == "C4FCA000"
d, s, z = wire(0xF81B); assert d == s == "1101100000011111" and z == "1100010101000000"
assert "11000101 01000000" in sol(1, "ב") and format(0b11110 << 3 | (456 >> 8) << 1, "08b") == "11110010" and format(456 & 255, "08b") == "11001000"
src = mips(code(3, "א")); B0 = 0x40404040
vals = [(i * 0x9E3779B1 + 0x80010002) & 0xFFFFFFFF for i in range(25)]
r = A.run_mips(src, {"Vec": B0}, {B0 + 4 * i + j: v >> 8 * j & 255 for i, v in enumerate(vals) for j in range(4)})
assert [A.word(r["mem"], B0 + 4 * i) for i in range(25)] == [(v << 16 | v >> 16) & 0xFFFFFFFF for v in vals]
miss, S = lru([a for a, _ in r["data"]], 256, 4, 2)
assert miss == 1 and S == [["0x40404000"], [], [], []] and len(r["data"]) == 50 and 32 - 8 - 2 == 22
t = F(1, 3) + F(2, 3) / 4
assert t == F(1, 2) and [n for n in range(1, 99) if F(1, 3) + F(2, 3) / n == F(8, 10) * t] == [10]
print("21A-A refute OK")
