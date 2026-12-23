"""Checks every stored answer and lesson number of courses/cache against archlib."""
import json, math, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "tools", "verify"))
from archlib import Cache

data = json.loads(subprocess.check_output(["node", os.path.join(ROOT, "tools", "course_load.js")]).decode("utf-8"))
levels = {x["level"]["id"]: x["level"] for x in data["levels"] if x["courseId"] == "cache"}
assert not data["errors"] or not any("cache" in e for e in data["errors"]), data["errors"]
Q = {q["id"]: q for l in levels.values() for q in l["questions"] if "id" in q}
done = set()

def num(i, v):
    s = Q[i]["step"]; assert abs(s["answer"] - v) <= s.get("tol", 0) + 1e-9, (i, v, s["answer"]); done.add(i)
def text(i, v):
    assert v.lower() in Q[i]["step"]["accept"], (i, v); done.add(i)
def opt(i, *needles):
    q = Q[i]; val = {o["id"]: o["value"] for o in q["options"]}[q["correctId"]]
    for n in needles: assert n in val, (i, n, val)
    done.add(i)
def order(i, *keys):
    lines = Q[i]["step"]["lines"]; assert len(lines) == len(keys)
    for k, l in zip(keys, lines): assert k in l, (i, k, l)
    done.add(i)
def run(c, addrs):
    for a in addrs: c.access(a)
    return c
def pct(c): return round(100 * c.rate, 2)
def lru(c): return {x["tag"]: x["lru"] for x in c.table()}

