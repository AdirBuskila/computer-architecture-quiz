"""Asserts every computed value of 15B-A (solutions and steps)."""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "verify"))
import archlib as L
E = json.loads((ROOT / "raw" / "15B-A.json").read_text(encoding="utf-8"))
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
w = "000011100101"
assert L.hamming_syndrome(w) == 2 == nums((1, "א"))[0]
data = "".join(w[i - 1] for i in (3, 5, 6, 7, 9, 10, 11, 12)); assert data == "01110101" and int(data[::-1], 2) == 0xAE
assert L.hamming_syndrome(w[:5] + "0" + w[6:]) != 0          # flipping bit 6 (official) is not a code word
start, d, par, stop = w[0], w[1:9], w[9], w[10:]
assert (start, d, par, stop) == ("0", "00011100", "1", "01") and (d + par).count("1") == 4 == nums((1, "ב"))[0]
assert int(d[::-1], 2) == 0x38 and L.parity(d, "odd") != int(par)

# Q2
ctx = E["contexts"]["c2"]["text"].split("```")[1].strip().split("\n")
mem = {int(a, 16): int(v, 16) for a, v in zip(ctx[0].split()[1:], ctx[1].split()[1:])}
assert L.RRI["ION"] == 0xF080 and L.RRI["IOF"] == 0xF040
r = L.run_basic((mem, 0x22F), stop=0x235)
assert r["ien"] == 1 and r["ac"] == 0xBDD5 and r["mem"][0x22E] == 0xBDD5 and r["e"] == 0
assert [t[2] for t in r["trace"]][1:5] == [0xB22B, 0x4DD4, 0x4DD5, 0xBDD5]
assert r["ac"] == (mem[0x22B] - mem[0x22A]) & 0xFFFF
ext, _, _ = L.assemble(blocks((2, "ב"))[0])
assert [format(ext[a], "04X") for a in sorted(ext)] == ["7008", "4239", "7200", "7020", "322D"]
full = dict(mem); full.update(ext)
r2 = L.run_basic((full, 0x22F), stop=0x23A)
assert r2["pc"] == 0x23A and r2["mem"][0x22D] == 0x422B
for v in (0, 1, 5, 0x7FFF, 0xFFFF, 0x8001, 0xBDD5):
    q = L.run_basic((ext, 0x235), ac=v, stop=0x23A); assert q["mem"][0x22D] == abs(L.signed(v, 16)) and q["pc"] == 0x23A

# Q3a
def ops3(s, a, b): return [a, a - b, a + b, a + 1, a - 1, b + 1, b - 1, b][s] & 15
alu_check(blocks((3, "א"))[0], 3, ops3)

# Q3b
bits = "0110100111111000"
def ff(jk):
    q, out = 1, ""
    for c in bits:
        j, k = jk(int(c), q)
        q = q if (j, k) == (0, 0) else 0 if (j, k) == (0, 1) else 1 if (j, k) == (1, 0) else 1 - q
        out += str(q)
    return out
def dff(x, q): d = x ^ (1 - q); return d, 1 - d
assert ff(dff) == L.nrzi(bits) == ff(lambda x, q: (1 - x, 1 - x)) and ff(lambda x, q: (x, x)) != L.nrzi(bits)
assert L.nrzi("010") == "001"

# Q4
p = blocks((4, ""))[0]
for m in list(range(0, 0x10000, 251)) + [0x55, 0xAA, 0xD4, 0x8000, 0xFFFF]:
    for ac in (0, 0xFFFF, 5):
        got = micro(p, ac, m, 0x100, ac & 1) & 0xFFFF
        assert got == ((m << 1) & 0xFFFF | m >> 15), (m, ac)
official = "ORG 48\nNOP I CALL INDRCT\nREAD U JMP NEXT\nDRTAC S JMP PLUS\nSHL U JMP MEM\nORG 70\nPLUS: SHL U JMP NEXT\nINCAC U JMP NEXT\nMEM: ACTDR U JMP NEXT\nWRITE U JMP FETCH"
assert micro(official, 0, 0x8001, 0x100) & 0xFFFF == 2       # correct answer is 3: official is wrong

# Q5a
c = L.Cache(512, 64, 4); base = 0x20255050
for i in range(100): c.access(base + 4 * i)
assert (c.tagbits, c.sets, c.misses, c.hits) == (25, 2, 7, 93)
assert c.log[0][2:] == (1, 4) and c.split(base)[0] == 0x404AA0 and base // 64 * 64 == 0x20255040
assert sum(1 for i in range(100) if (base + 4 * i) // 64 == base // 64) == 12
assert nums((5, "א")) == [25, 12, 7, 93]

# Q5b
def run(order):
    import random
    rnd = random.Random(1); a = [rnd.randint(-9, 9) for _ in range(100)]; b = [rnd.randint(-9, 9) for _ in range(100)]
    sa = sb = sc = sd = 0; out = {k: [None] * 100 for k in ("sumab", "difab", "divcd", "mulcd")}
    if order == "fixed":
        for i in range(100):
            sa += a[i]; out["sumab"][i] = sa + sb; out["difab"][i] = sb - sa; sb += a[i] * i
        for i in range(100):
            sc += b[i]; sd += b[i] * i; out["divcd"][i] = sc / (sd + 1.1); out["mulcd"][i] = sc * sd
    elif order == "orig":
        for i in range(100):
            sa += a[i]; sc += b[i]; out["sumab"][i] = sa + sb; out["difab"][i] = sb - sa; sb += a[i] * i; sd += b[i] * i
            out["divcd"][i] = sc / (sd + 1.1); out["mulcd"][i] = sc * sd
    elif order == "bug":
        for i in range(100):
            sa += a[i]; out["sumab"][i] = sa + sb + a[i] * i; out["difab"][i] = sb - sa; sb += a[i] * i
    else:  # official reordering
        for i in range(100):
            sa += a[i]; sb += a[i] * i; sc += b[i]; sd += b[i] * i; out["sumab"][i] = sa + sb; out["difab"][i] = sb - sa
        for i in range(100): out["divcd"][i] = sc / (sd + 1.1); out["mulcd"][i] = sc * sd
    return out
o = run("orig"); f = run("fixed"); off = run("official")
assert o == f and off["sumab"] != o["sumab"] and off["divcd"] != o["divcd"] and run("bug")["sumab"] != o["sumab"]

assert sum(q["points"] for q in Q.values()) == 100
for q in Q.values(): assert sum(r["points"] for r in q["rubric"]) == q["points"]
print("15B-A ok")
