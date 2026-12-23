# -*- coding: utf-8 -*-
"""Asserts every stored answer and every number in the lessons of courses/serial.  py tools/verify/needhelp/serial/check.py"""
import json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "tools" / "verify"))
from archlib import crc, i2c_write, lsb, nrzi, nrzi_decode, parity, rs232, stuff, usb  # noqa: E402

data = json.loads(subprocess.run(["node", str(ROOT / "tools" / "course_load.js")], capture_output=True,
                                 text=True, encoding="utf-8", check=True).stdout)
L = {e["level"]["id"]: e["level"] for e in data["levels"] if e["courseId"] == "serial"}
assert sorted(L) == [f"C0{i}" for i in range(1, 9)]
Q = {q.get("id") or q["bankId"]: q for lv in L.values() for q in lv["questions"]}
LES = {k: v["lesson"]["html"] for k, v in L.items()}
seen = set()
sp = lambda s: re.sub(r"[\s`]", "", s)


def mc(i, want):
    """the option marked correct equals `want`, and no other option does (spaces ignored)"""
    q = Q[i]
    hit = [o["id"] for o in q["options"] if sp(o["value"]) == sp(want)]
    assert hit == [q["correctId"]], (i, hit, want)
    seen.add(i)


def num(i, v):
    s = Q[i]["step"]
    assert s["type"] == "numeric" and abs(s["answer"] - v) <= s["tol"] + 1e-9, (i, v)
    seen.add(i)


def txt(i, v):
    s = Q[i]["step"]
    assert s["type"] == "text" and all(sp(a).upper().removeprefix("0X").strip("H") == v for a in s["accept"]) and s["normalize"] == "complexity", (i, v)
    seen.add(i)


def order(i, *keys):
    lines = Q[i]["step"]["lines"]
    assert len(lines) == len(keys) and all(k in ln for k, ln in zip(keys, lines)), i
    seen.add(i)


def has(lv, *parts):
    for p in parts:
        assert p in LES[lv], (lv, p)


def frame(bits, par, nstop):
    """received RS232 frame -> (parity error, frame error, byte)"""
    assert len(bits) == 10 + nstop and bits[0] == "0"
    d, p, s = bits[1:9], int(bits[9]), bits[10:]
    return parity(d, par) != p, s != "1" * nstop, int(d[::-1], 2)


# C01
assert rs232(0x41, "even") == "01000001001"
has("C01", "0      10000010  0       1", "<code>01000001</code>", "<code>10000010</code>", "<code>41H</code>")
mc("C01-Q1", "RS232 ו-USB")
txt("C01-Q2", lsb(0x53))
num("C01-Q3", parity(lsb(0x53), "odd"))
f = rs232(0x35, "even")
mc("C01-Q4", f"{f[0]}{f[1:9]}{f[9]}{f[10]}")
txt("C01-Q5", rs232(0x4B, "odd", 2))
assert "0      11010010  1       11" in Q["C01-Q5"]["step"]["explain"]

# C02
assert abs(2 * 11 / 19200 * 1000 - 1.146) < 5e-4
has("C02", "1.146", "19200")
num("C02-Q1", 3 * len(rs232(0, "even")) / 9600 * 1000)
num("C02-Q2", 2 * len(rs232(0, "odd")) / 38400 * 1e6)
assert frame("001010011011", "odd", 2) == (True, False, 0xCA)
mc("C02-Q3", "Parity error בלבד")
assert frame("010110100010", "even", 2)[:2] == (False, True)
mc("C02-Q4", "Frame error בלבד")
assert frame("010011010011", "even", 2) == (False, False, 0x59)
txt("C02-Q5", "59")
assert all(parity(format(x ^ (1 << i) ^ (1 << j), "08b")) == parity(format(x, "08b"))
           for x in range(256) for i in range(8) for j in range(i))
mc("C02-Q6", "ה-parity לא יזהה את השגיאה")

# C03
wire = i2c_write
assert wire(0x50, [3, 0x2F]) == "S 10100000 A 00000011 A 00101111 A P"
has("C03", "S 10100000 A 00000011 A 00101111 A P", "<code>1010000</code>")
mc("C03-Q1", "ה-Slave")
txt("C03-Q2", wire(0x22, [])[2:10])
mc("C03-Q3", wire(0x3A, [7, 0xC5]))
order("C03-Q4", "Start", "W=0", "A", "מספר האוגר", "A", "העליון", "A", "התחתון", "A", "Stop")
num("C03-Q5", 9 * len(re.findall(r"[01]{8}", wire(0x3A, [7, 0, 0]))))
mc("C03-Q6", "Stop")

# C04
assert wire(300, []) == "S 11110010 A 00101100 A P"
assert format(300, "010b") == "0100101100"
has("C04", "S 11110010 A 00101100 A", "<code>01 00101100</code>")
a, b = re.findall(r"[01]{8}", wire(700, []))
txt("C04-Q1", a)
txt("C04-Q2", b)
assert re.findall(r"[01]{8}", wire(853, [])) == ["11110110", "01010101"]
num("C04-Q3", 853)
mc("C04-Q4", wire(130, [])[:-2])
w = wire(0x68, [5])[:-2]
mc("C04-Q5", f"{w} Sr {0x68 << 1 | 1:08b} A data NACK P")
num("C04-Q6", 4 - 1)

# C05
num("C05-Q1", 3 + 3)


