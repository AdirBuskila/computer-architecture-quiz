"""Checks for SAMP-7: every computed value stated in solutions and steps."""
import sys, json, pathlib
TOOLS = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOOLS / "verify"))
from archlib import *

RAW = json.loads((TOOLS / "raw" / "SAMP-7.json").read_text(encoding="utf-8"))
Qs = {(q["num"], q.get("part", "")): q for q in RAW["questions"]}
def nums(n, p=""): return [s["answer"] for s in Qs[n, p]["steps"] if s["type"] == "numeric"]
def texts(n, p=""): return [s["accept"][0] for s in Qs[n, p]["steps"] if s["type"] == "text"]
def sol(n, p=""): return Qs[n, p]["solution"]
assert [k for k, q in Qs.items() if q.get("hold")] == [(7, "")]   # no program printed
assert nums(19) == [0]
def has(n, p, *xs):
    for x in xs: assert str(x) in sol(n, p), (n, x.encode("unicode_escape") if isinstance(x, str) else x)

assert le_bytes(0x12345678, 4) == ["78", "56", "34", "12"] and texts(1) == ["12"]
M = {0x100000 + k: k * 0x11 for k in range(1, 16)}
def rd(a, n): return sum(M[a + i] << 8 * i for i in range(n))
assert rd(0x10000C, 2) == 0xDDCC == 56780 and nums(2, "א") == [56780]
assert signed(rd(0x100008, 2), 16) == -26232 and nums(2, "ב") == [-26232]
assert format(rd(0x100004, 4), "08X") == "77665544" == texts(2, "ג")[0]
p = float_parts("77665544")
assert (p["sign"], p["biased"], p["exp"], p["frac"]) == (0, 238, 111, "11001100101010101000100")
assert nums(2, "ג") == [238, 111] and abs(float_of("77665544") / 4.67e33 - 1) < 0.01
assert 8 * 8192 == 65536 and 8192 == 2**13 and nums(3, "א") == [13, 64]
assert [a % 8 for a in range(0x556, 0x55A)] == [6, 7, 0, 1] and nums(3, "ב") == [6]
c5 = Cache(4096, 16, 8); assert nums(5) == [c5.sets, c5.tagbits] == [32, 23]

c = Cache(32, 8, None); snap = []
for a in [0x6400, 0x6404, 0x640C, 0x6408, 0x44F4, 0x44F0, 0x6402, 0x6404, 0x6418, 0x641C, 0x640C, 0x44F2]:
    h = c.access(a)
    cells = ["%04X:%d" % (x["base"], x["lru"]) if x else "-" for x in c.lines[0]]
    row = "%04X  %-4s  %s" % (a, "hit" if h else "miss", "".join(x.ljust(9) for x in cells).rstrip())
    has(6, "א", row); snap.append({x["base"]: x["lru"] for x in c.lines[0] if x})
assert c.tagbits == 29 and (c.misses, c.hits) == (4, 8) and nums(6, "ב") == [4, 66.7]
assert nums(6, "א") == [len(c.table()), snap[-1][0x6400], snap[8][0x6408]]
assert max(snap[-1], key=snap[-1].get) == 0x6400

def arith(s, cin, a, b):
    y = [b, 0, 15, ~b & 15][2 * s + cin]
    return (a + y + cin) & 15
for a in range(16):
    for b in range(16):
        assert [arith(0, 0, a, b), arith(0, 1, a, b), arith(1, 0, a, b), arith(1, 1, a, b)] == [(a + b) & 15, (a + 1) & 15, (a - 1) & 15, (a - b) & 15]
assert nums(8) == [arith(1, 1, 3, 5)]
def unary(s1, s2, a): return ((a ^ (15 if s1 else 0)) + s2) & 15
for a in range(16):
    assert [unary(0, 0, a), unary(0, 1, a), unary(1, 0, a), unary(1, 1, a)] == [a, (a + 1) & 15, ~a & 15, -a & 15]
assert nums(9) == [unary(1, 1, 6)] and nums(10) == [5]
b = booth(3, -4, 4)
assert b["product"] == -12 and b["ops"] == 1 == nums(11)[0]

