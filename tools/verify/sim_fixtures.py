"""Random cases for the simulators, answered by archlib. Prints one ASCII JSON document; read by sim_parity.js.
Run: PYTHONUTF8=1 py tools/verify/sim_fixtures.py [seed]"""
import json
import random
import sys
import archlib as L

R = random.Random(int(sys.argv[1]) if len(sys.argv) > 1 else 50229)
pick, ri = R.choice, R.randint

# ---------- basic computer ----------
def basic_case(name, src, **kw):
    data = kw.pop("data", None) or {}
    r = L.run_basic(src, data, **kw)
    if r["pc"] > 0xFFF or any(k > 0xFFF for k in r["mem"]): return None      # archlib does not wrap PC after a skip/BSA at FFF
    mem, labels, start = L.assemble(src)
    return {"name": name, "src": src, "data": data, "opts": kw, "asm": mem, "labels": labels, "start": start,
            "want": {k: r[k] for k in ("mem", "ac", "e", "pc", "ien", "cycles", "n", "outr", "trace")}}
def rand_basic(k):
    n = ri(4, 22); base = pick([0, 0x10, 0x100, 0x2F0]); names = [f"L{i}" for i in range(n)]; vals = [f"V{i}" for i in range(5)]
    ptrs = ["P0", "P1"]; out = [f"ORG {base:X}" + pick(["", "H"])] if base or R.random() < .5 else []
    case = lambda s: s.lower() if R.random() < .3 else s
    for i in range(n):
        x = R.random()
        if x < .42: s = pick([o for o in L.RRI if o != "HLT"])
        elif x < .8:
            s = pick(["AND", "ADD", "LDA", "STA", "ISZ"]); y = R.random()
            s += " " + (pick(ptrs) + " I" if y < .35 else pick(vals) if y < .85 else f"{0x400 + ri(0, 9):X}" + pick(["", "H", " I"]))
        elif x < .95: s = pick(["BUN", "BUN", "BSA"]) + " " + pick(names) + pick(["", "", "", " I"])
        else: s = "HLT"
        out.append(case(f"{names[i]}{pick([',', ':', ' ,'])} {s}") + pick(["", "", "  / note", " ; HLT"]))
        if R.random() < .1: out.append(pick(["", "   ", "/ comment only"]))
    if R.random() < .85: out.append("HLT")
    if R.random() < .3: out.append("ORG 3A0")
    for v in vals: out.append(f"{v}, " + pick([f"DEC {ri(-32768, 32767)}", f"HEX {ri(0, 65535):X}", f"DEC {ri(-4, 4)}"]))
    for p in ptrs: out.append(f"{p}, HEX {0x400 + ri(0, 9):X}")
    if R.random() < .3: out += ["END", "NOT CODE AT ALL"]
    src = "\n".join(out); kw = {"limit": pick([40, 300, 1000]), "ac": ri(0, 65535), "e": ri(0, 1), "inpr": ri(0, 255), "fgi": ri(0, 1)}
    if R.random() < .2: kw["stop"] = base + ri(1, n)
    return basic_case(f"rand {k}", src, data={0x400 + i: ri(-32768, 65535) for i in range(10) if R.random() < .8}, **kw)
P = """ORG 100
ION
LDA 301
CMA
INC
ADD 300
SNA
BUN 109
CMA
INC
IOF
STA 302
ION"""
basic = [basic_case(f"25A-A Q1a {a},{c}", P, data={0x300: a, 0x301: c}, stop=0x10C) for a, c in ((5, 9), (9, 5), (4, 4))]
k = 0
while len(basic) < 403:
    c = rand_basic(k); k += 1
    if c: basic.append(c)

# ---------- cache ----------
def cache_case(name, size, block, ways, acc, policy="back", bits=32, loop=None):
    c = L.Cache(size, block, ways, policy, bits)
    for a, w in acc: c.access(a, w)
    return {"name": name, "cfg": [size, block, ways, policy, bits], "acc": None if loop else acc, "loop": loop, "n": len(acc),
            "want": {"split": [c.tagbits, c.idx, c.off], "hits": c.hits, "misses": c.misses, "rate": c.rate, "log": c.log, "table": c.table()}}
def geometry():
    while True:
        size = 1 << ri(4, 14); block = 1 << ri(2, 8); ways = pick([1, 2, 4, 8, 16, None])
        if block <= size and (ways or 1) * block <= size: return size, block, ways
