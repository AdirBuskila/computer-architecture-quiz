"""Checks every computable value of 26A-B (solutions and steps)."""
import importlib.util, json, pathlib, sys

HERE = pathlib.Path(__file__).resolve()
sys.path.insert(0, str(HERE.parents[1]))
from archlib import *

raw = json.loads((HERE.parents[2] / "raw" / "26A-B.json").read_text(encoding="utf-8"))
Q = {(q["num"], q["part"]): q for q in raw["questions"]}
spec = importlib.util.spec_from_file_location("g", HERE.parents[2] / "gen" / "gen_26A-B.py")
g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)

# Q1a
mem = [f"D{h}" for h in "0123456789ABCDEF"]
a, b = le_word(mem[0:4]), le_word(mem[4:8])
assert a == 0xD3D2D1D0 and b == 0xD7D6D5D4 and -signed(a) == 0x2C2D2E30 and signed(a) == -741158448
p = float_parts("D7D6D5D4")
assert (p["sign"], p["biased"], p["exp"]) == (1, 175, 48)
assert f"1 {175:08b} {p['frac']}" in Q[1, "א"]["solution"] and "1." + p["frac"] in Q[1, "א"]["solution"]
assert f"{float_of('D7D6D5D4') / 1e14:.3f}" == "-4.724"
# Q1b
bytes_ = [0xD4, 0xD5, 0xD6, 0xD7]
data = "".join(lsb(x) for x in bytes_)
line = usb(bytes_)
grp = lambda s: " ".join(s[i:i + 8] for i in range(0, len(s), 8))
assert stuff(data) == data and max(len(x) for x in data.split("0")) == 5
assert grp(data) in Q[1, "ב"]["solution"] and grp(line) in Q[1, "ב"]["solution"]
assert line.startswith("01100111") and not line.startswith("01100001100") and line[:5] == "01100"
assert nrzi_decode(line) == data
# Q1c
assert "10101010".count("1") == 4 and parity("10101010") == 0 and parity("10101010", "odd") == 1

# Q2
r = run_mips(g.MIPS, {"cnt": 0x40266204, "vec1": 0x40266208}, {0x40266204: 10}, base=0x400000)
assert [word(r["mem"], 0x40266208 + 4 * i) for i in range(10)] == list(range(11, 21))
assert len(r["data"]) == 21
for ways in (4, None):
    c = Cache(1024, 16, ways)
    for x, wr in r["data"]:
        c.access(x, wr)
    assert (c.hits, c.misses) == (18, 3) and all(t["dirty"] for t in c.table())
    t = [(x["block"], x["tag"], x["lru"]) for x in c.table()]
    if ways:
        assert t == [(0, 0x402662, 0), (4, 0x402662, 0), (8, 0x402662, 0)] and c.tagbits == 24 and c.split(0x40266210)[1] == 1
    else:
        assert t == [(0, 0x4026620, 2), (1, 0x4026621, 1), (2, 0x4026622, 0)]
assert f"{100 * 18 / 21:.2f}" == "85.71"
for base in (0x40266200, 0x40266210, 0x40266220):
    row = " ".join("--" if base + i < 0x40266204 else format(r["mem"].get(base + i, 0), "02X") for i in range(16))
    assert row in Q[2, "א"]["solution"], row
pl = pipeline(mips_parse(g.MIPS)[0], g.ONE)
assert pl[2]["E"] == 6 and pl[3]["E"] == 7 and pl[7]["E"] > pl[7]["D"] + 1 and pl[6]["E"] > pl[6]["D"] + 1
assert sum(1 for i, k in enumerate(r["order"][:-1]) if k == 9 and r["order"][i + 1] == 3) == 9


# Q3a
def run(src, ch_):
    return run_basic(src, inpr=ch_, fgi=1, ac=0xABCD, e=1)


for v in (0, 1, 65, 127, 128, 255):
    assert run(g.BASIC, v)["mem"][0x300] == 4 * v
ind = g.BASIC.replace("STA 300", "STA 107 I") + "\n        HEX 300"
x, y = run(g.BASIC, 65), run(ind, 65)
assert x["mem"][0x300] == y["mem"][0x300] == 260 and x["cycles"] == y["cycles"]
# Q3b: the E flip-flop equations against the simulator
for op in ("CLE", "CME", "CIR", "CIL", "ADD"):
    for ac in (0, 1, 0x8000, 0x8001, 0x7FFF, 0xFFFF):
        for e in (0, 1):
            src = "ORG 100\n" + ("ADD 200" if op == "ADD" else op) + "\nHLT"
            got = run_basic(src, {0x200: 0x8001}, ac=ac, e=e)["e"]
            clr = op == "CLE"
            ld = op in ("ADD", "CME", "CIR", "CIL")
            cout = (ac + 0x8001) >> 16
            d = (op == "ADD" and cout) or (op == "CME" and not e) or (op == "CIR" and ac & 1) or (op == "CIL" and ac >> 15)
            assert got == (0 if clr else int(bool(d)) if ld else e), (op, ac, e)
# Q4b
X = 1 / (0.2 + 0.8 / 4)
assert abs(X - 2.5) < 1e-9 and abs(X / amdahl(.2, 10) - 0.7) < 1e-9
print("26A-B ok")
