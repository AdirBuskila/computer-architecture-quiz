import json, pathlib, sys
T = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(T / "verify"))
from archlib import *

J = json.loads((T / "raw" / "23A-B.json").read_text(encoding="utf-8"))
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

assert 0x05000468 + 12 == 0x05000474
M = """la $a0, vecx
li $a1, 10
move $t0, $zero
loop: sll $t4, $t0, 2
add $t2, $a0, $t4
lw $t1, 0($t2)
addi $t1, $t1, -10
sw $t1, 0($t2)
addi $t0, $t0, 1
slt $t3, $t0, $a1
bne $t3, $zero, loop"""
base = 0x2500248A
r = run_mips(M, sym={"vecx": base})
assert all(word(r["mem"], base + 4 * i) == twos(-10) for i in range(10)) and base + 39 == 0x250024B1
assert le_bytes(twos(-10), 4) == ["F6", "FF", "FF", "FF"]
c = Cache(512, 16, 4); per = []
for a, w in r["data"]:
    per.append([c.access(b, w) for b in sorted({(a + i) & ~15 for i in range(4)})])
assert (c.sets, c.tagbits) == (8, 25)
assert [(t["set"], t["block"], t["base"], t["tag"], t["lru"], t["dirty"]) for t in c.table()] == \
    [(s, 4 * s, 0x25002480 + 16 * s, 0x4A0049, 0, True) for s in range(4)]
assert len(per) == 20 and sum(all(x) for x in per) == 16 and (c.hits, c.hits + c.misses) == (22, 26)
assert nums("1"+B) == [25, 0, 4, 80]
for s in range(4):
    a0 = 0x25002480 + 16 * s
    line = next(l for l in sol("1"+B).splitlines() if format(a0, "08X") in l and l.split()[0] == str(s)).split()
    assert line[3:19] == [format(r["mem"][a0 + i], "02X") if base <= a0 + i < base + 40 else "??" for i in range(16)], s

bne = [k for k in r["order"] if r["ins"][k][0] == "bne"]
taken = sum(1 for i, k in enumerate(r["order"][:-1]) if r["ins"][k][0] == "bne" and r["order"][i + 1] == 3)
assert len(bne) == 10 and taken == 9 and nums("1"+G) == [10, 9]
assert pipeline(r["ins"], r["order"], predict=False)[-1]["W"] - pipeline(r["ins"], r["order"])[-1]["W"] == 18

assert nums("2"+A) == [2 ** 12] and nums("2"+B) == [3]
for op, reads, writes in [("AND",1,0),("ADD",1,0),("LDA",1,0),("STA",0,1),("BSA",0,1),("ISZ",1,1),("BUN",0,0)]:
    assert op in sol("2"+B) or op == "BUN"

P = """ORG 100
LDA 401
CIL
LDA 401
CIR
STA 403
LDA 400
CIR
STA 402
HLT"""
def run(v, src=P):
    m = run_basic(src, {0x400: v & 0xFFFF, 0x401: v >> 16})["mem"]
    return m.get(0x403, 0) << 16 | m.get(0x402, 0)
tests = [0xA380A380, 0x6380A380, 0, 1, 0xFFFFFFFF, 0x80000000, 0x7FFFFFFF, 0x00010000, 0x00010001, 0xFFFF0000]
for v in tests:
    for e in (0, 1):
        assert run(v) == twos(signed(v) >> 1), hex(v)
assert run(0xA380A380) == 0xD1C051C0 and run(0x6380A380) == 0x31C051C0 and texts("3"+A) == ["D1C0"]
assert any(run(v, P.replace("LDA 400\nCIR", "LDA 400\nCIL")) != twos(signed(v) >> 1) for v in tests)
with_int = P.replace("ORG 100", "ORG 100\nION\nIOF").replace("HLT", "ION\nHLT")
assert run_basic(with_int, {0x400: 1})["ien"] == 1

# PID on the wire: nibble LSB first, then its complement LSB first (slide 57) = byte C3 LSB first
bits = stuff("0011"[::-1] + "1100"[::-1] + lsb(0x32) + lsb(0x33))
assert bits == "110000110100110011001100" and usb([0xC3, 0x32, 0x33]) == nrzi(bits) == "110101110010001000100010"
assert texts("4"+A) == [bits[:8], lsb(0x32), nrzi(bits)]
assert " ".join(nrzi(bits)[i:i + 8] for i in (0, 8, 16)) in sol("4"+A)

t = lambda k: (k + 24) / (25 * k)
k = next(k for k in range(1, 50) if t(k) < 0.25)
assert k == 5 and nums("4"+B) == [29, 3.57, 5] and round(1 / t(4), 2) == 3.57 and round(125 / 29, 2) == 4.31
