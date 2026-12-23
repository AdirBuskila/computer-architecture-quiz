import json, pathlib, sys
T = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(T / "verify"))
from archlib import *

J = json.loads((T / "raw" / "21B-B.json").read_text(encoding="utf-8"))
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

assert nums("1"+B) == [16, 4096]
src = Qs["2"+A]["solution"].split("```\n")[1]
vals = [0, 1, -1, 2, -7, 6, 123, -181, 181, 255, -128, 32767, -32768]
for x in vals:
    for y in vals:
        r = run_basic(src, {0x300: x, 0x301: y})
        assert r["mem"][0x302] == twos(x * y, 16), (x, y)
assert signed(run_basic(src, {0x300: -7, 0x301: 6})["mem"][0x302], 16) == -42 == nums("2"+A)[1] and nums("2"+A)[0] == 16

M = Qs["2"+B]["solution"].split("```\n")[1]
for x, y in [(0, 5), (7, 6), (-7, 6), (-7, -6), (40000, -50000)]:
    mem = {0x1000 + i: b for i, b in enumerate((twos(x)).to_bytes(4, "little") + twos(y).to_bytes(4, "little"))}
    r = run_mips(M, sym={"nums": 0x1000}, mem=mem)
    assert signed(word(r["mem"], 0x1008)) == x * y, (x, y)

b = booth(7, 30, 8)
assert b["product"] == 210 and b["ops"] == 2 and nums("2"+G) == [2]
assert booth(7, 0b01010101, 8)["ops"] == 8

assert le_word(["30", "31", "32", "33"]) == 0x33323130 == 858927408
p = float_parts("33323130")
assert (p["sign"], p["biased"], p["exp"]) == (0, 102, -25) and p["frac"] in sol("3"+A)
assert format(float_of("33323130"), ".4e") == "4.1489e-08"
assert nums("3"+A) == [858927408, 102, -25]

c = Cache(1024, 32, 4)
assert not c.access(0x20202034) and c.access(0x20202038, True)
assert (c.sets, c.tagbits, c.block) == (8, 24, 32)
assert [(t["set"], t["block"], t["tag"], t["lru"], t["dirty"], t["base"]) for t in c.table()] == [(1, 4, 0x202020, 0, True, 0x20202020)]
assert nums("3"+B) == [32, 24, 1] and le_word(["34", "35", "36", "37"]) == 0x37363534
assert nums("4") == [0]
