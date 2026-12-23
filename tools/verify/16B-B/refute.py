# -*- coding: utf-8 -*-
"""Independent refuter: own arithmetic, no check.py; archlib only to run assembly. ASCII output."""
import itertools, json, pathlib, struct, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from archlib import run_basic
E = json.loads((HERE.parents[1] / "raw" / (HERE.name + ".json")).read_text(encoding="utf-8"))
Q = {(q["num"], q.get("part")): q for q in E["questions"]}
assert "\\\"" not in json.dumps([q["solution"].replace("\"", "") for q in E["questions"]]), "literal backslash-quote"
def lsb(b): return "".join(str(b >> i & 1) for i in range(8))
def line(bits):
    """stuff + NRZI from idle 1"""
    lv, run, out = 1, 0, ""
    for b in bits:
        if b == "1": run += 1
        else: run = 0; lv = 1 - lv
        out += str(lv)
        if run == 6: lv = 1 - lv; out += str(lv); run = 0
    return out
def frame(b, odd, stop): return "0" + lsb(b) + str((bin(b).count("1") + odd) % 2) + "1" * stop
def hamming(v):
    pos = [p for p in range(1, 22) if p & (p - 1)]
    ones = [p for i, p in enumerate(pos) if v >> i & 1]; x = 0
    for p in ones: x ^= p                      # parity positions = binary digits of the xor of the data positions
    return "".join("1" if p in ones or (p & (p - 1) == 0 and x & p) else "0" for p in range(1, 22))
def memory(ctx):
    m = {}
    for l in E["contexts"][ctx]["code"].splitlines()[1:]:
        a, *b = l.split(); m.update({int(a, 16) + i: int(x, 16) for i, x in enumerate(b)})
    return m
def orders(k, pre, cases, cell):
    """every permutation of the order step that still gives the right result"""
    L = next(s["lines"] for s in Q[k]["steps"] if s["type"] == "order"); ok = []
    for p in itertools.permutations(L):
        try: good = all(run_basic(pre + "\n".join(p), data=d, ac=0x1234, limit=60)["mem"].get(cell) == w for d, w in cases)
        except Exception: good = False
        if good: ok.append(list(p))
    assert ok == [L], ok
VALS = (0, 1, 2020, 0x7FFF, 0x8000, 0x8001, 0xFFFF, 0xFFF9, 0x4001)
A = "\u05d0"

m = memory("c1")
assert m[0x4DA4] + 256 * m[0x4DA5] == 0x2000 == 8192
w = bytes(m[0x4E50 + i] for i in range(4))
assert w == bytes.fromhex("45204c49") and struct.unpack("<f", w)[0] == 0xCC2045 / 16 == 836100.3125
assert (0x4DA % 8 * 4, 0x4E5 % 8 * 4, 0x4DA % 32, 0x4E5 % 32) == (8, 20, 26, 5)
assert hamming(0x2000) == "110000000000000100100"                     # same string as the official SAMP-3 answer
assert [frame(x, 0, 2) for x in (0, 0x20)] == ["000000000011", "000000100111"]
assert line(lsb(0) + lsb(0x20)) == "0101010101010010"
# Q2: MUX input vectors of the official SAMP-3 table (same printed question), Cy = S0
for a in range(16):
    for b in range(16):
        y = [(a + v + (s & 1)) % 16 for s, v in enumerate((15, 0, b, 15 - b, 0, 15 - a, 0, 15))]
        assert y == [(a - 1) % 16, (a + 1) % 16, (a + b) % 16, (a - b) % 16, a, 0, a, a]
assert 5 + 19 == 24 and 24 / 5 < 5 and 1 / (.25 + .75 / 3) == 2
orders((3, A), "", [({0x200: a & 0xFFFF, 0x201: b & 0xFFFF}, a - b & 0xFFFF) for a in (0, 5, 9, -7, 32767) for b in (0, 1, 9, -4)], 0x202)
print("refute OK 16B-B")
