import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from archlib import *

# pipeline example
def chart(src):
    ins, _ = mips_parse(src)
    return [tuple(p[x] for x in "FDEMW") for p in pipeline(ins, [0, 1, 2, 3, 4, 5, 0])]
a = chart("""Loop: lw $t0, 0($t1)
addi $t0, $t0, 5
sw $t0, 0($t1)
addi $t1, $t1, 4
addi $t2, $t2, -1
bne $t2, $zero, Loop""")
assert a == [(1,2,3,4,5),(2,3,6,7,8),(3,6,9,10,11),(6,9,10,11,12),(9,10,11,12,13),(10,11,14,15,16),(11,14,15,16,17)]
b = chart("""Loop: lw $t0, 0($t1)
addi $t2, $t2, -1
addi $t0, $t0, 5
addi $t1, $t1, 4
sw $t0, -4($t1)
bne $t2, $zero, Loop""")
assert b == [(1,2,3,4,5),(2,3,4,5,6),(3,4,6,7,8),(4,6,7,8,9),(6,7,10,11,12),(7,10,11,12,13),(10,11,12,13,14)]
assert a[6][2] - a[0][2] == 12 and b[6][2] - b[0][2] == 9

# cache example
c = Cache(256, 16, 2)
assert (c.sets, c.off, c.idx, c.tagbits) == (8, 4, 3, 25)
seq = [0x1000, 0x1004, 0x1080, 0x1100, 0x1000]
assert [c.access(x) for x in seq] == [False, True, False, False, False]
assert [(t["base"], t["lru"], t["block"]) for t in c.table()] == [(0x1100, 1, 0), (0x1000, 0, 1)]
f = Cache(256, 16, None); assert sum(f.access(x) for x in seq) == 2
d = Cache(256, 16, None)
assert sum(d.access(0x2008 + 4 * i) for i in range(40)) == 29 and d.misses == 11
assert abs(0.9 * 1 + 0.1 * 15 - 2.4) < 1e-9

# BE lanes and stack
assert [x % 8 for x in range(0x1005, 0x1009)] == [5, 6, 7, 0]
sp, st, r = 0x100, {}, {"AX": 0x1234, "BX": 0x5678}
for op, x, want in (("push","AX",0xFE),("push","BX",0xFC),("pop","AX",0xFE),("pop","BX",0x100)):
    if op == "push": sp -= 2; st[sp] = r[x]
    else: r[x] = st[sp]; sp += 2
    assert sp == want
assert r == {"AX": 0x5678, "BX": 0x1234}


# parallel example
assert abs(amdahl(0.1, 9) - 5) < 1e-9 and 1 / amdahl(0.1, 10) < 0.2
assert round(amdahl(0.1, 10), 2) == 5.26 and abs(gustafson(0.1, 10) - 9.1) < 1e-9
al = (1 / 90 - 0.01) / 0.99
assert abs(amdahl(al, 100) - 90) < 1e-9 and round(al * 100, 3) == 0.112

# cheat sheet facts against the reference model
assert [CYC[MRI[x]] for x in ("AND","ADD","LDA","STA","BUN","BSA","ISZ")] == [6,6,6,5,5,6,7]
assert [MRI[x] for x in ("AND","ADD","LDA","STA","BUN","BSA","ISZ")] == list(range(7))
for n, v in zip("CLA CLE CMA CME CIR CIL INC SPA SNA SZA SZE HLT INP OUT SKI SKO ION IOF".split(),
                "7800 7400 7200 7100 7080 7040 7020 7010 7008 7004 7002 7001 F800 F400 F200 F100 F080 F040".split()):
    assert RRI[n] == int(v, 16), n
# Hamming layout: D0..D7 sit at positions 3,5,6,7,9,10,11,12
for k, pos in enumerate((3,5,6,7,9,10,11,12)):
    w = hamming_encode("".join("1" if i == k else "0" for i in range(8)))
    assert w[pos - 1] == "1" and hamming_syndrome(w) == 0
    assert [i for i in range(1, 13) if w[i - 1] == "1" and i & (i - 1)] == [pos]
assert nrzi("0") == "0" and nrzi("1") == "1" and stuff("1111111") == "11111101"
for wire, nib in (("10000111", 1), ("10010110", 9), ("11000011", 3), ("01001011", 2)):
    lo, hi = int(wire[:4][::-1], 2), int(wire[4:][::-1], 2)
    assert lo + hi == 15 and lo == nib
