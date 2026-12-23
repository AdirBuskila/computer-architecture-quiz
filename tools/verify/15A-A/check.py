"""Asserts every computed value of 15A-A (solutions and steps)."""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "verify"))
import archlib as L
E = json.loads((ROOT / "raw" / "15A-A.json").read_text(encoding="utf-8"))
Q = {(q["num"], q.get("part", "")): q for q in E["questions"]}
def blocks(k): return re.findall(r"```\n(.*?)\n```", Q[k]["solution"], re.S)
def nums(k): return [s["answer"] for s in Q[k]["steps"] if s["type"] == "numeric"]

def micro(text, ac, m, ea, indirect=0):
    prog, lab, at = {}, {"FETCH": 64, "INDRCT": 67}, 0
    for ln in text.split("\n"):
        ln = ln.split("/")[0].strip()
        if not ln: continue
        if ln.startswith("ORG"): at = int(ln.split()[1]); continue
        g = re.match(r"(\w+):\s*(.*)", ln)
        if g: lab[g[1]] = at; ln = g[2]
        t = ln.replace(", ", ",").split(); assert at not in prog; prog[at] = t; at += 1
    M = {ea: m & 0xFFFF}; ptr = 0x700
    AR = ea
    if indirect: M[ptr] = ea; AR = ptr
    DR = indirect << 15 | 12 << 11 | AR; AC = ac & 0xFFFF; pc = 48; ret = None
    for _ in range(100000):
        if pc == 64: return L.signed(M[ea], 16)
        if pc == 67: DR = M[AR]; AR = DR & 0x7FF; pc = ret; continue
        ops, cd, br = prog[pc][:3]
        cond = {"U": True, "I": DR >> 15, "S": AC >> 15, "Z": AC == 0}[cd]
        a, d = AC, DR
        for op in ops.split(","):
            if op == "READ": DR = M[AR]
            elif op == "WRITE": M[AR] = d
            elif op == "SUB": AC = (a - d) & 0xFFFF
            elif op == "ADD": AC = (a + d) & 0xFFFF
            elif op == "COM": AC = a ^ 0xFFFF
            elif op == "INCAC": AC = (a + 1) & 0xFFFF
            elif op == "ACTDR": DR = a
            elif op == "DRTAC": AC = d
            elif op == "SHL": AC = (a << 1) & 0xFFFF
            elif op == "SHR": AC = a >> 1
            else: assert op == "NOP", op
        if br == "NEXT": pc += 1; continue
        assert br in ("JMP", "CALL"), br
        tgt = prog[pc][3]
        nx = pc + 1 if tgt == "NEXT" else lab[tgt]
        if br == "CALL" and cond: ret = pc + 1
        pc = nx if cond else pc + 1
    raise RuntimeError("loop")
def alu_check(table, nsel, expect):
    seen = set()
    for row in table.split("\n")[1:]:
        c = re.split(r"\s{2,}", row.strip())
        sel = int("".join(c[:nsel]), 2); xs, ys, cin = c[nsel], c[nsel + 1], int(c[nsel + 2]); seen.add(sel)
        assert cin == sel & 1                                     # Cin = S0
        for a in range(16):
            for b in range(16):
                carry, res = cin, 0
                for i in range(4):
                    A = lambda k: a >> k & 1
                    x = {"A(i)": A(i), "B(i)": b >> i & 1, "A(i+1)": A(min(i + 1, 3)), "A(i-1 mod 4)": A((i - 1) % 4)}[xs]
                    y = {"0": 0, "1": 1, "B(i)": b >> i & 1, "not B(i)": 1 - (b >> i & 1)}[ys]
                    res |= (x ^ y ^ carry) << i; carry = (x & y) | (carry & (x ^ y))
                assert res == expect(sel, a, b), (sel, a, b, res)
    assert seen == set(range(1 << nsel))

