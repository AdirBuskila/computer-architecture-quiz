"""Independent re-derivation (own code; archlib only simulates the programs printed in the raw solution)."""
import sys, pathlib, json, re
R = pathlib.Path(__file__).resolve().parents[1]; sys.path.insert(0, str(R))
import archlib as A
from fractions import Fraction as F
CODE = "20A-A"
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

v = 0x83828180; fr = v & 0x7FFFFF
assert v >> 31 == 1 and (v >> 23 & 255) - 127 == -120 and [23 - i for i in range(22, -1, -1) if fr >> i & 1] == [6, 8, 15, 16]
def frame(b):
    d = [b >> i & 1 for i in range(8)]; return "".join(map(str, [0] + d + [sum(d) % 2, 1]))
assert frame(0x92) + " " + frame(0x93) == "00100100111 01100100101" and "00100100111 01100100101" in sol(1, "ב")
# Q1d: decode by comparing neighbours; level 1 before the first bit is given in the question
L = [0x9392 >> i & 1 for i in range(16)]
dec = lambda first: "".join(str(int(a == b)) for a, b in zip([first] + L, L))
assert dec(1) == "0001001011010010" and dec(0) == "1001001011010010"
OFF = "0010010111011011"
shift = dec(1)[1:]                      # first line bit taken as the starting level
assert shift[:8] == OFF[:8] and shift[8:] == "1010010" and shift[8:] != OFF[8:15]
assert OFF not in (dec(0), dec(1)) and OFF[8:] != "{:08b}".format(0xD3)[::-1]
assert 4 + 8 != 15 and 0xA + 4 != 15
# Q2: both numberings, on real values
def rot(val, k, sign): return [val[(j + sign * k) % 8] for j in range(8)]
val = list("abcdefgh")                  # val[j] = content of Qj
for k in range(1, 8):
    assert rot(val, k, 1) == val[k:] + val[:k]                                    # Q0 leftmost: official wiring rotates left
    m = val[::-1]; assert rot(val, k, -1)[::-1] == m[k:] + m[:k]                  # Q7 leftmost: other wiring rotates left
# Q3
a = [0x2028, 0x202C] + [0x2030 + 4 * i for i in range(9)] * 10
miss, S = lru(a, 16, 8, 4); assert miss == 4 and len(a) == 92 and [i for i, x in enumerate(S) if x] == [2, 3, 4, 5]
assert F(5 + 92 - 1, 5) == F(192, 10)
# Q4a: the printed listing, address column removed
src = "\n".join(re.sub(r"^[0-9A-F]{3}\s+", "", l) for l in code(4, "א").splitlines())
data = {0x300 + i: i * i - 20 for i in range(11)}
r = A.run_basic(src, data); assert [r["mem"][0x300 + i] for i in range(11)] == [(20 - i * i) & 0xFFFF for i in range(10)] + [80]
listing = re.findall(r"^([0-9A-F]{3}) .*/ ([0-9A-F]{4})$", code(4, "א"), re.M)
m = A.assemble(src)[0]; assert len(listing) == 12 and all(m[int(x, 16)] == int(y, 16) for x, y in listing)
r = A.run_basic(src.replace("ISZ PTR ", "CLE "), data); assert r["mem"][0x300] == -20 & 0xFFFF and r["mem"][0x301] == -19 & 0xFFFF
assert [n for n in range(1, 99) if F(1, 4) + F(3, 4) / n == F(1, 3)] == [9]
print("20A-A refute OK")
