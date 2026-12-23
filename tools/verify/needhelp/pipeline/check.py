"""Checks every stored answer and lesson number of the guided course `pipeline`."""
import json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "tools" / "verify"))
from archlib import mips_parse, pipeline, run_mips, word

L = {x["level"]["id"]: x["level"] for x in json.loads(subprocess.run(
    ["node", str(ROOT / "tools" / "course_load.js")], capture_output=True, encoding="utf-8", check=True,
    cwd=ROOT).stdout)["levels"] if x["courseId"] == "pipeline"}
def plain(x):  # rich text writes \$ for a literal dollar
    if isinstance(x, str): return x.replace("\\$", "$")
    if isinstance(x, list): return [plain(y) for y in x]
    return {k: plain(v) for k, v in x.items()} if isinstance(x, dict) else x

L = plain(L)
Q = {q["id"]: q for l in L.values() for q in l["questions"] if "id" in q}
seen = set()

def step(i, v):
    s = Q[i]["step"]
    seen.add(i)
    if s["type"] == "numeric": assert abs(s["answer"] - v) <= s.get("tol", 0), (i, v)
    elif s["type"] == "text": assert v in s["accept"], (i, v)
    else: assert next(o["value"] for o in s["options"] if o["id"] == s["correctId"]) == v, (i, v)

def mcq(i, v):
    q = Q[i]
    seen.add(i)
    got = next(o["value"] for o in q["options"] if o["id"] == q["correctId"])
    assert got == v, (i, got, v)

def strip(t): return re.sub(r"(?m)^\d+\s+", "", t)

def code(i):
    """The fenced program inside a question."""
    q = Q[i]
    t = q["step"]["prompt"] if "step" in q else q["question"]
    return strip(t.split("```asm\n")[1].split("\n```")[0])

def pre(level, k=0):
    h = re.findall(r"<pre>(.*?)</pre>", L[level]["lesson"]["html"], re.S)[k]
    return re.sub(r"(?m)^\d+\s+", "", h.replace("&#36;", "$").replace("-&gt;", "->"))

def run(src, data=None, sym=None):
    sym = sym or {}
    return run_mips(src, sym, data or {})

def words(a, vals): return {a + 4 * i + b: v >> 8 * b & 255 for i, v in enumerate(vals) for b in range(4)}

def chart(src, order=None, predict=True):
    ins = mips_parse(src)[0]
    return pipeline(ins, order, predict=predict)

def clocks(src, order=None): return chart(src, order)[-1]["W"]
def E(src): return [r["E"] for r in chart(src)]
def stalls(src): return clocks(src) - (len(mips_parse(src)[0]) + 4)

# ---- C01
r = run(code("C01-Q1"), words(0x100, [7, 0]), {"x": 0x100, "y": 0x104})
# lw/sw by label: the symbol is the address
step("C01-Q1", word(r["mem"], 0x104))
mcq("C01-Q2", "שמה ב-`$t1` את הכתובת של `vec`")
assert run("la $t1, vec", sym={"vec": 0x1000})["regs"]["t1"] == 0x1000
r = run(code("C01-Q3"), words(0x1000, [5, 8, 2]), {"vec": 0x1000}); step("C01-Q3", r["regs"]["t3"])
mcq("C01-Q4", "`0x%04X`" % (0x1000 + 4 * 2))
s = Q["C01-Q5"]["step"]
for o in s["options"]:
    src = "\n".join(s["lines"][:3] + [o["value"]])
    ok = word(run(src, words(0x100, [41]), {"x": 0x100})["mem"], 0x100) == 42
    assert ok == (o["id"] == s["correctId"]), o
step("C01-Q5", "sw   $t0, 0($t1)")
r = run(pre("C01"), words(0x100, [10, 20]), {"vec": 0x100})
assert [word(r["mem"], 0x100), word(r["mem"], 0x104)] == [21, 20] and r["regs"]["t0"] == 21

# ---- C02
r = run(pre("C02"), words(0x100, [2, 4, 6]), {"vec": 0x100})
assert r["regs"]["t3"] == 12 and len(r["order"]) == 18
P = code("C02-Q1")
r = run(P, words(0x100, [3, 1, 4, 1, 5]), {"vec": 0x100, "sum": 0x200})
step("C02-Q1", word(r["mem"], 0x200))
bne = [i for i, x in enumerate(r["ins"]) if x[0] == "bne"][0]
step("C02-Q2", sum(1 for a, b in zip(r["order"], r["order"][1:]) if a == bne and b != bne + 1))
step("C02-Q3", len(r["order"]))
r = run(code("C02-Q4"), words(0x100, [10] * 4), {"vec": 0x100}); step("C02-Q4", word(r["mem"], 0x10C))
mcq("C02-Q5", "הכתובת מתקדמת בבית אחד בלבד, זו לא תחילת מילה והטעינה שגויה")
assert (0x100 + 1) % 4 != 0
step("C02-Q6", "0x%04x" % (0x2000 + 5 * 4))

