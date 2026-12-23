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

assert (~5 & 0xFFFF) + 1 == 0xFFFB
assert hamming(0xFFFB) == "001010111111111111111"
fr = [frame(x, 0, 2) for x in (0xFB, 0xFF)]
assert fr == ["011011111111", "011111111011"] and 24 / 38400 == 625e-6
assert line(lsb(0xFB) + lsb(0xFF)) == "110000000111111100"
assert 32 - 4 - 3 == 25
def hits(size):
    seen, h, n = set(), 0, 0
    for i in (0, 2, 4, 6):
        for base in (0x4DD0, 0x4E50):
            b = base + i * size >> 4; h += b in seen; n += 1; seen.add(b)
    return h, n, seen
assert hits(2) == (6, 8, {0x4DD, 0x4E5}) and hits(4)[0] == 4 and 0x4DD % 8 == 0x4E5 % 8 == 5
assert (0x4DD >> 3, 0x4E5 >> 3) == (0x9B, 0x9C)
assert 1 / (.25 + .75 / 5) == 2.5 and 5 + 14 == 19
orders((3, A), "CLE\n", [({0x300: v}, v >> 1 | v & 0x8000) for v in VALS], 0x300)
print("refute OK 16B-A")