# Q12: D1T4..D1T6 as register transfers (all right-hand sides read before the edge)
for ac in (0, 1, 0x7FFF, 0x8000, 0xFFFF):
    for m in (0, 5, 0x8000, 0xFFFF):
        AC, mem = ac, m
        DR = mem
        s = AC + DR; AC, E, DR = s & 0xFFFF, s >> 16, AC
        mem, AC = AC, DR
        assert (mem, AC, E) == ((ac + m) & 0xFFFF, ac, (ac + m) >> 16)

# Q13
mm = {0x22F: 0xC44D, 0x32F: 0x444D, 0x44D: 0xF22F, 0x66D: 0xF22F}
r = run_basic((mm, 0x22F), limit=3)
assert r["pc"] == 0x22F and r["cycles"] == 15 and nums(13, "א") == [5] and texts(13, "א") == ["22F"]

# Q14
mm = {0x100: 0x2305, 0x101: 0x1306, 0x102: 0x7004, 0x103: 0x7200, 0x104: 0x3307, 0x105: 0x7001, 0x305: 0x55, 0x306: 0xFFBB, 0x307: 0x1000}
r = run_basic((mm, 0x100))
assert [t[2] for t in r["trace"]] == [0x55, 0x10, 0x10, 0xFFEF, 0xFFEF, 0xFFEF] and r["trace"][1][3] == 1
assert r["cycles"] == 29 and r["pc"] == 0x106 and r["mem"][0x307] == 0xFFEF
assert {k for k in mm if r["mem"][k] != mm[k]} == {0x307}
assert texts(14, "א") == ["0010", "FFEF"] and nums(14, "א") == [29] and nums(14, "ב") == [307] and texts(14, "ב") == ["FFEF"]

# Q15 / Q16: microprogram simulator (Mano encoding)
F1 = {"NOP": 0, "ADD": 1, "CLRAC": 2, "INCAC": 3, "DRTAC": 4, "DRTAR": 5, "PCTAR": 6, "WRITE": 7}
F2 = {"NOP": 0, "SUB": 1, "OR": 2, "AND": 3, "READ": 4, "ACTDR": 5, "INCDR": 6, "PCTDR": 7}
F3 = {"INCPC": 5, "ARTPC": 6}
FIXED = {"INDRCT": 67, "FETCH": 64}
def asm(src):
    rows, lab, lc = [], dict(FIXED), 0
    for ln in src.splitlines():
        t = ln.replace(",", " ").split()
        if not t: continue
        if t[0] == "ORG": lc = int(t[1]); continue
        if t[0].endswith(":"): lab[t[0][:-1]] = lc; t = t[1:]
        rows.append((lc, t)); lc += 1
    return rows, lab
def run_micro(src, start, ac, m):
    rows, lab = asm(src)
    cm = dict(rows)
    car, sbr, dr, mem, skip, used = start, 0, 0, m, 0, set()
    for _ in range(60):
        if car == 64: return ac, mem, skip
        if car == 67: car = sbr; continue          # EA already resolved
        *ops, cd, br, ad = cm[car]
        cond = {"U": True, "I": False, "S": bool(ac & 0x8000), "Z": ac == 0}[cd]
        new_ac, new_dr = ac, dr
        for op in ops:
            if op == "READ": new_dr = mem
            elif op == "DRTAC": new_ac = dr
            elif op == "ADD": new_ac = (ac + dr) & 0xFFFF
            elif op == "SUB": new_ac = (ac - dr) & 0xFFFF
            elif op == "CLRAC": new_ac = 0
            elif op == "INCAC": new_ac = (ac + 1) & 0xFFFF
            elif op == "INCPC": skip += 1
            else: assert op == "NOP", op
        ac, dr = new_ac, new_dr
        nxt = car + 1
        if cond:
            target = nxt if ad == "NEXT" else lab[ad]
            if br == "CALL": sbr = car + 1
            nxt = target
        car = nxt
    raise AssertionError("no FETCH")
vals = [0, 1, 2, 5, 0x7000, 0x7FFF, 0x8000, 0xFFFF, 0xFFFE, 0x9000]
p15 = sol(15).split("```\n")[1].split("\n```")[0]
rows15, lab15 = asm(p15)
assert [a for a, _ in rows15] == [56, 57, 58, 70, 71, 72, 73] and nums(15) == [56]
for m in vals:
    for ac in vals:
        assert run_micro(p15, 56, ac, m)[:2] == (int(signed(m, 16) < 1), m)
