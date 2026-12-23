"""Checks for SAMP-1: every computed value stated in solutions and steps."""
import sys, json, pathlib
TOOLS = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOOLS / "verify"))
from archlib import *

RAW = json.loads((TOOLS / "raw" / "SAMP-1.json").read_text(encoding="utf-8"))
Qs = {(q["num"], q.get("part", "")): q for q in RAW["questions"]}
def nums(n, p=""): return [s["answer"] for s in Qs[n, p]["steps"] if s["type"] == "numeric"]
def texts(n, p=""): return [s["accept"][0] for s in Qs[n, p]["steps"] if s["type"] == "text"]
def sol(n, p=""): return Qs[n, p]["solution"]
def has(n, p, *xs):
    for x in xs: assert str(x) in sol(n, p), (n, x.encode("unicode_escape") if isinstance(x, str) else x)

MEM = """4da0  4e 47 0d 0a 00 20 56 61 6c 75 65 20 3d 20 00 20
4e00  52 0d 0a 00 20 32 2e 20 47 53 4d 20 4d 4f 44 45
4e30  20 4c 49 53 54 0d 0a 00 20 33 2e 20 47 53 4d 20"""
rows = {int(l.split()[0], 16): l.split()[1:] for l in MEM.splitlines()}
ctx = RAW["contexts"]["c1"]["text"]
for l in MEM.splitlines(): assert l in ctx

c = Cache(512, 16, 4)
for a in [0x4e0C, 0x4e0A, 0x4e3C, 0x4e38, 0x4e04, 0x4e02, 0x4e08, 0x4e3A, 0x4e04, 0x4e00]: c.access(a)
assert (c.block, c.sets, c.tagbits) == (16, 8, 25) and nums(1, "א") == [16, 8, 25]
t = c.table()
assert [(x["set"], x["block"], x["tag"], x["lru"]) for x in t] == [(0, 0, 0x9C, 0), (3, 12, 0x9C, 0)]
for x in t: has(1, "ב", " ".join(rows[x["base"]]))
assert nums(1, "ב") == [3, 12, 0] and texts(1, "ב") == [rows[0x4e30][0]]
assert (c.misses, c.hits) == (2, 8) and nums(1, "ג") == [2, 80]
assert ["hit" if h else "miss" for _, h, _, _ in c.log] == ["miss", "hit", "miss"] + ["hit"] * 7

word_ = le_word(["81", "82", "83", "84"])
assert format(word_, "08X") == "84838281" == texts(2)[0]
p = float_parts("84838281")
assert (p["sign"], p["biased"], p["exp"]) == (1, 9, -118) and nums(2) == [9, -118]
assert p["frac"] == "00000111000001010000001"
v = -(2.0 ** -118) * (1 + sum(2.0 ** -k for k in (6, 7, 8, 14, 16, 23)))
assert v == float_of("84838281") and abs(v + 3.09e-36) < 1e-38
has(2, "", "1 00001001 " + p["frac"])

for start in (0, 41, 0xFFFF):
    for prog in ["LDA 400\nINC\nSTA 400\nHLT", "\n".join(Qs[3, "א"]["steps"][0]["lines"])]:
        assert run_basic(prog, data={0x400: start})["mem"][0x400] == (start + 1) & 0xFFFF
assert nums(3, "ב") == [6]
for m, q in [(3, -4), (-7, 5), (2**31 - 1, -2**31), (-12345, -6789)]:
    assert booth(m, q, 32)["product"] == m * q
assert booth(-2**31, 3, 32)["product"] != -2**31 * 3     # the note: most negative multiplicand needs one more bit
assert booth(-2**31, 3, 33)["product"] == -2**31 * 3
assert nums(4) == [32, 5]
print("OK SAMP-1")
