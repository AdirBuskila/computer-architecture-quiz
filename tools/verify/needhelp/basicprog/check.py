"""Checks every stored answer and lesson number of courses/basicprog through archlib. ASCII output."""
import json, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "tools" / "verify"))
from archlib import run_basic, assemble, signed, twos, CYC

out = json.loads(subprocess.run(["node", str(ROOT / "tools" / "course_load.js")], capture_output=True, encoding="utf-8", check=True).stdout)
assert not out["errors"], len(out["errors"])
L = {x["level"]["id"]: x["level"] for x in out["levels"] if x["courseId"] == "basicprog"}
Q = {q["id"]: q for l in L.values() for q in l["questions"] if "id" in q}
seen = set()
def step(i): seen.add(i); return Q[i]["step"]
def opt(i, x=None):
    """value of the correct option"""
    seen.add(i); q = Q[i].get("step", Q[i]); return next(o["value"] for o in q["options"] if o["id"] == q["correctId"])
def num(i, v): assert step(i)["answer"] == v, (i, v)
def txt(i, v, w=4): assert int(step(i)["accept"][0], 16) == v, (i, hex(v))
def run(lines, data=None, **k): return run_basic("ORG 100\n" + "\n".join(lines), data, **k)
W = lambda n: n & 0xFFFF
S = lambda u: signed(u, 16)
VALS = [0, 1, -1, 2, -2, 5, -5, 7, -7, 100, -100, 32767, -32767, -32768]
SMALL = [0, 1, -1, 2, -2, 3, 5, -5, 7, -7, 10, -10, 100, -100]

# C01
num("C01-Q1", 12)
assert assemble("LDA 345 I")[0][0] == 0xA345 and "LDA 345" in opt("C01-Q2")
assert assemble("ADD 22A I")[0][0] == 0x922A; txt("C01-Q3", 0x922A)
r = run(["ADD 22A I", "HLT"], {0x22A: 0x722B, 0x22B: 0x7000}); assert r["ac"] == 0x7000 and "22B" in opt("C01-Q4")
assert assemble("STA 303")[0][0] == int(opt("C01-Q5"), 16)
for i, m in enumerate("AND ADD LDA STA BUN BSA ISZ".split()):
    assert assemble(m + " 0")[0][0] >> 12 == i and assemble(m + " 0 I")[0][0] >> 12 == i + 8
assert assemble("INC")[0][0] == 0x7020

# C02
assert W(-7) == 0xFFF9
sub = ["LDA 201", "CMA", "INC", "ADD 200", "STA 202", "HLT"]
for a in VALS:
    for b in VALS:
        assert run(sub, {0x200: a, 0x201: b})["mem"][0x202] == W(a - b)
        assert run(["LDA 200", "CMA", "ADD 201", "STA 202", "HLT"], {0x200: a, 0x201: b})["mem"][0x202] == W(b - a - 1)
r = run(["LDA 200", "ADD 201", "HLT"], {0x200: 5, 0x201: 0xFFFE}); txt("C02-Q1", r["ac"]); num("C02-Q2", r["e"])
txt("C02-Q3", W(-5)); assert step("C02-Q4")["lines"] == sub
assert opt("C02-Q5") == "$B-A-1$"
num("C02-Q6", S(run(sub, {0x200: 3, 0x201: 10})["mem"][0x202]))

# C03
skips = {m: run([m, "HLT", "HLT"], ac=0)["pc"] == 0x103 for m in ("SNA", "SPA", "CMA", "INC")}
assert [k for k, v in skips.items() if v] == ["SPA"] and opt("C03-Q1") == "`SPA`"
r = run_basic("ORG 105\nSNA\nHLT\nHLT", ac=0xFFF9); txt("C03-Q2", r["pc"] - 1)
bad = ["LDA 300", "SPA", "CMA", "INC", "STA 300", "HLT"]
for a in VALS:
    assert S(run(bad, {0x300: a})["mem"][0x300]) == S(W(a + 1 if a >= 0 else -a))
assert Q["C03-Q3"]["correctId"] == "b"; seen.add("C03-Q3")
absp = step("C03-Q4")["lines"]
assert absp == ["LDA 300", "SNA", "HLT", "CMA", "INC", "STA 300", "HLT"]
for a in VALS:
    r = run(absp, {0x300: a}); assert r["mem"][0x300] == W(abs(a)) and r["cycles"] == (27 if a < 0 else 14)
s = step("C03-Q5")
def diff(o): return "ORG 100\n" + "\n".join(o if x.strip() == "___" else x for x in s["lines"])
for o in s["options"]:
    ok = all(run_basic(diff(o["value"]), {0x300: a, 0x301: b})["mem"][0x302] == abs(a - b) for a in SMALL for b in SMALL)
    assert ok == (o["id"] == s["correctId"]), o["value"]
seen.add("C03-Q5")