# C01
assert pct(run(Cache(64, 8, 1), range(0x40, 0x48))) == 87.5
opt("C01-Q1", "כל הבלוק"); num("C01-Q2", 100 * (20 - 3) / 20); num("C01-Q3", 0.9 * 1 + 0.1 * 15); opt("C01-Q4", "לוקאליות במרחב")
num("C01-Q5", pct(run(Cache(64, 16, None), range(0x100, 0x120, 4))))
# C02
c = Cache(1024, 32, 2); assert (c.off, c.sets, c.idx, c.tagbits) == (5, 16, 4, 23)
num("C02-Q1", Cache(1024, 16, 1).nblocks); num("C02-Q2", Cache(1024, 16, 4).sets); num("C02-Q3", Cache(2048, 32, 2).tagbits)
assert [Cache(512, 16, w).tagbits for w in (4, 1, None)] == [25, 23, 28]
opt("C02-Q4", "25"); num("C02-Q5", Cache(512, 16, None).tagbits)
order("C02-Q6", "גודל ה-Cache", "מספר ה-sets", "log_2", "מחסרים")
# C03
c = Cache(256, 8, 2); tag, st, _ = c.split(0x4E44); run(c, [0x4E44])
assert (0x4E44 // 8, st, tag, c.sets, c.table()[0]["block"]) == (2504, 8, 0x9C, 16, 16)
assert 0x4DA == 1242
c = run(Cache(512, 16, 1), [0x4DA4]); num("C03-Q1", c.table()[0]["block"])
c = run(Cache(512, 16, 4), [0x4DA4]); num("C03-Q2", c.split(0x4DA4)[1]); num("C03-Q3", c.table()[0]["block"])
c = run(Cache(512, 16, 2), [0x4E56]); opt("C03-Q4", f"set {c.table()[0]['set']}, block {c.table()[0]['block']}")
text("C03-Q5", "%x" % Cache(512, 16, 4).split(0x4E56)[0])
c = run(Cache(512, 16, None), [0x4E56]); opt("C03-Q6", f"לבלוק {c.table()[0]['block']}", "`%XH`" % c.table()[0]["tag"])
# C04 : counters of one 4-way set, blocks 16 bytes, fully associative
def setup():
    c = Cache(64, 16, 4); c.lines[0] = [{"tag": t, "lru": r, "dirty": False, "base": 0} for t, r in ((0, 2), (1, 0), (2, 3), (3, 1))]; return c
c = setup(); c.access(4 * 16); names = {0: "A", 1: "B", 2: "C", 3: "D", 4: "E"}
assert 2 not in lru(c); opt("C04-Q1", "C")
opt("C04-Q2", *[f"{names[t]}={r}" for t, r in lru(c).items()])
c = setup(); c.access(0); opt("C04-Q3", *[f"{names[t]}={r}" for t, r in lru(c).items()])
c = Cache(64, 16, None); hist = []
for k in "ABCA":
    c.access("ABC".index(k) * 16); hist.append(tuple(lru(c).get(i) for i in range(3)))
assert hist == [(0, None, None), (1, 0, None), (2, 1, 0), (0, 2, 1)]
num("C04-Q4", run(Cache(64, 16, None), [b * 16 for b in (1, 2, 3, 4, 1, 5, 2)]).misses)
c = run(Cache(64, 8, 2), [0x00, 0x20, 0x00, 0x40, 0x20]); assert {x[2] for x in c.log} == {0}; num("C04-Q5", pct(c))
order("C04-Q6", "אין התאמה", "בוחרים", "מביאים", "מאפסים")
# C05
c = run(Cache(64, 16, None), [0x100C + 4 * i for i in [0, 1] + [2, 3, 4] * 4]); assert (c.hits + c.misses, c.misses, round(100 * c.rate, 1)) == (14, 2, 85.7)
addr = [0x3008 + 4 * i for i in range(9)]; trace = addr[:3] + addr[3:] * 8
c = run(Cache(512, 16, 4), trace)
text("C05-Q1", "%X" % addr[4]); num("C05-Q2", len({a // 16 for a in addr}))
blk = next(x[3] for x in c.log if x[0] == 0x3020); opt("C05-Q3", f"set {c.split(0x3020)[1]}, block {blk}")
assert [a // 16 for a in addr] == [0x300] * 2 + [0x301] * 4 + [0x302] * 3
num("C05-Q4", len(trace)); assert c.misses == 3; num("C05-Q5", pct(c))
# C06
c = run(Cache(256, 64, None), [0x3030 + 4 * i for i in range(40)]); assert (c.misses, pct(c)) == (4, 90.0)
c = run(Cache(1024, 32, 1), [0x1000 + 4 * i for i in range(60)]); num("C06-Q1", c.misses); num("C06-Q2", pct(c))
num("C06-Q3", sum(1 for i in range(40) if (0x2010 + 4 * i) // 64 == 0x2010 // 64))
num("C06-Q4", run(Cache(1024, 64, 1), [0x2010 + 4 * i for i in range(40)]).misses)
c = Cache(512, 16, 1)
for i in range(20): c.access(0x800 + 4 * i); c.access(0x800 + 4 * i, True)
assert (c.hits + c.misses, c.misses, pct(c)) == (40, 5, 87.5); opt("C06-Q5", "87.5%")
assert (100 * 15 / 20, 100 * 20 / 40) == (75, 50)  # reads only; every read misses and every write hits
base = 0x20155020; c = run(Cache(256, 32, 2), [base + 4 * i for i in range(100)])
b = next(x for x in c.table() if x["set"] == 1 and x["lru"] == 1)
num("C06-Q6", (((b["tag"] << c.off + c.idx) | (1 << c.off)) - base) // 4)
# C07
def writes(c, ops):
    n = 0
    for a, w in ops:
        tag, st, _ = c.split(a); L = c.lines[st]
        if not any(x and x["tag"] == tag for x in L) and all(L):
            n += max(L, key=lambda x: x["lru"])["dirty"]
        c.access(a, w); n += w and c.policy == "through"
    return n
opt("C07-Q1", "כשמפנים")
num("C07-Q2", writes(Cache(64, 16, 1, "through"), [(0, True)] * 10))
assert writes(Cache(64, 16, 1), [(0, True)] * 5 + [(64, False)]) == 1 and writes(Cache(64, 16, 1, "through"), [(0, True)] * 5) == 5
num("C07-Q3", writes(Cache(64, 16, 1), [(0, True), (64, False), (0, False)]))
opt("C07-Q4", "LRU של %d" % math.log2(4), "Dirty", "TAG", "Valid"); num("C07-Q5", 1 + 1 + math.log2(8))

assert done == {i for i in Q}, set(Q) - done
boss = [q["bankId"] for q in levels["C08"]["questions"]]
bank = {q["id"]: q for q in json.load(open(os.path.join(ROOT, "questions.json"), encoding="utf-8"))["questions"]}
assert all(bank[i]["topic"] == "cache" and bank[i]["source"] != "sample" for i in boss)
# boss results as printed in the bank solutions
def hr(c, seq): return pct(run(c, seq))
assert hr(Cache(64, 8, 2), [int(x, 16) for x in "5400 5404 540C 5408 54F4 54F0 5402 5404 5418 541C 540C".split()][::-1]) == 63.64
assert hr(Cache(512, 16, 4), [0x2028 + 4 * i for i in [0, 1] + list(range(2, 11)) * 10]) == 95.65
assert hr(Cache(512, 64, 4), [0x20255050 + 4 * i for i in range(100)]) == 93.0
assert hr(Cache(1024, 128, 4), [0x10203040 + 4 * i for i in range(120)]) == 95.83
assert hr(Cache(1024, 16, 4), [0x40266204] + [0x40266208 + 4 * i for i in range(10) for _ in "rw"]) == 85.71
print("OK: %d own answers, %d boss ids, %d levels" % (len(done), len(boss), len(levels)))