# the binary table matches the symbolic program
table = sol(15).split("```\n")[3].split("\n```")[0].splitlines()[1:]
CD = {"U": 0, "I": 1, "S": 2, "Z": 3}; BR = {"JMP": 0, "CALL": 1}
for (addr, (op, cd, br, ad)), line in zip(rows15, table):
    target = addr + 1 if ad == "NEXT" else lab15[ad]
    want = [str(addr), format(addr, "07b"), format(F1.get(op, 0), "03b"), format(F2.get(op, 0), "03b"), "000",
            format(CD[cd], "02b"), format(BR[br], "02b"), format(target, "07b")]
    assert line.split() == want, (line, want)
assert texts(15) == [format(F1["DRTAC"], "03b")]
p16 = sol(16, "ב").split("```\n")[1].split("\n```")[0]
assert len(asm(p16)[0]) == 12 and len({a for a, _ in asm(p16)[0]}) == 12 and nums(16, "ב") == [48]
for m in vals:
    for ac in vals:
        d = signed(ac, 16) - signed(m, 16)
        if not -32768 <= d <= 32767: continue
        assert run_micro(p16, 48, ac, m) == (ac, m, int(signed(m, 16) < signed(ac, 16)))
        assert run_micro(p16, 52, ac, m) == (ac, m, int(signed(m, 16) > signed(ac, 16)))

# Q17
prog = sol and Qs[17, ""]["question"].split("```asm\n")[1].split("\n```")[0]
prog = "\n".join(l for l in prog.splitlines() if l.strip() not in ("....", "_done", "_start:") and ".word" not in l and ".space" not in l)
r = run_mips(prog, sym={"val1": 0x100, "vec2": 0x200}, mem={0x100: 10})
assert [word(r["mem"], 0x200 + 4 * i) for i in range(10)] == list(range(10, 0, -1))
assert r["regs"]["t1"] == 0x200 + 40 and r["regs"]["t4"] == 0 and nums(17) == [10, 8, 40]

# Q20 / Q21
assert rs232(0x43, "odd") == "01100001001" == texts(20, "א")[1] and lsb(0x43) == texts(20, "א")[0]
assert parity(format(0x43, "08b"), "odd") == 0 and nums(20, "א") == [0] and nums(20, "ב") == [7, 0]
rx = "110110011011"
assert hamming_syndrome(rx) == 4 == nums(21, "א")[0]
fix = rx[:3] + str(1 - int(rx[3])) + rx[4:]
data = "".join(fix[i - 1] for i in (3, 5, 6, 7, 9, 10, 11, 12))
assert fix == "110010011011" and hamming_encode(data) == fix and int(data[::-1], 2) == 0xD2 and texts(21, "א") == ["D2"]
assert stuff(lsb(0xD2)) == lsb(0xD2) == "01001011" and usb([0xD2]) == "00100111"
assert texts(21, "ב") == [lsb(0xD2), usb([0xD2])] and nums(21, "ב") == [0]
q = 1; line = ""
for bit in lsb(0xD2): q = 1 - (q ^ int(bit)); line += str(q)
assert line == usb([0xD2]) and nums(21, "ג") == [1 - (1 ^ 0), 1 - (0 ^ 1)]
assert i2c_write(0x51, [0xD2]) == "S 10100010 A 11010010 A P"
has(21, "ד", i2c_write(0x51, [0xD2]))

assert abs(amdahl(0.2, 8) - 10 / 3) < 1e-9 and abs(gustafson(0.2, 8) - 6.6) < 1e-9 and nums(23) == [3.33, 5, 6.6]
a = [(7 * i) % 11 - 5 for i in range(100)]; bb = [1 + (i % 3) / 10 for i in range(100)]
s = [sum(a[:i + 1]) for i in range(100)]; pr = []; t = 1.0
for x in bb: t *= x; pr.append(t)
ts, tp, d1 = 0, 1.0, []
for i in range(100): ts += a[i]; tp *= bb[i]; d1.append(tp - ts)
assert d1 == [pr[i] - s[i] for i in range(100)]
print("OK SAMP-7")