assert ord("0") == 0x30 and ord("A") == 0x41 and ord("a") == 0x61
assert booth(-3, 5, 4)["product"] == -15
print("ok")

# ---------- independent second check ----------
import glob, re
B = {n: open(glob.glob(os.path.join(os.path.dirname(__file__), "..", "..", "..", "docs", "briefs", f"{n} - *.md"))[0], encoding="utf8").read() for n in range(11, 17)}
C = B[16]
def has(n, *xs):
    for x in xs: assert x in B[n], (n, x)
# 11: minimal number of stages, clocks lost on a branch without prediction, stalls by distance, forwarding
assert min(k for k in range(1, 50) if 4 * (k + 24) < 25 * k) == 5 and round(96 / 21, 2) == 4.57
has(11, "$k>4.57$", "$k=5$")
two, _ = mips_parse("bne $t0, $t1, L\nL: add $t2, $t3, $t4")
fetch = [pipeline(two, predict=p)[1]["F"] for p in (True, False)]
assert fetch[1] - fetch[0] == 2
def stalls(mid, first="add $t0, $t1, $t2", fw=False):
    ins, _ = mips_parse("\n".join([first] + ["add $s0, $s1, $s2"] * mid + ["add $t3, $t0, $t0"]))
    return pipeline(ins, forward=fw)[-1]["E"] - (3 + mid + 1)
assert [stalls(i) for i in range(4)] == [2, 1, 0, 0]
assert stalls(0, fw=True) == 0 and stalls(0, "lw $t0, 0($t1)", True) == 1
# both loop orders compute the same result
def loop(body):
    m = {0x100 + 4 * i: 10 * i for i in range(4)}
    r = run_mips("li $t1, 256\nli $t2, 4\nLoop: " + body, mem=m); return [word(r["mem"], 0x100 + 4 * i) for i in range(4)]
assert loop("lw $t0, 0($t1)\naddi $t0, $t0, 5\nsw $t0, 0($t1)\naddi $t1, $t1, 4\naddi $t2, $t2, -1\nbne $t2, $zero, Loop") == \
       loop("lw $t0, 0($t1)\naddi $t2, $t2, -1\naddi $t0, $t0, 5\naddi $t1, $t1, 4\nsw $t0, -4($t1)\nbne $t2, $zero, Loop") == [5, 15, 25, 35]
# 13: 8 chips of 8KB
m = 13; assert 2 ** m == 8 * 1024 and m + 2 == 15 and 8 * 2 ** m == 64 * 1024 == 0xFFFF + 1
has(13, "A3 עד A15", "64KB", "`FFFFh`")
# 15: MESI, simulated over three caches
def mesi(st, p, op):
    st = list(st); others = [i for i in range(3) if i != p]
    if op == "R" and st[p] == "I":
        shared = any(st[i] != "I" for i in others); st[p] = "S" if shared else "E"
        for i in others: st[i] = "S" if st[i] != "I" else "I"
    if op == "W":
        st[p] = "M"
        for i in others: st[i] = "I"
    return "".join(st)
s = "III"
for p, op, want in ((0,"R","EII"),(0,"W","MII"),(2,"R","SIS"),(2,"W","IIM"),(0,"R","SIS"),(2,"R","SIS"),(1,"R","SSS")):   # the lecture example
    s = mesi(s, p, op); assert s == want
rows = {r[0]: r[2:] for r in re.findall(r"^\| ([IESM]) \| (.*?) \|$", B[15], re.M) for r in [(r[0], None) + tuple(x.strip()[0] for x in r[1].split("|"))]}
for a, other in (("I", "I"), ("E", "I"), ("S", "S"), ("M", "I")):
    st = a + other + "I"
    assert rows[a] == (mesi(st, 0, "R")[0], mesi(st, 0, "W")[0], mesi(st, 2, "R")[0], mesi(st, 2, "W")[0]), a
# 16: codes and clocks are read out of the sheet itself
for name, d, i, clk in re.findall(r"^\| ([A-Z]{3}) \| (\w) / (\w) \| (\d) \|", C, re.M):
    assert int(d, 16) == MRI[name] and int(i, 16) == MRI[name] + 8 and int(clk) == CYC[MRI[name]]
