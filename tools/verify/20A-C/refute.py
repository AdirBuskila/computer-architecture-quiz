"""Independent re-derivation (own code; archlib only simulates the programs printed in the raw solution)."""
import sys, pathlib, json, re
R = pathlib.Path(__file__).resolve().parents[1]; sys.path.insert(0, str(R))
import archlib as A
from fractions import Fraction as F
CODE = "20A-C"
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

assert 65536 - 202 == 0xFF36 and ieee(1, 202) == "C34A0000"
assert wire(0xFF36) == ["0110110011111111", "01101100111111011", "00011101111111000"]
src = code(2, "א")
vals = [3, -3, 0, -1, 32767, -32767, -32768, 12, -12, -5]
r = A.run_basic(src, {0x300 + i: v for i, v in enumerate(vals)} | {0x30A: -9})
assert [r["mem"][0x300 + i] for i in range(11)] == [abs(v) & 0xFFFF for v in vals] + [-9 & 0xFFFF]
for w in ("SPA", "SZA"):                # the distractors fail
    q = A.run_basic(src.replace("SNA", w), {0x300 + i: v for i, v in enumerate(vals)})
    assert [q["mem"][0x300 + i] for i in range(10)] != [abs(v) & 0xFFFF for v in vals]
for n, p in ((100, 5), (7, 3)):
    done = [i + p for i in range(n)]; assert done[-1] == p + n - 1
a = [0x22002020 + 4 * k for k in range(120)]
assert lru(a, 128, 1, 8) == (4, [["0x22002180", "0x22002100", "0x22002080", "0x22002000"]])
assert lru(a, 128, 2, 4) == (4, [["0x22002100", "0x22002000"], ["0x22002180", "0x22002080"]])
assert sum(x < 0x22002080 for x in a) == 24
assert [n for n in range(1, 99) if F(1, 5) + F(4, 5) / n == F(2, 5)] == [4]
print("20A-C refute OK")
