"""Checks for SAMP-2: every computed value stated in solutions and steps."""
import sys, json, pathlib
TOOLS = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOOLS / "verify"))
from archlib import *

RAW = json.loads((TOOLS / "raw" / "SAMP-2.json").read_text(encoding="utf-8"))
Qs = {(q["num"], q.get("part", "")): q for q in RAW["questions"]}
def nums(n, p=""): return [s["answer"] for s in Qs[n, p]["steps"] if s["type"] == "numeric"]
def texts(n, p=""): return [s["accept"][0] for s in Qs[n, p]["steps"] if s["type"] == "text"]
def sol(n, p=""): return Qs[n, p]["solution"]
def has(n, p, *xs):
    for x in xs: assert str(x) in sol(n, p), (n, x.encode("unicode_escape") if isinstance(x, str) else x)

import re
lines = re.findall(r"^(4[de][0-9a-f]0)  ((?:[0-9a-f]{2} ?){16})$", RAW["contexts"]["c3"]["text"], re.M)
assert len(lines) == 16
M = {int(a, 16) + i: b for a, row in lines for i, b in enumerate(row.split())}

def sim(seq, r):
    st = []
    for s in seq:
        op, reg = s.split()
        if op == "PUSH": st.append(r[reg])
        else: r[reg] = st.pop()
    return r
assert sim(Qs[1, "א"]["steps"][0]["lines"], {"AX": 1, "BX": 2}) == {"AX": 2, "BX": 1}

prog = sol(2).split("```asm\n")[1].split("\n```")[0]
for x in range(65536):
    mem, lab, start = assemble(prog)
    r = run_basic(prog, data={lab["NUM"]: x}, e=x & 1)
    want = x >> 1 if x & 1 else (x >> 1) | (x & 0x8000)
    assert r["mem"][lab["NUM"]] == want, x
assert texts(2) == ["FFFE"] and (0xFFFC >> 1 | 0x8000) == 0xFFFE

x = le_word([M[0x4da8], M[0x4da9]]); y = le_word([M[0x4e5E + i] for i in range(4)])
assert format(x, "04X") == "756C" and x == 30060
assert format(y, "08X") == "4D204D53"
p = float_parts(format(y, "08X"))
assert (p["sign"], p["biased"], p["exp"], p["frac"]) == (0, 154, 27, "01000000100110101010011")
assert float_of("4D204D53") == 168088880
has(3, "א", 30060, 168088880, p["frac"])
assert texts(3, "א") == ["756C", "4D204D53"] and nums(3, "א") == [30060, 27, 168088880]

c = Cache(512, 16, 4)
for a in (0x4da8, 0x4da9, 0x4e5E, 0x4e5F, 0x4e60, 0x4e61): c.access(a)
assert [(t["block"], t["set"], t["tag"], t["lru"]) for t in c.table()] == [(8, 2, 0x9B, 0), (20, 5, 0x9C, 0), (24, 6, 0x9C, 0)]
assert nums(3, "ב") == [8, 20, 24]
for t in c.table(): has(3, "ג", " ".join(M[t["base"] + i] for i in range(16)))
assert texts(3, "ג") == [M[0x4e60]] and nums(3, "ג") == [2] and nums(3, "ד") == [0x4e5E % 4]
print("OK SAMP-2")
