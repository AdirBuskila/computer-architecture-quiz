# -*- coding: utf-8 -*-
"""Independent refuter: own arithmetic and simulators (no check.py, no archlib). ASCII output."""
import json, pathlib, re
HERE = pathlib.Path(__file__).resolve().parent
E = json.loads((HERE.parents[1] / "raw" / (HERE.name + ".json")).read_text(encoding="utf-8"))
Q = {(q["num"], q.get("part")): q for q in E["questions"]}
H = "\u05d0\u05d1\u05d2\u05d3"          # part letters
def sol(n, p=None): return Q[n, H[p] if p is not None else None]["solution"]
def blk(n, p=None, i=0): return re.findall(r"```\n(.*?)\n```", sol(n, p), re.S)[i]
def ans(n, p=None): return [s["answer"] for s in Q[n, H[p] if p is not None else None]["steps"] if s["type"] == "numeric"]
def micro(text, ac, m, ind, post):
    """post=False: condition sampled before the clock edge (slides 31-32). post=True: after the micro-operation."""
    rom, lab, at = {}, {}, 0
    for l in text.splitlines():
        l = l.split("/")[0].strip()
        if l.startswith("ORG"): at = int(l[3:]); continue
        if ":" in l: n, l = l.split(":"); lab[n] = at
        if l.strip(): rom[at] = l.split(); at += 1
    mem = {0x123: m & 65535, 0x55: 0x123}; ar = 0x55 if ind else 0x123
    dr = ind << 15 | 0x6000 | ar; ac &= 65535; car = 48
    for _ in range(400000):
        op, cd, br, ad = rom[car]                      # KeyError = ran into empty control memory
        t = {"U": 1, "I": dr >> 15, "S": ac >> 15, "Z": ac == 0}
        o = (ac, dr)
        if op == "READ": dr = mem[ar]
        elif op == "WRITE": mem[ar] = o[1]
        elif op == "ACTDR": dr = o[0]
        elif op != "NOP":
            ac = {"DRTAC": o[1], "ADD": sum(o), "SUB": o[0] - o[1], "COM": ~o[0], "INCAC": o[0] + 1, "SHL": o[0] * 2, "SHR": o[0] // 2}[op] & 65535
        if post: t = {"U": 1, "I": dr >> 15, "S": ac >> 15, "Z": ac == 0}
        if not t[cd]: car += 1; continue
        if br == "CALL": dr = mem[ar]; ar = dr & 2047; car += 1; continue
        if ad == "FETCH": return mem[0x123]
        car = car + 1 if ad == "NEXT" else lab[ad]
def s16(x): return x - 65536 if x >> 15 else x
def basic(mem, pc, ac=0, stop=None, n=50):
    """mini basic computer: returns ac, e, pc, mem, clocks, trace"""
    mem = dict(mem); e = clk = 0; tr = []
    while pc != stop and n:
        n -= 1; ir = mem[pc]; tr.append(pc); pc += 1; op = ir >> 12 & 7; a = ir & 4095
        if op == 7:
            clk += 4
            if ir == 0x7800: ac = 0
            elif ir == 0x7400: e = 0
            elif ir == 0x7200: ac ^= 65535
            elif ir == 0x7100: e ^= 1
            elif ir == 0x7080: ac, e = ac >> 1 | e << 15, ac & 1
            elif ir == 0x7020: ac = ac + 1 & 65535
            elif ir == 0x7008: pc += ac >> 15
            elif ir == 0x7001: break
            else: assert ir in (0xF080, 0xF400), hex(ir)
            continue
        if ir >> 15: a = mem[a] & 4095
        if op == 1: ac += mem[a]; e = ac >> 16; ac &= 65535; clk += 6
        elif op == 2: ac = mem[a]; clk += 6
        elif op == 3: mem[a] = ac; clk += 5
        elif op == 4: pc = a; clk += 5
        else: assert 0
    return ac, e, pc, mem, clk, tr
def table(text):
    r = text.split("```")[1].strip().splitlines()
    return {int(a, 16): int(v, 16) for a, v in zip(r[0].split()[1:], r[1].split()[1:])}
def code(text): return {int(a, 16): int(v, 16) for a, v in re.findall(r"/ (\w{3}): (\w{4})", text)}
def cache(addrs, bsize, sets, ways):
    c = [[] for _ in range(sets)]; slot = {}; miss = []          # each set: most recent first
    for a in addrs:
        b = a // bsize; s = c[b % sets]
        if b in s: s.remove(b)
        else:
            miss.append(a); w = len(s)
            if w == ways: w = slot.pop(s.pop())
            slot[b] = w
        s.insert(0, b)
    return miss, {(i, i * ways + slot[b]): (b * bsize, k) for i, s in enumerate(c) for k, b in enumerate(s)}

p = code(blk(2)); assert [p[a] for a in range(0x22F, 0x237)] == [0x7400, 0x2300, 0x7100, 0x7008, 0x7400, 0x7080, 0x3301, 0x7001]
for v in range(65536):
    if v % 13 == 0 or v in (0x8006, 0xFFFF, 0x33): assert basic({**p, 0x300: v}, 0x22F)[3][0x301] == (s16(v) >> 1) & 65535
seq = [0x540C, 0x541C, 0x5418, 0x5404, 0x5402, 0x54F0, 0x54F4, 0x5408, 0x540C, 0x5404, 0x5400]
miss, end = cache(seq, 8, 4, 2)
assert miss == [0x540C, 0x541C, 0x5404, 0x54F0] and end == {(0, 0): (0x5400, 0), (1, 2): (0x5408, 0), (2, 4): (0x54F0, 0), (3, 6): (0x5418, 0)}
assert ans(3, 0) == [3, 4, 27] and ans(3, 1) == [2, 4, 63.6]
for a in (0, 1, -5, 300, 32767):
    for m in (0, 9, -9, 1234):
        for i in (0, 1):
            for post in (0, 1): assert micro(blk(4), a, m, i, post) == (m - a) & 65535
assert ans(5, 0) == [0.6, 1.67] and ans(5, 1) == [5, 14]
print("15B-B refute ok")
