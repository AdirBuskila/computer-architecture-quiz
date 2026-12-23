"""Asserts every stored answer and every lesson number of the guided course `numbers`."""
import json, os, re, subprocess, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "tools", "verify"))
from archlib import (twos, signed, float_hex, float_of, float_parts, le_bytes, le_word,
                     hamming_encode, hamming_syndrome, parity)

data = json.loads(subprocess.check_output(["node", os.path.join(ROOT, "tools", "course_load.js")]).decode("utf-8"))
L = {x["level"]["id"]: x["level"] for x in data["levels"] if x["courseId"] == "numbers"}
assert not [e for e in data["errors"] if "numbers" in e]
assert sorted(L) == ["C0%d" % i for i in range(1, 9)]
Q = {q["id"]: q for l in L.values() for q in l["questions"] if "id" in q}
seen = set()

def plain(s): return s.replace("`", "")
def mcq(qid, truth):
    """truth(option text) -> bool; exactly one option is true and it is the stored one."""
    q = Q[qid]; seen.add(qid)
    good = [o["id"] for o in q["options"] if truth(plain(o["value"]))]
    assert good == [q["correctId"]], (qid, good)
def num(qid, v):
    s = Q[qid]["step"]; seen.add(qid)
    assert s["type"] == "numeric" and s["answer"] == v, (qid, v)
def text(qid, v):
    s = Q[qid]["step"]; seen.add(qid)
    assert s["type"] == "text"
    for a in s["accept"]:
        a = a.lower()
        a = a[2:] if a.startswith("0x") else a.rstrip("h")
        assert a.lstrip("0") == v.lower().lstrip("0"), (qid, a, v)
def lesson(lv, *items):
    h = L[lv]["lesson"]["html"]
    for it in items: assert it in h, (lv, it)
def hx(v, n=4): return format(v, "0%dX" % n)
def word(s): return le_word(s.split())
def bits(b): return format(b, "08b")
def enc(byte, n=8): return hamming_encode(format(byte, "0%db" % n)[::-1])
def dec(w):
    s = hamming_syndrome(w); w = list(w)
    if s: w[s - 1] = "10"[int(w[s - 1])]
    d = "".join(c for i, c in enumerate(w, 1) if i & (i - 1))
    return s, int(d[::-1], 2)