# the order questions have one answer once the constraint in the prompt holds
from itertools import permutations
def orders(ls, ok): return {p for p in permutations(ls) if ok(list(p))}
def works(p, inputs, cell, want): return all(run(p, d, limit=50)["mem"].get(cell) == W(want(*d.values())) for d in inputs)
FEW = [0, 1, -1, 7, -7]
u = orders(sub, lambda p: works(p, [{0x200: a, 0x201: b} for a in FEW for b in FEW], 0x202, lambda a, b: a - b))
assert len(u) == 2 and [p for p in u if p.index("INC") < p.index("ADD 200")] == [tuple(sub)]
u = orders(absp, lambda p: works(p, [{0x300: a} for a in FEW], 0x300, abs))
assert len(u) == 2 and [p for p in u if p.index("SNA") < p.index("CMA")] == [tuple(absp)]

# C04
asr = ["LDA 300", "CLE", "SPA", "CME", "CIR", "STA 300", "HLT"]
for a in VALS:
    for e in (0, 1):
        r = run(asr, {0x300: a}, e=e); assert r["mem"][0x300] == W(a >> 1) and r["e"] == a & 1
assert run(asr, {0x300: 0xFFF9})["mem"][0x300] == 0xFFFC
txt("C04-Q1", run(["CIR", "HLT"], ac=6, e=1)["ac"])
r = run(["CIL", "HLT"], ac=0x8001, e=0); txt("C04-Q2", r["ac"]); assert r["e"] == 1
for o in Q["C04-Q3"]["options"]:
    p = [x.strip() for x in o["value"].strip("`").split(",")] + ["HLT"]
    ok = all(run(p, {0x300: a}, e=e)["mem"][0x300] == W(a >> 1) for a in VALS for e in (0, 1))
    assert ok == (o["id"] == Q["C04-Q3"]["correctId"]), o["id"]
seen.add("C04-Q3")
s = step("C04-Q4")
for o in s["options"]:
    p = [o["value"] if x == "___" else x for x in s["lines"]] + ["HLT"]
    ok = all(run(p, {0x300: a}, e=e)["mem"][0x301] == W(4 * a) for a in SMALL for e in (0, 1))
    assert ok == (o["id"] == s["correctId"]), o["value"]
seen.add("C04-Q4")
def two(p, h, l, e=0):
    r = run(p + ["HLT"], {0x301: h, 0x300: l}, e=e); return r["mem"][0x301] << 16 | r["mem"][0x300]
left = ["CLE", "LDA 300", "CIL", "STA 300", "LDA 301", "CIL", "STA 301"]
lsr = ["CLE", "LDA 301", "CIR", "STA 301", "LDA 300", "CIR", "STA 300"]
asr32 = ["LDA 301", "CLE", "SPA", "CME", "CIR", "STA 301", "LDA 300", "CIR", "STA 300"]
for v in [0, 1, -1, 0x10000, -0x10000, 0x18000, -7, 7, 0x7FFFFFFF, -0x80000000]:
    u = twos(v); h, l = u >> 16, u & 0xFFFF
    for e in (0, 1):
        assert two(left, h, l, e) == twos(u << 1) and two(lsr, h, l, e) == u >> 1 and two(asr32, h, l, e) == twos(v >> 1)
assert Q["C04-Q5"]["correctId"] == "b"; seen.add("C04-Q5")
txt("C04-Q6", two(lsr, 1, 0) & 0xFFFF)

# C05
loop = """ORG 100
LDA ADR
STA PTR
LDA M10
STA CNT
LOOP, LDA PTR I
CMA
INC
STA PTR I
ISZ PTR
ISZ CNT
BUN LOOP
HLT
ADR, HEX 300
PTR, HEX 0
M10, DEC -10
CNT, HEX 0"""
arr = {0x300 + i: v for i, v in enumerate([5, -5, 0, 1, -1, 7, -7, 32767, 100, -100])}
r = run_basic(loop, arr)
assert all(r["mem"][a] == W(-v) for a, v in arr.items())
body = sum(1 for t in r["trace"] if t[1] >> 12 == 0xA); num("C05-Q1", body)
txt("C05-Q2", W(-10))
r2 = run(["LDA 200 I", "HLT"], {0x200: 0x300, 0x300: 7}); assert int(opt("C05-Q3").strip("`"), 16) == r2["ac"]
r3 = run_basic(loop.replace("ISZ PTR\n", ""), arr)
assert all(r3["mem"][a] == W(v) for a, v in arr.items()) and r3["n"] < 1000 and opt("C05-Q4") and Q["C05-Q4"]["correctId"] == "b"
lines = step("C05-Q5")["lines"]
def neg_body(ls): return run_basic("\n".join(loop.split("\n")[:5] + ls + loop.split("\n")[-4:]), arr, limit=2000)
r = neg_body(lines); assert all(r["mem"][a] == W(-v) for a, v in arr.items()) and r["n"] < 2000
swapped = lines[:4] + [lines[5], lines[4]] + lines[6:]
r = neg_body(swapped); assert not (all(r["mem"][a] == W(-v) for a, v in arr.items()) and r["n"] < 2000)
# sum of an array, as stated in the lesson
p = loop.replace("LOOP, LDA PTR I\nCMA\nINC\nSTA PTR I", "CLA\nLOOP, ADD PTR I")
assert run_basic(p, arr)["ac"] == W(sum(arr.values()))

