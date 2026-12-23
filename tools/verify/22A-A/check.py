import json, pathlib, sys
T = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(T / "verify"))
from archlib import *

J = json.loads((T / "raw" / "22A-A.json").read_text(encoding="utf-8"))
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

assert le_word(["F4", "F5", "F6", "F7"]) == 0xF7F6F5F4
p = float_parts("F7F6F5F4")
assert (p["sign"], p["biased"], p["exp"], p["frac"]) == (1, 239, 112, "11101101111010111110100")
assert format(float_of("F7F6F5F4"), ".4e") == "-1.0018e+34" and nums("1"+A) == [239, 112]
assert p["frac"].rstrip("0") in sol("1"+A)

c = Cache(1024, 16, 4)
assert not c.access(0x20202024) and not c.access(0x20204028) and c.access(0x20202020, True)
assert (c.sets, c.tagbits) == (16, 24) and c.split(0x20202024)[1] == c.split(0x20204028)[1] == 2
assert [(t["set"], t["block"], t["tag"], t["lru"]) for t in c.table()] == [(2, 8, 0x202020, 0), (2, 9, 0x202040, 1)]
assert c.split(0x20204024)[:2] == c.split(0x20204028)[:2]
assert round(100 * c.rate, 2) == 33.33 and nums("1"+B) == [16, 2, 8, 33.3]

bits = stuff(lsb(0xF2) + lsb(0xF1))          # official word F1F2, LSB first
assert bits == "0100111110001111" and usb([0xF2, 0xF1]) == "0010000001011111"
assert usb([0xF1, 0xF2]) == "1010000011011111" and usb([0xF1, 0xF2]) in sol("1"+G)   # the note: little endian word F2F1
assert texts("1"+G) == [bits, usb([0xF2, 0xF1]), "10001000", "11110010"]
assert i2c_write(0x44, [0xF1, 0xF2]) in sol("1"+G)
assert all((b >> 4) != (~b & 15) for b in (0xF1, 0xF2))

assert nums("2"+B) == [CYC[6] - 1, 3] and (CYC[3], CYC[4], CYC[0], CYC[1], CYC[2], CYC[5]) == (5, 5, 6, 6, 6, 6)
assert nums("2"+G) == [2 ** 4]

P = """ORG 100
LDA 221
CIL
LDA 221
CIR
STA 221
LDA 220
CIR
STA 220
HLT"""
def run(v, src=P):
    m = run_basic(src, {0x220: v & 0xFFFF, 0x221: v >> 16})["mem"]
    return m[0x221] << 16 | m[0x220]
tests = [0, 1, 0xFFFFFFFF, 0x80000000, 0x7FFFFFFF, 0x00010000, 0x00010001, 0xA380A380, 0x6380A380, 0xFFFF0000]
for v in tests:
    assert run(v) == twos(signed(v) >> 1), hex(v)
assert any(run(v, P.replace("CIL", "CIR")) != twos(signed(v) >> 1) for v in tests)

assert nums("3"+B) == [8] and nums("3"+A) == [32]
n = next(n for n in range(1, 99) if 1 / amdahl(0.15, n) < 0.25)
assert n == 9 and nums("4"+A) == [0.85, 9] and round(1 / 0.15, 1) == 6.7

F = J["contexts"]["fib"]["text"].split("```\n")[1].split("\n```")[0].split(".text\n")[1]
r = run_mips(F, sym={"fib": 0x1000})
want = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
assert [word(r["mem"], 0x1000 + 4 * i) for i in range(10)] == want and max(r["mem"]) == 0x1027
row = next(l for l in sol("3"+G).splitlines() if l.startswith("value"))
assert [int(x) for x in row.split(":")[1].split()] == want
assert r["order"].count(5) == 8 and nums("3"+G) == [8, 1, 34]
taken = sum(1 for a, b in zip(r["order"], r["order"][1:]) if a == 11 and b == 5)
assert taken == 7
ins = r["ins"]; a = pipeline(ins, r["order"]); o2 = [2, 0, 1] + r["order"][3:]; b = pipeline(ins, o2)
assert [x["E"] for x in a[:4]] == [3, 6, 7, 10] and [x["E"] for x in b[:4]] == [3, 4, 7, 8]
assert a[-1]["W"] - b[-1]["W"] == 2 and nums("3"+D) == [2, 7, 6]
swapped = F.splitlines(); swapped = [swapped[2], swapped[0], swapped[1]] + swapped[3:]
assert run_mips("\n".join(swapped), sym={"fib": 0x1000})["mem"] == r["mem"]
