import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from archlib import *

# ---- 06: ALU table and Booth ----
for a in range(16):
    for b in range(16):
        fa = lambda x, y, c: (x + y + c) & 15
        nb = b ^ 15
        assert [fa(a, b, 0), fa(a, nb, 1), fa(a, 0, 1), fa(a, 15, 0), fa(b, 0, 1), fa(b, 15, 0), fa(a, 0, 0), fa(b, 15, 1)] == \
               [(a+b) & 15, (a-b) & 15, (a+1) & 15, (a-1) & 15, (b+1) & 15, (b-1) & 15, a, b]
assert 0b0110 >> 1 == 0b0011 and 0b00111110 == 64 - 2
assert booth(0x3C, 0x3C, 32)["ops"] == 2 and booth(1, 60, 32)["shifts"] == 32
r = booth(6, -3, 4)
assert r["product"] == -18 and r["ops"] == 3 and twos(6, 4) == 0b0110 and twos(-6, 4) == 0b1010 and twos(-3, 4) == 0b1101
assert r["steps"] == [("A-M", "1101", "0110", 1), ("A+M", "0001", "1011", 0), ("A-M", "1101", "1101", 1), ("-", "1110", "1110", 1)]
assert format(twos(-18, 8), "08b") == "11101110"

# ---- 07: instruction codes, clocks, patterns, worked example ----
for k, v in dict(CLA=0x7800, CLE=0x7400, CMA=0x7200, CME=0x7100, CIR=0x7080, CIL=0x7040, INC=0x7020, SPA=0x7010, SNA=0x7008,
                 SZA=0x7004, SZE=0x7002, HLT=0x7001, INP=0xF800, OUT=0xF400, SKI=0xF200, SKO=0xF100, ION=0xF080, IOF=0xF040).items():
    assert RRI[k] == v
assert [CYC[i] for i in range(7)] == [6, 6, 6, 5, 5, 6, 7]
P = """ORG 100
CLA
STA CNT
LOOP, LDA PTR I
SPA
ISZ CNT
ISZ PTR
ISZ N
BUN LOOP
HLT
PTR, HEX 300
N, DEC -4
CNT, DEC 0
END"""
s = run_basic(P, data={0x300: 5, 0x301: -2, 0x302: 0, 0x303: -7})
assert s["mem"][s["labels"]["CNT"]] == 2 and s["cycles"] == 138, (s["cycles"],)
for x in (0, 1, -1, 6, -7, 32767, -32768):
    sar = run_basic("LDA 300\nCLE\nSPA\nCME\nCIR\nSTA 300\nHLT", data={0x300: x})
    assert signed(sar["mem"][0x300], 16) == x >> 1
    sar = run_basic("LDA 300\nCIL\nLDA 300\nCIR\nHLT", data={0x300: x})
    assert signed(sar["ac"], 16) == x >> 1
    ab = run_basic("LDA 300\nSNA\nBUN 105\nCMA\nINC\nSTA 301\nHLT", data={0x300: x}) if False else \
         run_basic("ORG 100\nLDA 300\nSNA\nBUN DONE\nCMA\nINC\nDONE, STA 301\nHLT", data={0x300: x})
    assert ab["mem"][0x301] == abs(x) & 0xFFFF
d = run_basic("LDA 301\nCMA\nINC\nADD 300\nHLT", data={0x300: 9, 0x301: 4}); assert d["ac"] == 5

# ---- 08: control equations and XCH ----
mem, ac = {0x50: 3}, 10
dr = mem[0x50]                       # D1T4
mem[0x50], ac = ac, dr               # D1T5, simultaneous
assert (ac, mem[0x50]) == (3, 10) and format(10, "04X") == "000A"

# ---- 09: symbolic microprogram of NEGM and its binary ----
F = [dict(NOP=0, ADD=1, CLRAC=2, INCAC=3, DRTAC=4, DRTAR=5, PCTAR=6, WRITE=7),
     dict(SUB=1, OR=2, AND=3, READ=4, ACTDR=5, INCDR=6, PCTDR=7), dict(XOR=1, COM=2, SHL=3, SHR=4, INCPC=5, ARTPC=6)]
CD, BR = dict(U=0, I=1, S=2, Z=3), dict(JMP=0, CALL=1, RET=2, MAP=3)
def enc(op, cd, br, ad):
    f = [0 if op == "NOP" else F[i].get(op, 0) for i in range(3)]
    return " ".join([format(x, "03b") for x in f] + [format(CD[cd], "02b"), format(BR[br], "02b"), format(ad, "07b")])
prog = {52: ("NOP", "I", "CALL", 67), 53: ("READ", "U", "JMP", 54), 54: ("DRTAC", "U", "JMP", 55), 55: ("COM", "U", "JMP", 80),
        80: ("INCAC", "U", "JMP", 81), 81: ("ACTDR", "U", "JMP", 82), 82: ("WRITE", "U", "JMP", 64)}
