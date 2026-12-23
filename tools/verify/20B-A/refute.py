"""Independent re-derivation (own code; archlib only simulates the programs printed in the raw solution)."""
import sys, pathlib, json, re
R = pathlib.Path(__file__).resolve().parents[1]; sys.path.insert(0, str(R))
import archlib as A
from fractions import Fraction as F
CODE = "20B-A"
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

assert 65536 - 203 == 0xFF35 and ieee(1, 203) == "C34B0000"
d, s, z = wire(0xFF35); assert (d, s, z) == ("1010110011111111", "10101100111111011", "10011101111111000")
src = mips(code(3, "א")); r = A.run_mips(src, {"Vec": 0x2000})
assert [A.word(r["mem"], 0x2000 + 4 * i) for i in range(26)] == list(range(1, 26)) + [0]
bad = src.replace("addi $t1, $t0, 1", "addi $t1, $t1, 1"); assert bad != src
r = A.run_mips(bad, {"Vec": 0x2000}); assert [A.word(r["mem"], 0x2000 + 4 * i) for i in range(3)] == [1, 5, 9]
T = lambda n: F(1, 5) + F(4, 5) / n
assert T(6) == F(1, 3) and not T(6) < F(1, 3) and T(7) < F(1, 3)
miss, S = lru([0x10203040 + 4 * j for j in range(120)], 128, 2, 4)
assert miss == 5 and S == [["0x10203200", "0x10203100", "0x10203000"], ["0x10203180", "0x10203080"]]
# WRITE: the official expression would write during fetch (R'T1) and never in the interrupt cycle (RT1)
assert "WRITE = RT_1 + (D_3+D_5)T_4 + D_6T_6" in sol(2, "א")
print("20B-A refute OK")