# C06
assert {k: v for k, v in CYC.items()} == {0: 6, 1: 6, 2: 6, 3: 5, 4: 5, 5: 6, 6: 7}
num("C06-Q1", run(["LDA 200", "ADD 201", "STA 202", "HLT"])["cycles"])
seg = Q["C06-Q2"]
good = next(o for o in seg["options"] if o["id"] == seg["correctId"])["value"]
def ok_irq(v):
    ien, fine = 1, True
    for m in v.strip("`").split(", "):
        if m == "IOF": ien = 0
        elif m == "ION": ien = 1
        elif m.startswith("STA"): fine &= ien == 0
        else: fine &= ien == 1
    return fine and ien == 1
assert [o["id"] for o in seg["options"] if ok_irq(o["value"])] == [seg["correctId"]]; seen.add("C06-Q2")
for qid, vals in (("C06-Q3", [-1, -7, -32767]), ("C06-Q4", [0])):
    prog = step(qid)["prompt"].split("```")[1]
    for a in vals:
        r = run_basic("ORG 100\n" + prog, {0x300: a}); assert r["mem"][0x301] == W(abs(a)); num(qid, r["cycles"])
    for a in (1, 7):
        r = run_basic("ORG 100\n" + prog, {0x300: a}); assert r["mem"][0x301] == a and r["cycles"] == 36
r = run_basic(loop, arr); setup = 6 + 5 + 6 + 5
num("C06-Q5", r["cycles"] - setup - 4)
assert opt("C06-Q6") and run(["LDA 300 I", "HLT"])["cycles"] == run(["LDA 300", "HLT"])["cycles"] == 10

# C07: micro-operations that touch memory, per instruction
def accesses(op, ind):
    rd = 1 + (1 if ind and op != 7 else 0) + (1 if op in (0, 1, 2, 6) else 0)
    wr = 1 if op in (3, 5, 6) else 0
    return rd, wr
READ = lambda R, D, I, T: (not R and T == 1) or (D != 7 and I and T == 3) or (D in (0, 1, 2, 6) and T == 4)
WRITE = lambda R, D, I, T: (R and T == 1) or (D in (3, 5) and T == 4) or (D == 6 and T == 6)
for op in range(7):
    for ind in (0, 1):
        assert (sum(READ(0, op, ind, t) for t in range(7)), sum(WRITE(0, op, ind, t) for t in range(7))) == accesses(op, ind)
assert opt("C07-Q1") == "`D7'IT3`" and opt("C07-Q2") == "`AND, ADD, LDA, ISZ`" and opt("C07-Q3") == "(D3+D5)T4"
num("C07-Q4", sum(accesses(6, 1))); num("C07-Q5", sum(accesses(3, 0)))
assert WRITE(0, 5, 0, 4) and not READ(0, 5, 0, 4) and Q["C07-Q6"]["correctId"] == "b"; seen.add("C07-Q6")
assert seen >= set(Q), sorted(set(Q) - seen)

# C08: bank programs on positive, negative and zero inputs
bank = {q["id"]: q for q in json.loads((ROOT / "questions.json").read_text(encoding="utf-8"))["questions"]}
boss = [q["bankId"] for q in L["C08"]["questions"]]
assert 4 <= len(boss) <= 5 and all(b in bank for b in boss)
code = lambda b: bank[b]["solution"].split("```")[1].split("\n", 1)[1]
for a in VALS:
    r = run_basic(code("16B-A-Q3a"), {0x300: a}, e=1); assert r["mem"][0x300] == W(a >> 1), ("16B", a)
r = run_basic("\n".join(x[4:] if x[:3] in ("100", "101", "102", "103", "104", "105", "106", "107", "108", "109", "10A", "10B", "200", "201", "202", "203") else x
                        for x in code("20A-A-Q4a").split("\n")), arr)
assert all(r["mem"][a] == W(-v) for a, v in arr.items())
for a in SMALL:
    for b in SMALL:
        r = run_basic(code("25A-A-Q1a"), {0x300: a, 0x301: b})
        assert r["mem"][0x302] == abs(a - b) and r["cycles"] == (49 if a < b else 46) and r["ien"] == 1, ("25A", a, b)
        r = run_basic(code("26A-A-Q2a"), {0x300: a, 0x301: b})
        assert r["mem"][0x303] == (abs(a + b) + 1) // 2 and r["ien"] == 1, ("26A", a, b)
print("basicprog OK: levels", len(L), "questions", sum(len(l["questions"]) for l in L.values()), "boss", " ".join(boss))
