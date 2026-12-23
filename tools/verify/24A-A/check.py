import json, pathlib, sys
T = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(T / "verify"))
from archlib import *

J = json.loads((T / "raw" / "24A-A.json").read_text(encoding="utf-8"))
Qs = {f"{q['num']}{q.get('part', '')}": q for q in J["questions"]}
A, B, G, D = "\u05d0", "\u05d1", "\u05d2", "\u05d3"


def sol(k): return Qs[k]["solution"]
def nums(k): return [s["answer"] for s in Qs[k]["steps"] if s["type"] == "numeric"]
def texts(k): return [s["accept"][0] for s in Qs[k]["steps"] if s["type"] == "text"]


# rubric sums and step counts
for k, q in Qs.items():
    if "hold" in q: continue
    assert sum(r["points"] for r in q["rubric"]) == q["points"], k
    assert 2 <= len(q["steps"]) <= 5, k

assert format(2024, "04X") == "07E8" and 0x7EB == 2027
raw = lsb(0xE8) + lsb(0x07)
assert stuff(raw) == "00010111111000000" and usb([0xE8, 0x07]) == "01001111111010101"
assert stuff(raw) in sol("1"+B) and usb([0xE8, 0x07]) in sol("1"+B)
assert texts("1"+B) == ["07E8", stuff(raw), usb([0xE8, 0x07]), "11111000"]
assert i2c_write(124, [2, 7, 0xE8]) in sol("1"+B) and i2c_write(421, [2, 7, 0xE8]) in sol("1"+B)

P = """ORG 100
ION
LDA 400
CMA
INC
ADD 300
SNA
BUN WR
CMA
INC
WR, IOF
STA 500
ION"""
for x, y in [(10, 3), (3, 10), (5, 5), (-7, -4), (-7, 4), (0, -32767), (-100, 100), (20000, -10000)]:
    r = run_basic(P, {0x300: x, 0x400: y})
    assert r["mem"][0x500] == abs(x - y) and r["ien"] == 1, (x, y)
    assert r["mem"][0x500] == run_basic(P, {0x300: y, 0x400: x})["mem"][0x500]
# the findbug variant fails
assert run_basic(P.replace("SNA", "SPA"), {0x300: 10, 0x400: 3})["mem"][0x500] != 7

a = next(i / 10000 for i in range(10001) if i / 10000 + (1 - i / 10000) / 4 >= 0.5 - 1e-9)
assert abs(a - 1/3) < 1e-3
n = next(n for n in range(1, 99) if amdahl(1/3, n) ** -1 <= 0.45)
assert n == 6 and nums("3"+A) == [0.333, 6, 2] and round(100 / amdahl(1/3, 6), 1) == 44.4

M = """la $t1, vec
lw $t4, val1
Loop1: lw $t0, ($t1)
srav $t0, $t0, $t4
sw $t0, ($t1)
addi $t1, $t1, 4
addi $t4, $t4, -1
bne $t4, $zero, Loop1"""
mem = {0x1000: 8, **{0x25802580 + i: 0x80 + i for i in range(4)}}
assert le_word(["80", "81", "82", "83"]) == 0x83828180
r = run_mips(M, sym={"vec": 0x25802580, "val1": 0x1000}, mem=mem)
w = word(r["mem"], 0x25802580)
assert w == 0xFF838281 and signed(w) == -8158591 == nums("4"+A)[0] and 0x7C7D7F == 8158591
assert 7*16**5 + 12*16**4 + 7*16**3 + 13*16**2 + 7*16 + 15 == 8158591
assert [r["mem"][0x25802580 + i] for i in range(4)] == [0x81, 0x82, 0x83, 0xFF]

c = Cache(1024, 32, 4)
for k in r["order"]: c.access(0x08080808 + 4 * k)
assert (c.sets, c.tagbits, len(r["order"]), c.hits, c.misses) == (8, 24, 50, 48, 2)
assert [(t["set"], t["block"], t["lru"], t["tag"]) for t in c.table()] == [(0, 0, 0, 0x080808), (1, 4, 0, 0x080808)]
assert nums("4"+B) == [c.sets, len(r["order"]), c.misses, round(100 * c.rate)]
assert c.split(0x0A0A0A0A) == (0x0A0A0A, 0, 10)
full = Cache(1024, 32, 4)
for i in range(4): full.access(i * 256)
assert max(t["lru"] for t in full.table()) == 3 == nums("4"+G)[1]
full.access(0x0A0A0A0A)
assert max(t["lru"] for t in full.table()) == 3