def spi(m, s, n):
    for _ in range(n):
        m, s = (m << 1 & 255) | s >> 7, (s << 1 & 255) | m >> 7
    return m, s


assert spi(0xA5, 0x3C, 8) == (0x3C, 0xA5)
mc("C05-Q2", "Master: 3CH, Slave: A5H")
txt("C05-Q3", format(spi(0xA5, 0x3C, 4)[0], "02X"))
mc("C05-Q4", f"mode {int('11', 2)}")
mc("C05-Q5", "SPI")
mc("C05-Q6", "ששום סיבית בבית לא התהפכה בדרך")

# C06
assert lsb(0xFC) == "00111111" and stuff(lsb(0xFC)) == "001111110" and nrzi(stuff(lsb(0xFC))) == "011111110"
has("C06", "stuffed  0 0 1 1 1 1 1 1 0", "line (1) 0 1 1 1 1 1 1 1 0", "data     0 0 1 1 1 1 1 1")
txt("C06-Q1", usb([0x4A]))
num("C06-Q2", len(stuff("1" * 16)) - 16)
txt("C06-Q3", stuff("0111111101"))
assert nrzi_decode("00001001") == lsb(0x4E)
txt("C06-Q4", "4E")
assert lsb(0x4E) in Q["C06-Q4"]["step"]["explain"]
d = lsb(0xF8) + lsb(0x0F)
mc("C06-Q5", usb([0xF8, 0x0F]))
ex = sp(Q["C06-Q5"]["explanation"])
assert d in ex and stuff(d) in ex and nrzi(stuff(d)) in ex
opts = [sp(o["value"]) for o in Q["C06-Q5"]["options"]]
assert nrzi(d) in opts and nrzi(stuff(format(0x0FF8, "016b"))) in opts and nrzi(stuff(lsb(0x0F) + lsb(0xF8))) in opts
order("C06-Q6", "משווים", "מוחקים", "מחלקים", "הופכים")

# C07
PID = dict(OUT=0x1E, IN=0x96, SOF=0x5A, SETUP=0xD2, DATA0=0x3C, DATA1=0xB4, ACK=0x2D, NAK=0xA5, STALL=0xE1)
assert all((v >> 4) + (v & 15) == 15 for v in PID.values())
has("C07", *[f"<code>{k} {v:02X}</code>" for k, v in PID.items()])
wirepid = lambda t: t[::-1] + "".join("1" if c == "0" else "0" for c in t[::-1])
assert wirepid("0011") == "11000011" and wirepid("0010") == "01001011"
has("C07", "<code>1100 0011</code>", "<code>0100 1011</code>")
assert crc("1101", "1011") == "001"
has("C07", "remainder 001")
mc("C07-Q1", "IN מה-Host, אחר כך DATA0 מההתקן, אחר כך ACK מה-Host")
order("C07-Q2", "SYNC", "PID", "ADDR", "ENDP", "CRC5", "EOP")
assert [o for o in (0x2D, 0x96, 0x3C, 0x48) if (o >> 4) + (o & 15) != 15] == [0x48]
mc("C07-Q3", "48H")
txt("C07-Q4", f"{PID['ACK']:02X}")
txt("C07-Q5", crc("110101", "1011"))
mc("C07-Q6", "CRC16 בחבילת Data, ‏CRC5 בחבילת Token")

# every own question was checked; boss ids are real, unheld bank questions
assert seen == {k for k, q in Q.items() if "bankId" not in q}, seen ^ set(Q)
bank = {q["id"]: q for q in json.loads((ROOT / "questions.json").read_text(encoding="utf-8"))["questions"]}
assert [q["bankId"] for q in L["C08"]["questions"]] == ["15B-A-Q1b", "20A-A-Q1b", "26A-A-Q1b", "20B-A-Q1b", "26A-B-Q1b"]
assert all(i in bank for i in (q["bankId"] for q in L["C08"]["questions"]))
# boss bank answers agree with the reference model
pe, fe, _ = frame("000011100101", "odd", 2)
assert pe and fe
s = sp(bank["20A-A-Q1b"]["solution"])
assert rs232(0x92, "even") in s and rs232(0x93, "even") in s
assert sp(i2c_write(202, [2, 0xFF, 0xFF, 0xF8, 0x16], ten=True)).replace("A", "ACK") in sp(bank["26A-A-Q1b"]["solution"])
s = sp(bank["20B-A-Q1b"]["solution"])
assert usb([0x35, 0xFF]) in s and all(format(x, "08b") in s for x in (0xF0, 0x88, 0xFF, 0x35))
assert usb([0xD4, 0xD5, 0xD6, 0xD7]) in sp(bank["26A-B-Q1b"]["solution"])

# dry build of this course only (steps, math), written to a scratch folder
import tempfile  # noqa: E402
sys.path.insert(0, str(ROOT / "tools"))
import build_courses as bc  # noqa: E402
bc.load_levels = lambda: {"levels": [e for e in data["levels"] if e["courseId"] == "serial"], "errors": []}
with tempfile.TemporaryDirectory() as tmp:
    out = bc.OUT
    real_check = bc.validate.check_step
    bc.validate.check_step = lambda w, s, add, _o: real_check(w, s, add, out)
    bc.OUT = pathlib.Path(tmp)
    bc.main()
print(f"serial: OK, {len(seen)} own answers + {len(L['C08']['questions'])} boss ids")
