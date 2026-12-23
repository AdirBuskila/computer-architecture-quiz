"""Checks for SAMP-4: every computed value stated in solutions and steps."""
import sys, json, pathlib
TOOLS = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOOLS / "verify"))
from archlib import *

RAW = json.loads((TOOLS / "raw" / "SAMP-4.json").read_text(encoding="utf-8"))
Qs = {(q["num"], q.get("part", "")): q for q in RAW["questions"]}
def nums(n, p=""): return [s["answer"] for s in Qs[n, p]["steps"] if s["type"] == "numeric"]
def texts(n, p=""): return [s["accept"][0] for s in Qs[n, p]["steps"] if s["type"] == "text"]
def sol(n, p=""): return Qs[n, p]["solution"]
def has(n, p, *xs):
    for x in xs: assert str(x) in sol(n, p), (n, x.encode("unicode_escape") if isinstance(x, str) else x)

rx = "111101101111"
assert hamming_syndrome(rx) == 1 == nums(1)[0]
fix = "0" + rx[1:]
assert hamming_syndrome(fix) == 0 and fix == texts(1)[0]
data = "".join(fix[i - 1] for i in (3, 5, 6, 7, 9, 10, 11, 12))
v = int(data[::-1], 2)
assert v == 0xFD and signed(v, 8) == -3 == nums(1)[1] and texts(1)[1] == "FD"
assert hamming_encode(data) == fix and int(data, 2) == 0xBF
# the official solution works on a different word
assert hamming_syndrome("011111111110") == 1 and rx != "011111111110"
assert [1 for _ in range(1) if 0x2016 % 8 == 6] and nums(2, "א") == [0x2016 % 8, 2]
assert [a % 8 for a in range(0x2016, 0x201A)] == [6, 7, 0, 1]
c = Cache(4096, 32, 8)
assert (c.sets, c.tagbits, c.off, c.idx) == (16, 23, 5, 4) and nums(2, "ב") == [16, 23, 3]

# rotator: D_i = mux(sel; A_i, Y_{i+1}, Y_{i+2}, Y_{i+3})
def step(sel, a, y): return a if sel == 0 else sum((y >> (i + sel) % 4 & 1) << i for i in range(4))
assert [step(s, 0b1011, 0b1011) for s in range(4)] == [0b1011, 0b1101, 0b1110, 0b0111]
for y in range(16):
    for k in (1, 2, 3): assert step(k, 0, y) == (y >> k | y << 4 - k) & 15
assert format(step(1, 0, 0b1011), "04b") == texts(3, "א")[0]
# the printed table of the official solution fails the exam's own example
off = [["a0", 3, 0, 1], ["a1", 0, 1, 2], ["a2", 1, 2, 3], ["a3", 2, 3, 0]]
assert any(sum((0b1011 >> off[i][s] & 1) << i for i in range(4)) != step(s, 0, 0b1011) for s in (1, 2, 3))
assert nums(3, "ב") == [3, 1]

prog = sol(4, "א").split("```asm\n")[1].split("\n```")[0]
mem, lab, start = assemble(prog)
for x in range(65536):
    r = run_basic(prog, data={lab["NUM"]: x})
    s = signed(x, 16)
    assert r["mem"][lab["NUM"]] == (abs(s) & 0xFFFF)
    assert r["cycles"] == (27 if s < 0 else 14)
assert texts(4, "א") == ["0005"] and nums(4, "ב") == [14, 27]
print("OK SAMP-4")