# ---- C03 (independent instructions)
def ind(n): return "\n".join("addi $t%d, $zero, 1" % (i % 8) for i in range(n))
for n in (6, 8, 16, 20): assert clocks(ind(n)) == n + 4
assert [(x["F"], x["W"]) for x in chart(ind(3))] == [(1, 5), (2, 6), (3, 7)]
assert clocks(ind(6)) * 10 / 5 == 20 and 6 * 10 / 20 == 3
seen.add("C03-Q1")
assert Q["C03-Q1"]["step"]["lines"][0].startswith("שליפת") and len(Q["C03-Q1"]["step"]["lines"]) == 5
step("C03-Q2", clocks(ind(8)))
step("C03-Q3", clocks(ind(16)) * 10 // 5)
step("C03-Q4", 16 * 10 / 40)
mcq("C03-Q5", "`%dns`" % (clocks(ind(16)) * max([2, 2, 3, 2, 1])))
assert sum([2, 2, 3, 2, 1]) == 10
n = 10 ** 9; assert round(5 * n / (n + 4), 6) == 5; mcq("C03-Q6", "`5`")

# ---- C04
assert stalls("add $t0, $t1, $t2\nadd $t3, $t0, $t0") == 2
assert stalls("add $t0, $t1, $t2\nnop\nadd $t3, $t0, $t0") == 1
assert stalls("add $t0, $t1, $t2\nnop\nnop\nadd $t3, $t0, $t0") == 0
assert stalls(pre("C04")) == 4
from archlib import rw
w, rd = rw(mips_parse("sw $t0, 0($t1)")[0][0]); assert w is None and rd == {"t0", "t1"}
mcq("C04-Q1", "קוראת את `$t0` ואת `$t1` ולא כותבת שום אוגר")
ins = mips_parse(code("C04-Q2"))[0]
assert {k + 1 for k in range(2) if rw(ins[k])[0] in rw(ins[2])[1]} == {1, 2}
mcq("C04-Q2", "בהוראה 1 דרך `$t0` ובהוראה 2 דרך `$t2`")
step("C04-Q3", stalls("lw $t0, 0($t1)\nadd $t2, $t0, $t3"))
step("C04-Q4", stalls(code("C04-Q4")))
ins = mips_parse(code("C04-Q5"))[0]; pairs = set()
for j, x in enumerate(ins):
    for reg in rw(x)[1]:
        k = next((k for k in range(j - 1, -1, -1) if rw(ins[k])[0] == reg), None)
        if k is not None and j - k <= 2: pairs.add((k, j))
step("C04-Q5", len(pairs))

# ---- C05
assert E("add $t0, $t1, $t2\nsub $t3, $t0, $t4") == [3, 6] and clocks("add $t0, $t1, $t2\nsub $t3, $t0, $t4") == 8
A = code("C05-Q1")
step("C05-Q1", E(A)[1]); step("C05-Q2", chart(A)[2]["D"]); step("C05-Q3", clocks(A)); assert E(A) == [3, 6, 9] and stalls(A) == 4
assert chart(A)[2]["F"] == 3
assert E(code("C05-Q4")) == [3, 4, 6]; mcq("C05-Q4", "`%d`" % clocks(code("C05-Q4")))
assert E(code("C05-Q5")) == [3, 4, 6, 7, 9]; step("C05-Q5", clocks(code("C05-Q5")))
t = chart("lw $t0, 0($t1)\nadd $t2, $t0, $t3")[1]
mcq("C05-Q6", "F={F}, D={D}, E={E}, M={M}, W={W}".format(**t))

# ---- C06
before = "lw $t0, 0($t1)\nadd $t2, $t0, $t3\naddi $t4, $t4, 1\naddi $t5, $t5, 1"
after = "lw $t0, 0($t1)\naddi $t4, $t4, 1\naddi $t5, $t5, 1\nadd $t2, $t0, $t3"
assert E(before) == [3, 6, 7, 8] and clocks(before) == 10 and E(after) == [3, 4, 5, 6] and clocks(after) == 8
B = code("C06-Q1"); lines = B.splitlines()
step("C06-Q1", clocks(B))
def state(src):
    r = run_mips(src, {}, words(0x100, [7, 9]))
    return r["regs"], r["mem"]
def init(src): return "li $t1, 0x100\nli $t5, 3\nli $t0, 1000\n" + src
good = []
for o in Q["C06-Q2"]["options"]:
    src = "\n".join(lines[int(k) - 1] for k in re.findall(r"\d", o["value"]))
    good.append((state(init(src)) == state(init(B)), clocks(src), o["value"]))
best = min(c for ok, c, _ in good if ok)
assert [v for ok, c, v in good if ok and c == best] == ["`1, 3, 4, 2`"] and best == 8
mcq("C06-Q2", "`1, 3, 4, 2`")
step("C06-Q3", clocks(B) - best)
s = Q["C06-Q4"]["step"]
def mem_of(src): return run_mips("li $t1, 0x100\n" + src, {}, words(0x100, [7, 9]))["mem"]
ref = mem_of("lw $t0, 0($t1)\naddi $t0, $t0, 1\nsw $t0, 0($t1)\naddi $t1, $t1, 4")
for o in s["options"]:
    assert (mem_of("\n".join(s["lines"][:3] + [o["value"]])) == ref) == (o["id"] == s["correctId"]), o
step("C06-Q4", "sw   $t0, -4($t1)")
C = code("C06-Q5").splitlines(); moved = [C[0], C[2], C[1], C[3]]
pre5 = "li $t1, 0x100\nli $t3, 5\n"
assert run_mips(pre5 + "\n".join(C), {}, words(0x100, [7]))["mem"] != run_mips(pre5 + "\n".join(moved), {}, words(0x100, [7]))["mem"]
mcq("C06-Q5", "אסור: ה-`addu` תקרא את הערך החדש של `$t3` והתוצאה תשתנה")

# ---- C07
br = chart("bne $t0, $zero, x\naddi $t1, $t1, 1\nx: nop", [0, 1], predict=False)
assert br[0]["E"] == 3 and br[1]["F"] == 4 and br[1]["F"] - 2 == 2
PEN = 2
t = pre("C07").splitlines()                       # the drawn chart sits on the clock grid
assert [t[0][t[1].index("F") + 3 * k] for k in range(8)] == list("12345678")
assert t[0][t[2].index("F")] == "4" and t[0][t[2].index("W")] == "8"
mcq("C07-Q1", "`F`, שליפת ההוראה")
step("C07-Q2", clocks(ind(10)) + 20)
def wrong(n, guess_taken): return sum((i < n - 1) != guess_taken for i in range(n))
assert wrong(4, True) * PEN == 2 and wrong(4, False) * PEN == 6 and 4 * PEN == 8
step("C07-Q3", wrong(10, True))
mcq("C07-Q4", "`%d`" % (wrong(10, False) * PEN))
# stated as free of data stalls: count instructions, ideal time, one mispredicted exit
step("C07-Q5", clocks(ind(2 + 5 * 10 + 1)) + wrong(10, True) * PEN)

# ---- numbers inside the bank questions of the boss level
assert 24 * 1 / 5 + 1 == 29 / 5 and 29 / 5 < 25 / 4
boss = [q["bankId"] for q in L["C08"]["questions"]]
assert boss == ["17B-A-Q2b", "20A-A-Q3c", "25A-A-Q1b", "26A-A-Q3c", "26A-B-Q2c"]
loop = ["lw $t0, 4($sp)", "addi $sp, $sp, -4", "sub $a0, $a0, $a1", "and $t2, $t2, $t1", "addi $t4, $t4, -1",
        "or $s0, $s0, $t0", "addi $sp, $sp, -4", "addi $t1, $t1, 4", "bne $t4, $zero, Loop1"]
p20 = "lw $t4, val1\nla $t1, vec2\nLoop1:\n" + "\n".join(loop)
ins = mips_parse(p20)[0]
order = [0, 1] + list(range(2, 11)) * 10
assert len(order) == 92 and pipeline(ins, order)[-1]["W"] == 96 and 96 / 5 == 19.2
p25 = "la $t3, vec\nlw $t0, 0($t3)\nlw $t1, 4($t3)\nsub $t2, $t1, $t0\nbgez $t2, xx\nsub $t2, $t0, $t1\nxx: sw $t2, 8($t3)"
# by data dependencies alone (the bank note): 16 / 21
assert pipeline(mips_parse(p25)[0], [0, 1, 2, 3, 4, 6])[-1]["W"] == 16
i25 = mips_parse(p25)[0]
assert pipeline(i25[:5] + i25[5:], None, predict=False)[-1]["W"] == 21
body = "lw $t0, 0($t1)\naddi $t3, $t3, 1\naddu $t0, $t0, $t3\nsw $t0, 0($t1)\naddi $t1, $t1, 4\naddi $t4, $t4, -1\nbne $t4, $zero, Loop1\nlw $t0, 0($t1)"
p26a = "la $t1, vec\nadd $t3, $zero, $zero\nlw $t4, cnt\nLoop1:\n" + body
assert clocks(p26a) == 21
p26b = "lw $t4, cnt\nla $t1, vec1\nadd $t3, $t4, $zero\nLoop1:\nlw $t0, 0($t1)\naddi $t4, $t4, -1\naddi $t3, $t3, 1\naddu $t0, $t0, $t3\nsw $t0, 0($t1)\naddi $t1, $t1, 4\nbne $t4, $zero, Loop1\nlw $t0, 0($t1)"
assert clocks(p26b) == 21
assert seen == set(Q), set(Q) - seen
print("OK pipeline: %d authored questions, %d boss" % (len(Q), len(boss)))
