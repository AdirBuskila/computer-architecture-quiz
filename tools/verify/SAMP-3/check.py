"""Checks for SAMP-3: every computed value stated in solutions and steps."""
import sys, json, pathlib
TOOLS = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOOLS / "verify"))
from archlib import *

RAW = json.loads((TOOLS / "raw" / "SAMP-3.json").read_text(encoding="utf-8"))
Qs = {(q["num"], q.get("part", "")): q for q in RAW["questions"]}
def nums(n, p=""): return [s["answer"] for s in Qs[n, p]["steps"] if s["type"] == "numeric"]
def texts(n, p=""): return [s["accept"][0] for s in Qs[n, p]["steps"] if s["type"] == "text"]
def sol(n, p=""): return Qs[n, p]["solution"]
def has(n, p, *xs):
    for x in xs: assert str(x) in sol(n, p), (n, x.encode("unicode_escape") if isinstance(x, str) else x)

import re
M = {int(a, 16) + i: b for a, row in re.findall(r"^(4[de][0-9a-f]0)  ((?:[0-9a-f]{2} ?){16})$", RAW["contexts"]["c2"]["text"], re.M)
     for i, b in enumerate(row.split())}
assert len(M) == 256
# per-bit ALU: X = A, Y from an 8:1 mux, Cin = S0
def alu(sel, a, b):
    y = [15, 0, b, ~b & 15, 0, ~a & 15, 0, 15][sel]
    return (a + y + (sel & 1)) & 15
for a in range(16):
    for b in range(16):
        want = [a - 1, a + 1, a + b, a - b, a, 0, a, a]
        assert [alu(s, a, b) for s in range(8)] == [w & 15 for w in want]
assert nums(1) == [alu(0, 0b0110, 0)]

w = le_word([M[0x4da4], M[0x4da5]]); f = le_word([M[0x4e50 + i] for i in range(4)])
assert w == 0x2000 == 8192 and format(f, "08X") == "494C2045"
p = float_parts("494C2045")
assert (p["sign"], p["biased"], p["exp"]) == (0, 146, 19)
assert p["frac"] == "10011000010000001000101" and float_of("494C2045") == 836100.3125
assert 2.0**19 * (1 + sum(2.0**-k for k in (1, 4, 5, 10, 17, 21, 23))) == 836100.3125
has(2, "א", "0 10010010 " + p["frac"], 836100.3125, 8192)
assert texts(2, "א") == ["2000"] and nums(2, "א") == [8192, 146, 836100.3125]

c4 = Cache(512, 16, 4); d = Cache(512, 16, 1)
for a in (0x4da4, 0x4e50): c4.access(a); d.access(a)
assert [t["block"] for t in c4.table()] == [8, 20]
assert sorted(t["block"] for t in d.table()) == [5, 26] and d.tagbits == 23
assert nums(2, "ב") == [8, 20, 26, 23]

code = hamming_encode(format(0x2000, "016b")[::-1])
assert len(code) == 21 and code == "110000000000000100100"
assert [i + 1 for i, c in enumerate(code) if c == "1"] == [1, 2, 16, 19]
has(2, "ג", code); assert texts(2, "ג") == [code] and nums(2, "ג") == [5, 19]
def sim(seq, r):
    st = []
    for s in seq:
        op, reg = s.split()
        if op == "PUSH": st.append(r[reg])
        else: r[reg] = st.pop()
    return r
assert sim(Qs[3, "א"]["steps"][0]["lines"], {"AX": 1, "BX": 2}) == {"AX": 2, "BX": 1}
print("OK SAMP-3")
