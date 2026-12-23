"""Independent re-solution of SAMP-7 (no archlib)."""
import json, pathlib, struct
RAW = json.loads((pathlib.Path(__file__).resolve().parents[2] / "raw" / "SAMP-7.json").read_text(encoding="utf-8"))
Q = {(q["num"], q.get("part", "")): q for q in RAW["questions"]}
S = lambda n, p="": Q[n, p]["solution"]
V = lambda n, p="": [s.get("answer", s.get("accept", [None])[0]) for s in Q[n, p]["steps"] if s["type"] in ("numeric", "text")]
A, B, C, D = "אבגד"

# Q2: bytes 1000 0k -> kk
b = bytes(k * 17 for k in range(16))
assert V(2, A) == ["DDCC", struct.unpack_from("<H", b, 12)[0]] and V(2, B) == ["9988", struct.unpack_from("<h", b, 8)[0]]
f = struct.unpack_from("<f", b, 4)[0]
assert f == (1 + (0x77665544 & 0x7FFFFF) / 2**23) * 2.0**111
assert "%.2e" % f == "4.67e+33" and V(2, C) == ["77665544", (0x77665544 >> 23) & 255, 111]
# Q5, Q6
assert V(5) == [4096 // 16 // 8, 32 - 4 - 5]
order, slot, rows, hits = [], {}, [], 0
for a in "6400 6404 640C 6408 44F4 44F0 6402 6404 6418 641C 640C 44F2".split():
    k = int(a, 16) // 8 * 8; h = k in slot; hits += h
    slot.setdefault(k, len(slot)); order = [k] + [x for x in order if x != k]
    cells = sorted(slot, key=slot.get)
    rows.append([a, "hit" if h else "miss"] + ["%04X:%d" % (x, order.index(x)) for x in cells] + ["-"] * (4 - len(cells)))
got = [l.split() for l in S(6, A).split("```")[1].strip().splitlines()[1:]]
assert got == rows and hits == 8 and V(6, B) == [4, 66.7]
# Q8, Q9 from gates: ripple of full adders
def ripple(x, y, c):
    f = 0
    for i in range(4):
        p, q = x >> i & 1, y >> i & 1; f |= (p ^ q ^ c) << i; c = p & q | c & (p ^ q)
    return f
for a in range(16):
    for s in (0, 1): 
        for t in (0, 1): assert ripple(a ^ 15 * s, 0, t) == [a, a + 1, ~a, -a][2 * s + t] & 15
    for m in range(16):
        assert [ripple(a, y, c) for y, c in ((m, 0), (0, 1), (15, 0), (m ^ 15, 1))] == [(a + m) & 15, (a + 1) & 15, (a - 1) & 15, (a - m) & 15]
# Q13: C44D = 1 100 | 44D, M[44D] = F22F
w = 0xC44D; assert (w >> 15, w >> 12 & 7, w & 0xFFF, 0xF22F & 0xFFF) == (1, 4, 0x44D, 0x22F)
# Q14
s = 0x55 + 0xFFBB; assert (s >> 16, s & 0xFFFF, (s & 0xFFFF) ^ 0xFFFF) == (1, 0x10, 0xFFEF) and 6 + 6 + 4 + 4 + 5 + 4 == 29
# Q15: execute the BINARY table (Mano fields), all 16-bit data words
cm = {}
for l in S(15).split("```")[3].strip().splitlines()[1:]:
    ad, bn, *fld = l.split(); assert int(bn, 2) == int(ad); cm[int(ad)] = [int(x, 2) for x in fld]
assert all(a <= 59 or a >= 69 for a in cm)
for m in range(65536):
    ac, dr, car, sbr = 0x1234, 0, 56, 0
    for ind in (m & 1,):
        while car != 64:
            if car == 67: car = sbr; continue
            f1, f2, f3, cd, br, ad = cm[car]
            cond = [1, ind, ac >> 15, ac == 0][cd]; o = ac
            ac = {0: o, 2: 0, 3: o + 1 & 65535, 4: dr}[f1]; dr = {0: dr, 4: m}[f2]
            if cond and br: sbr = car + 1
            car = ad if cond else car + 1
    assert ac == int((m - 65536 if m >> 15 else m) < 1), m
# Q20, Q21
fr = [0] + [0x43 >> i & 1 for i in range(8)]; fr += [1 - sum(fr) % 2, 1]
assert V(20, A) == ["11000010", 0, "".join(map(str, fr))]
r = "110110011011"; syn = [sum(int(r[i - 1]) for i in range(1, 13) if i & p) % 2 * p for p in (1, 2, 4, 8)]
assert sum(syn) == 4
d = [int(r[i - 1]) for i in (3, 5, 6, 7, 9, 10, 11, 12)]
assert sum(x << i for i, x in enumerate(d)) == 0xD2 and int("".join(map(str, d)), 2) == 0x4B and V(21, A) == [4, "D2"]
lv, out = 1, ""
for x in d: lv = lv if x else 1 - lv; out += str(lv)
assert V(21, B) == ["01001011", 0, out]
assert V(21, D) == [format(0x51 << 1, "08b"), format(0xD2, "08b")]
assert V(23) == [round(1 / .3, 2), 5, 6.6]
assert Q[7, ""]["hold"] and "solution" not in Q[7, ""]
for q in RAW["questions"]:
    if not q.get("hold"): assert sum(x["points"] for x in q["rubric"]) == 10
    for st in q.get("steps", []):
        if st["type"] == "choice": assert len({o["value"] for o in st["options"]}) == len(st["options"])
print("refute OK")