def rand_cache(k):
    size, block, ways = geometry(); bits = pick([16, 24, 32, 32]); top = (1 << bits) - 1
    pool = [ri(0, top) for _ in range(ri(1, 4))]; acc = []
    for _ in range(ri(5, 90)):
        a = pick(pool) + pick([0, 4, block, size, size // 2, ri(0, 3 * size), ri(0, 4 * block)]) if R.random() < .85 else ri(0, top)
        a &= top; acc.append((a, R.random() < .35))
        if R.random() < .2: pool.append(a)
    return cache_case(f"rand {k}", size, block, ways, acc, pick(["back", "through"]), bits)
def loop_src(before, length, it):
    """before >= 1, length >= 2: a real MIPS loop, so run_mips supplies the fetch addresses"""
    return "\n".join([f"li $t4, {it}"] + ["nop"] * (before - 1) + ["Loop: addi $t4, $t4, -1"] + ["nop"] * (length - 2) + ["bne $t4, $zero, Loop"])
def rand_loop(k):
    size, block, ways = geometry(); b, n, it, base = ri(1, 12), ri(2, 40), ri(1, 12), ri(0, 0x3FFFFF00) * 4
    code = L.run_mips(loop_src(b, n, it), base=base)["code"]
    return cache_case(f"loop {k}", size, block, ways, [(a, False) for a in code], loop=[base, b, n, it])
M = """lw $t4, cnt
la $t1, vec
add $t3, $zero, $zero
Loop1: lw $t0, 0($t1)
addi $t3, $t3, 1
addu $t0, $t0, $t3
sw $t0, 0($t1)
addi $t1, $t1, 4
addi $t4, $t4, -1
bne $t4, $zero, Loop1"""
code = L.run_mips(M, {"cnt": 0x1000, "vec": 0x1004}, {0x1000: 10}, base=0x08202028)["code"]
dat = L.run_mips(M.replace("add $t3, $zero, $zero", "add $t3, $t4, $zero"), {"cnt": 0x40266204, "vec": 0x40266208}, {0x40266204: 10})["data"]
cache = [cache_case("26A-A Q3b", 1024, 16, 4, [(a, False) for a in code], loop=[0x08202028, 3, 7, 10]), cache_case("26A-B Q2a", 1024, 16, 4, dat)]
cache += [rand_cache(k) for k in range(300)] + [rand_loop(k) for k in range(120)]

# ---------- pipeline ----------
def pipe_case(name, src, predict, forward, taken=None, order=None):
    ins, lab = L.mips_parse(src); order = order or list(range(len(ins))); rows = L.pipeline(ins, order, predict, forward)
    by, last = [], {}                                         # the producers each data stall must name: [[register, executed index]...]
    for n, (k, r) in enumerate(zip(order, rows)):
        dst, src_r = L.rw(ins[k])
        if forward: at = lambda j: rows[j]["M" if ins[order[j]][0] in ("lw", "lh", "lhu", "lb", "lbu") else "E"] + 1
        else: at = lambda j: rows[j]["W"] + 1
        by.append(sorted([x, last[x]] for x in src_r if x in last and at(last[x]) > r["D"] + 1))
        if dst: last[dst] = n
    return {"name": name, "src": src, "predict": predict, "forward": forward, "taken": taken or {}, "order": order, "rows": rows, "by": by,
            "ins": [[*(lambda d, s: (d, sorted(s)))(*L.rw(i))] for i in ins], "labels": lab}
REG = ["$t0", "$t1", "$t2", "$t3", "$s0", "$zero"]
def rand_ins():
    r = lambda: pick(REG); x = R.random(); m = f"{4 * ri(0, 9)}({r()})"
    if x < .4: return f"{pick(['add', 'addu', 'sub', 'subu', 'and', 'or', 'xor', 'nor', 'slt', 'sltu', 'mul', 'sllv'])} {r()}, {r()}, {r()}"
    if x < .55: return f"{pick(['addi', 'addiu', 'andi', 'ori', 'slti', 'sll', 'srl', 'sra'])} {r()}, {r()}, {ri(0, 31)}"
    if x < .7: return f"{pick(['lw', 'lw', 'lh', 'lbu', 'lb'])} {r()}, {m}"
    if x < .8: return f"{pick(['sw', 'sh', 'sb'])} {r()}, {m}"
    if x < .86: return pick([f"mult {r()}, {r()}", f"mflo {r()}", f"mfhi {r()}"])
    if x < .95: return pick([f"li {r()}, {ri(0, 99)}", f"la {r()}, vec", f"lui {r()}, 16", f"move {r()}, {r()}"])
    return "nop"
def rand_pipe(k):
    """forward branches: the condition is a constant, so run_mips and `taken` agree by construction"""
    n = ri(3, 18); lines, taken = [], {}
    for i in range(n):
        s = rand_ins()
        if i < n - 1 and R.random() < .2:
            y = R.random(); t = f"X{ri(i + 1, n - 1)}"
            if y < .4: s = f"beq $zero, $zero, {t}"; taken[i] = 1
            elif y < .7: s = f"bne $zero, $zero, {t}"
            elif y < .85: s = f"bltz $zero, {t}"
            else: s = f"{pick(['j', 'b'])} {t}"
        lines.append(f"X{i}: {s}" + pick(["", "", "  # note"]))
    src = "\n".join(lines); order = L.run_mips(src, {"vec": 0x1000})["order"]
    return pipe_case(f"rand {k}", src, R.random() < .5, R.random() < .5, taken, order)
def rand_pipe_static(k):
    """no control flow: conditional branches with live registers, all falling through"""
    lines = [rand_ins() if R.random() < .8 else pick([f"beq {pick(REG)}, {pick(REG)}, End", f"bgez {pick(REG)}, End", f"bne {pick(REG)}, $zero, End"]) for _ in range(ri(2, 18))]
    return pipe_case(f"static {k}", "\n".join(lines + ["End: nop"]), R.random() < .5, R.random() < .5)
def rand_pipe_loop(k):
    b, n, it = ri(1, 4), ri(2, 6), ri(1, 5); src = loop_src(b, n, it) + "\nsw $t4, 0($t1)"
    return pipe_case(f"loop {k}", src, R.random() < .5, R.random() < .5, {b + n - 1: it - 1}, L.run_mips(src)["order"])
V = """la $t3, vec
lw $t0, 0($t3)
lw $t1, 4($t3)
sub $t2, $t1, $t0
bgez $t2, xx
sub $t2, $t0, $t1
xx: sw $t2, 8($t3)"""
pipe = [pipe_case("25A-A Q1b not taken, wrong guess", V, False, False), pipe_case("25A-A Q1b taken, right guess", V, True, False, {4: 1}, [0, 1, 2, 3, 4, 6])]
pipe += [rand_pipe(k) for k in range(200)] + [rand_pipe_static(k) for k in range(200)] + [rand_pipe_loop(k) for k in range(60)]

print(json.dumps({"basic": basic, "cache": cache, "pipeline": pipe}))
