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

m = memory("c2")
assert m[0x4E36] + 256 * m[0x4E37] == 10
w = bytes(m[0x4E56 + i] for i in range(4)); u = int.from_bytes(w, "little")
assert u == 0x20000A0D and u >> 23 == 64 and struct.unpack("<f", w)[0] == 2.0 ** -63 * (1 + 0xA0D / 2 ** 23)
b1, b2 = 0x4E36 >> 4, 0x4E56 >> 4
assert (b1 % 32, b2 % 32, b1 % 16 * 2, b2 % 16 * 2) == (3, 5, 6, 10)
assert [frame(x, 1, 1) for x in (10, 0)] == ["00101000011", "00000000011"]
assert line(lsb(10) + lsb(0)) == "0011010101010101"
assert len("0101000") == 7 and len("01010000000000000000") == 20      # the official strings are too short / too long
assert 1 / (.25 + .75 / 3) == 2 and abs(1 / (.25 + .75 / 9) - 3) < 1e-12 and 1 + 24 / 5 < 25 / 4
assert 0x2 << 12 | 0x700 == 0x2700 and 0x4 << 12 | 0x306 == 0x4306 and 0x3 << 12 | 0x700 == 0x3700
assert 4 + 6 + 4 + 5 + 4 + 5 == 4 + 6 + 4 + 4 + 5 + 5 == 28
orders((1, A), "CLE\n", [({0x700: v}, v >> 1 if v >> 15 else v << 1 & 0xFFFF) for v in VALS], 0x700)
print("refute OK 17B-A")
