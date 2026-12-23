"""Checks for SAMP-5: every computed value stated in solutions and steps."""
import sys, json, pathlib
TOOLS = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOOLS / "verify"))
from archlib import *

RAW = json.loads((TOOLS / "raw" / "SAMP-5.json").read_text(encoding="utf-8"))
Qs = {(q["num"], q.get("part", "")): q for q in RAW["questions"]}
def nums(n, p=""): return [s["answer"] for s in Qs[n, p]["steps"] if s["type"] == "numeric"]
def texts(n, p=""): return [s["accept"][0] for s in Qs[n, p]["steps"] if s["type"] == "text"]
def sol(n, p=""): return Qs[n, p]["solution"]
def has(n, p, *xs):
    for x in xs: assert str(x) in sol(n, p), (n, x.encode("unicode_escape") if isinstance(x, str) else x)

def ham(rx):
    s = hamming_syndrome(rx)
    fix = rx[:s - 1] + str(1 - int(rx[s - 1])) + rx[s:]
    return s, fix, "".join(fix[i - 1] for i in (3, 5, 6, 7, 9, 10, 11))
s, fix, data = ham("10011111001")
assert (s, fix, data) == (2, "11011111001", "0111001") and hamming_encode(data) == fix
assert data[::-1] == "1001110" and int(data[::-1], 2) == 0x4E
assert nums(1) == [2, 7] and texts(1) == [fix, data[::-1]]
assert ham("11001110011")[0] == 6     # the word the official solution really solves
assert [a % 8 for a in range(0x556, 0x55A)] == [6, 7, 0, 1] and nums(2, "א") == [6, 2]
c = Cache(1024, 16, 8)
assert (c.nblocks, c.sets, c.tagbits) == (64, 8, 25) and nums(2, "ב") == [64, 8, 25]
def alu(sel, a, b):
    x, y = [(a, b), (a, ~b & 15), (0, b >> 1 | b & 8), (15, b)][sel]
    t = x + y + (sel & 1)
    return t & 15, t >> 4
for a in range(16):
    for b in range(16):
        assert [alu(s, a, b)[0] for s in range(4)] == [(a + b) & 15, (a - b) & 15, b >> 1 | b & 8, b]
assert nums(3, "א") == [alu(2, 0, 0b1010)[0]]

MEM = {0x200 + i: int(v, 16) for i, v in enumerate("2345 1347 B343 7800 7040 1346 1348 B344 7001".split())}
MEM.update({a: int(v, 16) for a, v in zip(range(0x343, 0x34B), "8349 734A 6349 5348 4347 3346 2345 1344".split())})
r = run_basic((MEM, 0x200))
assert (r["mem"][0x349], r["mem"][0x34A], r["ac"], r["pc"], r["cycles"]) == (0xA690, 0x868E, 0x868E, 0x209, 46)
assert 0x53486349 + 0x33464347 == 0x868EA690
has(4, "א", "868E A690"); has(4, "ב", "868E", "209"); has(4, "ג", 46)
assert texts(4, "א") == ["868E"] and texts(4, "ב") == ["868E", "209"] and nums(4, "ג") == [5, 46] and nums(4, "א") == [349]
print("OK SAMP-5")