assert [enc(*prog[a]) for a in sorted(prog)] == [
    "000 000 000 01 01 1000011", "000 100 000 00 00 0110110", "100 000 000 00 00 0110111", "000 000 010 00 00 1010000",
    "011 000 000 00 00 1010001", "000 101 000 00 00 1010010", "111 000 000 00 00 1000000"]
assert (12 * 4, 13 * 4, 14 * 4) == (48, 52, 56)
car, ac, dr, m = 52, 0, 0, 5
while car != 64:
    if car == 67: car = 53; continue          # direct address: CALL not taken
    op, cd, br, ad = prog[car]
    if br == "CALL": car = car + 1; continue
    if op == "READ": dr = m
    elif op == "DRTAC": ac = dr
    elif op == "COM": ac ^= 0xFFFF
    elif op == "INCAC": ac = ac + 1 & 0xFFFF
    elif op == "ACTDR": dr = ac
    elif op == "WRITE": m = dr
    car = ad
assert m == 0xFFFB

# ---- 10: MIPS worked example ----
base = 0x10010000
init = {base + 4 * i + j: twos(v) >> 8 * j & 255 for i, v in enumerate([3, -5, 0, -8]) for j in range(4)}
src = """la $t1, vec
li $t4, 4
Loop: lw $t0, 0($t1)
slt $t2, $t0, $zero
beq $t2, $zero, Skip
sub $t0, $zero, $t0
sw $t0, 0($t1)
Skip: addi $t1, $t1, 4
addi $t4, $t4, -1
bne $t4, $zero, Loop"""
s = run_mips(src, sym={"vec": base}, mem=init, base=0x00400000)
assert [word(s["mem"], base + 4 * i) for i in range(4)] == [3, 5, 0, 8]
assert le_bytes(twos(-5), 4) == ["FB", "FF", "FF", "FF"] and le_bytes(5, 4) == ["05", "00", "00", "00"]
assert s["ins"][5][0] == "sub" and 0x00400000 + 4 * 5 == 0x00400014
assert le_word(["80", "81", "82", "83"]) == 0x83828180

# ---- second check: programs and tables are read from the briefs themselves ----
import glob, re
def brief(n):
    with open(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), f"../../../docs/briefs/{n} - *.md"))[0], encoding="utf8") as f: return f.read()
def block(n, start): return next(b for b in re.findall(r"```\w*\n(.*?)```", brief(n), re.S) if b.strip().startswith(start))
B6, B7, B8, B9, B10 = (brief(n) for n in ("06", "07", "08", "09", "10"))
# 06: every row of the X/Y/Cin table; both transfer variants; Booth rows; 65-bit registers
rows = re.findall(r"^\| `([AB][^`]*)` \| `([AB])\(i\)` \| (`?[^|`]+`?) \| ([01]) \|$", B6, re.M); assert len(rows) == 8, rows
for a in range(16):
    for b in range(16):
        for name, x, y, c in rows:
            yy = {"0": 0, "1": 15, "`B(i)`": b, "`not B(i)`": b ^ 15}[y]
            assert ((a if x == "A" else b) + yy + int(c)) & 15 == eval(name, {}, {"A": a, "B": b}) & 15, name
        assert (a + 15 + 1) & 15 == a
A, Q, q1, got = 0, 0b1101, 0, []
for _ in range(4):
    d = {(1, 0): -6, (0, 1): 6}.get((Q & 1, q1), 0); t = signed((A + d) & 15, 4)
    q1, Q, A = Q & 1, Q >> 1 | (t & 1) << 3, t >> 1; got.append((format(A & 15, "04b"), format(Q, "04b"), str(q1)))
assert re.findall(r"^[1-4] .*?([01]{4})  ([01]{4})  ([01])$", B6, re.M) == got and "65" in B6 and 2 * 32 + 1 == 65
# 07: op codes and clocks in the tables; the printed programs
for op, code in re.findall(r"\b([A-Z]{3}) ([7F][0-9A-F]{3})\b", block("07", "CLA 7800") + block("07", "CLA 7800").split("INP")[0]): assert RRI[op] == int(code, 16)
mri = re.findall(r"^\| `([A-Z]{3})` \| `(\w)xxx` \| `(\w)xxx` .*\| (\d) \|$", B7, re.M); assert len(mri) == 7
for op, d, i, c in mri: assert MRI[op] == int(d, 16) and MRI[op] + 8 == int(i, 16) and CYC[MRI[op]] == int(c)
ex = run_basic(block("07", "ORG 100"), data={0x300: 5, 0x301: -2, 0x302: 0, 0x303: -7})
assert ex["mem"][ex["labels"]["CNT"]] == 2 and ex["cycles"] == 138 and "138" in B7
V = "\nHLT\nA, DEC %d\nB, DEC %d\nSUM, DEC 0\nRES, DEC 0\nX, DEC %d"
cell = lambda s, k: signed(s["mem"][s["labels"][k]], 16)
for a in range(-9, 10):
    for b in range(-9, 10):
        s = run_basic("ORG 100\n" + block("07", "LDA A\nADD B") + V % (a, b, 0)); assert cell(s, "RES") == (abs(a + b) + 1) // 2, (a, b)
        s = run_basic("ORG 100\n" + block("07", "LDA B") + V % (a, b, 0)); assert signed(s["ac"], 16) == a - b
    s = run_basic("ORG 100\nLDA A\n" + block("07", "SNA") + V % (a, 0, 0)); assert cell(s, "RES") == abs(a)
    for e in (0, 1): s = run_basic("ORG 100\n" + block("07", "LDA X") + V % (0, 0, a), e=e); assert cell(s, "X") == a >> 1