assert len(re.findall(r"^\| [A-Z]{3} \| \w / \w \| \d \|", C, re.M)) == 7
codes = re.findall(r"\b([A-Z]{3}) ([7F][0-9A-F]{3})\b", C)
assert len(codes) == 18 and all(RRI[n] == int(v, 16) for n, v in codes)
MIC = {"F1": "NOP ADD CLRAC INCAC DRTAC DRTAR PCTAR WRITE", "F2": "NOP SUB OR AND READ ACTDR INCDR PCTDR", "F3": "NOP XOR COM SHL SHR INCPC ARTPC -"}   # lecture table
for f, v in MIC.items(): assert re.search(rf"^{f} +(.*)$", C, re.M)[1].split() == v.split()
# memory / SC control terms derived from the micro-operations
T = {0: (["R"], "", "S"), 1: (["R"], "", "S"), 2: (["R"], "", "S"), 3: (["W"], "S", ""), 4: (["S"], "", ""), 5: (["W"], "", "S"), 6: (["R"], "I", "WS")}
assert [d for d in T if "R" in T[d][0]] == [0, 1, 2, 6] and [d for d in T if "W" in T[d][0]] == [3, 5]
assert [d for d in T if "S" in T[d][2] and "W" not in T[d][2]] == [0, 1, 2, 5]
has(16, "(D0+D1+D2+D6)T4", "(D3+D5)T4 + D6T6", "(D0+D1+D2+D5)T5 + (D3+D4)T4 + D6T6 + RT2 + D7T3")
for n in (5, -7, 0): assert run_basic("LDA A\nCMA\nINC\nADD X\nHLT\nA, DEC %d\nX, DEC 12" % n)["ac"] == twos(12 - n, 16)
# Hamming sizes and check groups
for d, r in ((8, 4), (16, 5)): assert min(k for k in range(9) if 2 ** k >= d + k + 1) == r and len(hamming_encode("0" * d)) == d + r
for p, g in re.findall(r"P(\d): ([\d,]+)", C): assert [int(x) for x in g.split(",")] == [i for i in range(1, 13) if i & int(p)]
w = list(hamming_encode("01011010")); w[9] = str(1 - int(w[9])); assert hamming_syndrome("".join(w)) == 10
# PID: the two hex digits complement each other, and the wire order is type nibble then complement, each LSB first
pid = dict(re.findall(r"\b(OUT|IN|SOF|SETUP|DATA0|DATA1|ACK|NAK|STALL) ([0-9A-F]{2})\b", C)); assert len(pid) == 9
assert pid == dict(OUT="1E", IN="96", SOF="5A", SETUP="D2", DATA0="3C", DATA1="B4", ACK="2D", NAK="A5", STALL="E1")
assert all(int(v[0], 16) + int(v[1], 16) == 15 for v in pid.values())
wire = re.findall(r"(OUT|IN|DATA0|ACK) `(\d{4}) (\d{4})`", C); assert len(wire) == 4
for n, x, y in wire: assert int(x[::-1], 2) == int(pid[n][0], 16) and int(y[::-1], 2) == int(pid[n][1], 16)
assert i2c_write(300, []) == "S 11110010 A 00101100 A P" and rs232(0x32, "even") == "00100110011"
# MIPS lines
r = run_mips("li $t0, -7\nli $t1, 2\nsra $t2, $t0, 1\nslt $t3, $t0, $t1\nmult $t0, $t1\nmflo $t4\nmfhi $t5")["regs"]
assert (signed(r["t2"]), r["t3"], signed(r["t4"]), signed(r["t5"])) == (-4, 1, -14, -1)
# flip-flops
for q in (0, 1):
    for j, k, n in ((0, 0, q), (0, 1, 0), (1, 0, 1), (1, 1, 1 - q)): assert (j & 1 - q | (1 - k) & q) == n
# no bare dollar register outside code
for n, t in B.items():
    t = re.sub(r"```.*?```|`[^`\n]*`", "", t, flags=re.S); assert not re.search(r"\$(zero|ra|sp|[tsa]\d)\b", t), n
    assert t.replace("$$", "").count("$") % 2 == 0, n
print("second check ok")