# C01
table = L["C01"]["lesson"]["html"]
for i in range(16): assert "%s=%X" % (format(i, "04b"), i) in table
assert hx(2021, 3) == "7E5" and 7 * 256 + 14 * 16 + 5 == 2021
assert (2021 // 16, 2021 % 16, 126 // 16, 126 % 16) == (126, 5, 7, 14)
lesson("C01", "7E5h", "0000 0111 1110 0101", "2021 / 16 = 126  rest 5")
assert " ".join(re.findall("....", format(2021, "016b"))) == "0000 0111 1110 0101"
mcq("C01-Q1", lambda o: o == hx(0b10110110, 2) + "h")
num("C01-Q2", 0x2C); text("C01-Q3", hx(2026, 3))
mcq("C01-Q4", lambda o: int(o.replace(" ", ""), 2) == 45)
num("C01-Q5", 0x3A7)

# C02
assert hx(twos(-202, 16)) == "FF36" and hx(twos(-202), 8) == "FFFFFF36" and hx(0xFFFF - 202) == "FF35"
assert signed(0xFF36, 16) == -202 and hx(0xFFFF - 0xFF36) == "00C9"
lesson("C02", "00CA", "FF35", "FF36", "FFFFFF36", "00C9", "-202")
mcq("C02-Q1", lambda o: int(o, 16) == twos(-5, 16))
text("C02-Q2", hx(twos(-100, 16))); text("C02-Q3", hx(twos(-300), 8))
num("C02-Q4", signed(0xFFF0, 16)); num("C02-Q5", signed(0xFFFFFF85))
mcq("C02-Q6", lambda o: signed(int(o, 16), 16) < 0)

# C03
def be(u, n): return le_bytes(u, n)[::-1]
assert " ".join(le_bytes(0xFF36, 2) + le_bytes(0x0A1B2C3D, 4)) == "36 FF 3D 2C 1B 0A"
assert " ".join(be(0xFF36, 2) + be(0x0A1B2C3D, 4)) == "FF 36 0A 1B 2C 3D"
lesson("C03", "36   FF   3D   2C   1B   0A", "FF   36   0A   1B   2C   3D", "36 FF", "FF36")
assert signed(word("36 FF"), 16) == -202
mcq("C03-Q1", lambda o: o.split() == le_bytes(0x12345678, 4))
assert [plain(x) for x in Q["C03-Q2"]["step"]["lines"]] == le_bytes(0xC4FD4000, 4); seen.add("C03-Q2")
mcq("C03-Q3", lambda o: o.split() == le_bytes(twos(-203, 16), 2))
num("C03-Q4", signed(word("0A 00"), 16)); assert 0x0A00 == 2560
num("C03-Q5", signed(word("F6 FF"), 16))
text("C03-Q6", hx(int("0020", 16))); assert word("00 20") == 0x2000

# C04
def fh(x): return float_hex(x)
assert fh(178.125) == "43322000" and fh(-202.0) == "C34A0000" and 134 == 7 + 127
p = float_parts(fh(178.125))
lesson("C04", "43322000h", "C34A0000h", "%d 10000110 %s" % (p["sign"], p["frac"]), p["frac"])
assert p["biased"] == 134
assert float_parts(fh(0.125))["biased"] == 124
num("C04-Q1", float_parts(fh(2026.0))["biased"])
mcq("C04-Q2", lambda o: o.rstrip("h") == fh(-5.75))
assert float_parts("C0DC0000")["frac"].startswith("10111") and float_parts("81380000")["biased"] == 2
text("C04-Q3", fh(10.5)); text("C04-Q4", fh(-2021.0))
mcq("C04-Q5", lambda o: o.rstrip("h") == fh(0.375))
assert float_of("3FC00000") == 1.5 and float_of("40C00000") == 6 and float_of("BEC00000") == -0.375

# C05
w = hx(word("45 20 4C 49"), 8); p = float_parts(w)
assert w == "494C2045" and (p["biased"], p["exp"]) == (146, 19) and float_of(w) == 836100.3125
lesson("C05", "45 20 4C 49", "494C2045h", "0 10010010 " + p["frac"], "836100.3125", "1.%s" % p["frac"])
num("C05-Q1", float_of("41C80000"))
num("C05-Q2", float_of(hx(word("00 00 C0 BF"), 8)))
e = float_parts(hx(word("81 82 83 84"), 8))["exp"]
mcq("C05-Q3", lambda o: int(o) == e)
assert {plain(o["value"]) for o in Q["C05-Q3"]["options"]} == {str(e), "9", str(9 + 127), str(0x84 - 127)}
num("C05-Q4", float_of(hx(word("00 00 48 42"), 8)))
u = word("00 00 80 3F")
mcq("C05-Q5", lambda o: [float(x) for x in re.findall(r": ([\d.]+)", o)] == [signed(u), float_of(hx(u, 8))])

# C06
assert parity(bits(0x41)) == 0 and parity(bits(0x41), "odd") == 1
assert enc(0xC9) == "111000100011"
lesson("C06", "111000100011", "11001001", "D0..D7 = 1,0,0,1,0,0,1,1",
       "bit    " + "  ".join(enc(0xC9)))
mcq("C06-Q1", lambda o: o == str(parity(bits(0x37))))
r = next(r for r in range(1, 9) if 2 ** r >= 16 + r + 1)
num("C06-Q2", r)
for k in (1, 2, 4):
    lesson("C06", "P%d: %s" % (k, ",".join(str(i) for i in range(1, 16) if i & k and i <= {1: 11, 2: 11, 4: 15}[k])))
mcq("C06-Q3", lambda o: [int(x) for x in o.split(",")] == [i for i in range(1, 13) if i & 4])
text("C06-Q4", enc(0b1011, 4))
mcq("C06-Q5", lambda o: o == enc(0x53))
assert hamming_encode(format(0x53, "08b")) == "100110100011"

# C07
rec = "111100100011"
assert dec(rec) == (4, 0xC9)
lesson("C07", rec, "recv   " + "  ".join(rec), "C9h", "11001001")
assert [sum(int(rec[i - 1]) for i in range(1, 13) if i & k) for k in (1, 2, 4, 8)] == [4, 4, 3, 2]
s, d = dec("011010001010")
assert s == 6 and d == 0x57
num("C07-Q1", s); text("C07-Q4", hx(d, 2))
good = enc(d); assert good == "011011001010"
mcq("C07-Q2", lambda o: "לא התגלתה" in o)
assert hamming_syndrome(good) == 0
assert len(Q["C07-Q3"]["step"]["lines"]) == 5; seen.add("C07-Q3")
mcq("C07-Q5", lambda o: "P8" in o and "הבקרה" in o)

# C08 boss: real bank questions, with their values recomputed
bank = {q["id"]: q for q in json.load(open(os.path.join(ROOT, "questions.json"), encoding="utf-8"))["questions"]}
boss = [q["bankId"] for q in L["C08"]["questions"]]
assert L["C08"]["boss"] and 4 <= len(boss) <= 5 and all(b in bank for b in boss)
assert hx(twos(-2026), 8) == "FFFFF816" and fh(-2026.0) == "C4FD4000"
assert signed(word("D0 D1 D2 D3")) == -741158448
assert float_parts(hx(word("D4 D5 D6 D7"), 8))["exp"] == 48
assert word("0A 00") == 10 and hx(word("0D 0A 00 20"), 8) == "20000A0D"
assert dec("010111110101") == (12, 0x2E) and dec("000011100101") == (2, 0xAE)

assert seen == set(Q), set(Q) - seen
# C06 lesson: C9h written MSB-first (D7 in position 3), even parity, derived here from scratch
_w = [0] * 13
for _pos, _b in zip((3, 5, 6, 7, 9, 10, 11, 12), "11001001"): _w[_pos] = int(_b)
for _k in (1, 2, 4, 8): _w[_k] = sum(_w[i] for i in range(1, 13) if i & _k and i != _k) % 2
assert "".join(map(str, _w[1:])) == "111010001001"
print("numbers: OK, %d own questions, boss %s" % (len(seen), " ".join(boss)))