for v in (0x80000001, 0x00010000, 0x7FFF8001, 0xFFFFFFFF, 5):
    s = run_basic("LDA 301\nCIL\nLDA 301\nCIR\nSTA 301\nLDA 300\nCIR\nSTA 300\nHLT", data={0x300: v & 0xFFFF, 0x301: v >> 16})
    assert s["mem"][0x301] << 16 | s["mem"][0x300] == twos(signed(v) >> 1)
    for w in (0x0000FFFF, 0x12348000):
        s = run_basic("LDA 300\nADD 302\nSTA 304\nCLA\nCIL\nADD 301\nADD 303\nSTA 305\nHLT", data={0x300: v & 0xFFFF, 0x301: v >> 16, 0x302: w & 0xFFFF, 0x303: w >> 16})
        assert s["mem"][0x305] << 16 | s["mem"][0x304] == twos(v + w)
# 08: control equations against the micro-operation listing
lst = block("08", "AND  D0T4") + block("08", "R'T0") + block("08", "RT0")
hits = lambda pat: sorted({m for ln in lst.splitlines() for t, body in re.findall(r"((?:R'?|D7'I|D\d)T\d):(.*?)(?=(?:R'?|D7'I|D\d)T\d:|$)", ln) for m in [t] if re.search(pat, body)})
assert hits(r"<- M\[AR\]") == sorted(["R'T1", "D7'IT3", "D0T4", "D1T4", "D2T4", "D6T4"])
assert hits(r"M\[AR\] <-") == sorted(["RT1", "D3T4", "D5T4", "D6T6"])
assert hits(r"SC <- 0") == sorted(["D0T5", "D1T5", "D2T5", "D5T5", "D3T4", "D4T4", "D6T6", "RT2", "D7T3"])
assert hits(r"DR <- M") == sorted(["D0T4", "D1T4", "D2T4", "D6T4"]) and hits(r" DR <- DR") == ["D6T5"]
# 09: run the printed binary; the condition is tested on the values before the micro-operations
rom = {int(a): r.replace(" ", "") for a, r in re.findall(r"^(\d+)    ((?:[01]{3} ){3}[01]{2} [01]{2} [01]{7})$", block("09", "addr"), re.M)}
assert len(rom) == 7 and all(len(r) == 20 for r in rom.values())
def negm(m, ind):
    mem, ar, dr, ac, car, sbr = {100: 200, 200: m} if ind else {200: m}, 100 if ind else 200, ind << 15 | (100 if ind else 200), 0x1234, 52, None
    rom2 = dict(rom); rom2[67] = "000100000" + "0000" + format(68, "07b"); rom2[68] = "101000000" + "0010" + "0000000"
    while car != 64:
        r = rom2[car]; f = [int(r[i:i+3], 2) for i in (0, 3, 6)]; cd, br, ad = int(r[9:11], 2), int(r[11:13], 2), int(r[13:], 2)
        ok = [1, dr >> 15, ac >> 15, ac == 0][cd]; o = dr, ac
        ac = {3: o[1] + 1 & 0xFFFF, 4: o[0]}.get(f[0], ac)
        if f[0] == 5: ar = o[0] & 0x7FF
        if f[0] == 7: mem[ar] = o[0]
        dr = {4: mem.get(ar), 5: o[1]}.get(f[1], dr)
        if f[2] == 2: ac = o[1] ^ 0xFFFF
        if br == 2: car = sbr
        elif ok:
            if br == 1: sbr = car + 1
            car = ad
        else: car += 1
    return mem[200]
for m in (5, 0, 0xFFFB, 0x7FFF):
    for ind in (0, 1): assert negm(m, ind) == -m & 0xFFFF
# 10: printed worked example and the half-word swap
src = block("10", ".data\nvec:  .space 16").split(".text")[1]
s = run_mips(src, sym={"vec": base}, mem=init, base=0x00400000)
assert [word(s["mem"], base + 4 * i) for i in range(4)] == [3, 5, 0, 8] and s["ins"][5][0] == "sub"
assert run_mips("li $t1, 0x12345678\n" + block("10", "srl"))["regs"]["t1"] == 0x56781234 and 0x0A0A0A0A + 1 == 0x0A0A0A0B
print("OK")
