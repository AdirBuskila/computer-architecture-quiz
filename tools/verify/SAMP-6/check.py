"""Checks for SAMP-6: every computed value stated in solutions and steps."""
import sys, json, pathlib
TOOLS = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOOLS / "verify"))
from archlib import *

RAW = json.loads((TOOLS / "raw" / "SAMP-6.json").read_text(encoding="utf-8"))
Qs = {(q["num"], q.get("part", "")): q for q in RAW["questions"]}
def nums(n, p=""): return [s["answer"] for s in Qs[n, p]["steps"] if s["type"] == "numeric"]
def texts(n, p=""): return [s["accept"][0] for s in Qs[n, p]["steps"] if s["type"] == "text"]
def sol(n, p=""): return Qs[n, p]["solution"]
def has(n, p, *xs):
    for x in xs: assert str(x) in sol(n, p), (n, x.encode("unicode_escape") if isinstance(x, str) else x)

rx = "10011111001"; s = hamming_syndrome(rx)
fix = rx[:s - 1] + str(1 - int(rx[s - 1])) + rx[s:]
data = "".join(fix[i - 1] for i in (3, 5, 6, 7, 9, 10, 11))
assert s == 2 and hamming_encode(data) == fix == "11011111001" and data[::-1] == "1001110"
assert nums(1) == [2] and texts(1) == [fix, data[::-1]]
assert hamming_syndrome("11001110011") == 6
c = Cache(4096, 16, 8)
assert (c.nblocks, c.sets, c.tagbits) == (256, 32, 23) and nums(2) == [32, 23]
def alu(sel, a):
    x, y = [(a, 15), (a, 0), (a >> 1 | a & 8, 0), (a, 15)][sel]
    return (x + y + (sel & 1)) & 15
for a in range(16): assert [alu(s, a) for s in range(4)] == [(a - 1) & 15, (a + 1) & 15, a >> 1 | a & 8, a]
assert nums(3) == [alu(2, 0b1001)]

M = {0x22A: 0x722B, 0x22B: 0x7000, 0x22C: 0x722F, 0x22F: 0x922A, 0x230: 0x7008, 0x231: 0x4240,
     0x232: 0x7200, 0x233: 0x7020, 0x240: 0x322C, 0x241: 0xF400}
# run in two pieces: 22F..233, then 240..241 (the note's assumption)
a = run_basic((M, 0x22F), ac=0x4000, stop=0x234)
assert a["ac"] == 0x5000
b = run_basic((a["mem"], 0x240), ac=a["ac"], e=a["e"])
assert (b["ac"], b["pc"], b["outr"], b["mem"][0x22C], b["e"]) == (0x5000, 0x242, 0, 0x5000, 0)
assert a["cycles"] + b["cycles"] == 27 and nums(4, "ג") == [6, 27]
assert [t[1] for t in a["trace"]] == [0x922A, 0x7008, 0x7200, 0x7020]
assert M[0x22A] & 0xFFF == 0x22B and texts(4, "א") == ["22B"]
assert 0x5000 == 20480 and texts(4, "ב") == ["5000", "242", "7000"] and nums(4, "ב") == [20480]
assert 0xF400 & 0xFFF == 0x400
print("OK SAMP-6")