# Q1
assert chr(0x4F) + chr(0x4B) == "OK"
data = format(0x55, "08b") + format(0x51, "08b")
cw = L.hamming_encode(data)
assert cw == "010110110101010010001" and cw in Q[(1, "א")]["solution"] and len(cw) == 21 == nums((1, "א"))[1] and L.hamming_syndrome(cw) == 0
assert [int(cw[p - 1]) for p in (1, 2, 4, 8, 16)] == [0, 1, 1, 1, 0] and nums((1, "א"))[0] == 5
assert L.hamming_encode(format(0x55, "08b") + format(0x76, "08b")) == "110010100101011110110"      # official answer used 76H
assert L.hamming_encode(L.lsb(0x55) + L.lsb(0x51)) != cw
fr = L.rs232(0x55, "even") + " " + L.rs232(0x51, "even")
assert fr == "01010101001 01000101011" and fr in Q[(1, "ב")]["solution"]
assert nums((1, "ב")) == [11, 1.146] and round(22 / 19200 * 1000, 3) == 1.146 and L.parity(L.lsb(0x51)) == 1
usb = L.lsb(0x55) + L.lsb(0x51); uline = L.nrzi(usb)                       # USB order, given in the note
assert uline == "1001100110100110" and L.stuff(usb) == usb and "%s %s" % (uline[:8], uline[8:]) in Q[(1, "ג")]["solution"]
assert L.hamming_encode(usb) in Q[(1, "א")]["solution"]
bits = data; line = L.nrzi(bits)                                           # printed order, as in the official solution
assert line == "0011001100110100" and L.stuff(bits) == bits
assert "%s %s" % (line[:8], line[8:]) in Q[(1, "ג")]["solution"]
assert nums((1, "ג")) == [0]
q, out = 1, ""
for c in bits:
    q = 1 - (int(c) ^ q); out += str(q)
assert out == line

# Q2
def ops2(s, a, b): return [a + b, a + 1, (a >> 1) | (a & 8), b][s] & 15
alu_check(blocks((2, "א"))[0], 2, ops2)

# Q3
rows = blocks((3, ""))
t = Q[(3, "")]["question"].split("```")[1].strip().split("\n")
mem = {int(a, 16): int(v, 16) for a, v in zip(t[0].split()[1:], t[1].split()[1:])}
r = L.run_basic((mem, 0x22F), ac=0x4000, stop=0x235)
assert [x[0] for x in r["trace"]] == [0x22F, 0x230, 0x232, 0x233, 0x234]
assert (r["ac"], r["outr"], r["pc"], r["cycles"]) == (0x5000, 0, 0x235, 22)
ir = r["trace"][-1][1]; assert ir == 0xF400 and ir & 0xFFF == 0x400 and mem[mem[0x22A] & 0xFFF] == 0x7000
assert [x[2] for x in r["trace"]] == [0xB000, 0xB000, 0x4FFF, 0x5000, 0x5000] and nums((3, "")) == [22]

# Q4
p = blocks((4, ""))[0]
for ac in list(range(-6, 60)) + [32767, -32768]:
    for m in (1, 2, 3, 5, 7, 100):
        if ac > 2000 and m < 100: continue
        assert micro(p, ac, m, 0x100, ac & 1) == (ac % m if ac > 0 else ac), (ac, m)
official = ("ORG 48\nNOP I CALL INDRCT\nNOP S JMP COPY\nNOP Z JMP COPY\nREAD U JMP CALCUL\nORG 90\nCOPY: ACTDR U JMP NEXT\nWRITE U JMP FETCH\n"
            "CALCUL: SUB Z JMP COPY\nNOP S JMP CPLCOPY\nNOP U JMP CALCUL\nCPLCOPY: ADD U JMP COPY")
assert micro(official, 14, 3, 0x100) == 2 and micro(official, 15, 3, 0x100) == -3     # official fails when divisible
n, x = 0, 14
while x >= 0:
    x -= 3; n += 1
assert n == 5 == nums((4, ""))[0]

# Q5
c = L.Cache(256, 32, 2); base = 0x20152020
for i in range(100): c.access(base + 4 * i)
assert (c.tagbits, c.sets, c.misses, c.hits) == (25, 4, 13, 87)
want = [(t_["set"], t_["block"], (t_["base"] - base) // 4 + 1, min((t_["base"] - base) // 4 + 8, 100), t_["lru"]) for t_ in c.table()]
rows = [l.split() for l in blocks((5, "א"))[0].split("\n")[1:]]
got = [(int(s), int(b), *map(int, re.findall(r"\d+", d)), int(u)) for s, b, d, u in rows]
assert got == want, want
assert nums((5, "א")) == [25, 87]
import random
a = [0] + [random.randint(-9, 9) for _ in range(100)]; b = [0] + [random.uniform(.9, 1.1) for _ in range(100)]
def orig():
    ts, tp, out = 0, 1.0, []
    for i in range(1, 101):
        ts += a[i]; tp *= b[i]; out.append(tp - ts)
    return out
def par():
    ts, tp, s, p_ = 0, 1.0, [], []
    for i in range(1, 101): ts += a[i]; s.append(ts)
    for i in range(1, 101): tp *= b[i]; p_.append(tp)
    return [y - z for y, z in zip(p_, s)]
assert orig() == par()

assert sum(q["points"] for q in Q.values()) == 100
for q in Q.values(): assert sum(r["points"] for r in q["rubric"]) == q["points"]
print("15A-A ok")
