"""Reference model for the course conventions. Every computed answer in this app is checked against it.

Basic computer (Mano): 16-bit words, 12-bit addresses, INC does not touch E.
Cache LRU: rank inside the set, 0 = most recently used.  Pipeline: no forwarding, E(consumer) >= W(producer)+1.
USB NRZI: idle/sync level 1, LSB first, data 0 toggles, data 1 holds, a 0 is stuffed after six 1s.  I2C: MSB first.
"""
import re
import struct

# ---------- numbers ----------
def twos(n, bits=32): return n & ((1 << bits) - 1)
def signed(u, bits=32): return u - (1 << bits) if u >> (bits - 1) & 1 else u
def float_hex(x): return struct.pack(">f", x).hex().upper()
def float_of(h):
    return struct.unpack(">f", bytes.fromhex(h))[0]
def float_parts(h):
    u = int(h, 16); e = u >> 23 & 255
    return {"sign": u >> 31, "biased": e, "exp": e - 127, "frac": format(u & 0x7FFFFF, "023b")}
def le_bytes(u, n): return [format(b, "02X") for b in (u & (1 << 8 * n) - 1).to_bytes(n, "little")]
def le_word(bs): return int.from_bytes(bytes(int(b, 16) for b in bs), "little")

# ---------- codes ----------
def hamming_encode(data):
    """data: bit string, data[0] is D0 (position 3). Returns the codeword string, position 1 first. Even parity."""
    d = [int(c) for c in data]; r = 0
    while 2 ** r < len(d) + r + 1: r += 1
    n = len(d) + r; w = [0] * (n + 1); it = iter(d)
    for i in range(1, n + 1):
        if i & (i - 1): w[i] = next(it)
    for k in range(r):
        p = 1 << k; w[p] = sum(w[i] for i in range(1, n + 1) if i & p and i != p) % 2
    return "".join(map(str, w[1:]))
def hamming_syndrome(word):
    s = 0
    for i, c in enumerate(word, 1):
        if c == "1": s ^= i
    return s
def parity(bits, kind="even"): return (bits.count("1") + (kind == "odd")) % 2
def crc(data, gen):
    w = [int(c) for c in data + "0" * (len(gen) - 1)]
    for i in range(len(data)):
        if w[i]:
            for j, g in enumerate(gen): w[i + j] ^= int(g)
    return "".join(map(str, w[len(data):]))

# ---------- serial ----------
def lsb(byte): return format(byte, "08b")[::-1]
def rs232(byte, par=None, stop=1, nbits=8):
    d = format(byte, f"0{nbits}b")[::-1]
    return "0" + d + ("" if par is None else str(parity(d, par))) + "1" * stop
def stuff(bits):
    out, run = "", 0
    for b in bits:
        out += b; run = run + 1 if b == "1" else 0
        if run == 6: out += "0"; run = 0
    return out
def nrzi(bits, level=1):
    out = ""
    for b in bits:
        if b == "0": level ^= 1
        out += str(level)
    return out
def nrzi_decode(line, level=1):
    out = ""
    for c in line:
        out += "1" if int(c) == level else "0"; level = int(c)
    return out
def usb(byte_list, level=1): return nrzi(stuff("".join(lsb(b) for b in byte_list)), level)
def i2c_write(addr, payload, ten=None):
    ten = addr > 127 if ten is None else ten
    f = lambda b: format(b, "08b") + " A"
    head = [f(0b11110000 | (addr >> 8) << 1), f(addr & 255)] if ten else [f(addr << 1)]
    return "S " + " ".join(head + [f(b) for b in payload]) + " P"

# ---------- basic computer ----------
MRI = {"AND": 0, "ADD": 1, "LDA": 2, "STA": 3, "BUN": 4, "BSA": 5, "ISZ": 6}
RRI = {"CLA": 0x7800, "CLE": 0x7400, "CMA": 0x7200, "CME": 0x7100, "CIR": 0x7080, "CIL": 0x7040, "INC": 0x7020,
       "SPA": 0x7010, "SNA": 0x7008, "SZA": 0x7004, "SZE": 0x7002, "HLT": 0x7001, "INP": 0xF800, "OUT": 0xF400,
       "SKI": 0xF200, "SKO": 0xF100, "ION": 0xF080, "IOF": 0xF040}
CYC = {0: 6, 1: 6, 2: 6, 3: 5, 4: 5, 5: 6, 6: 7}      # memory reference; every register/IO instruction takes 4
def assemble(src):
    """Mano syntax: `LOOP, LDA PTR I`, ORG/DEC/HEX/END, `/` or `;` comments. Addresses and ORG are hex. -> (mem, labels, start)"""
    rows, lab, lc, start = [], {}, 0, None
    for ln in src.splitlines():
        ln = re.split(r"[/;]", ln)[0].strip()
        if not ln: continue
        m = re.match(r"([A-Za-z_]\w*)\s*[,:]\s*(.*)", ln)
        if m: lab[m[1].upper()] = lc; ln = m[2].strip()
        if not ln: continue
        t = ln.upper().split()
        if t[0] == "ORG": lc = int(t[1].rstrip("H"), 16); start = lc if start is None else start; continue
        if t[0] == "END": break
        rows.append((lc, t)); lc += 1
    if start is None: start = 0
    mem = {}
    for a, t in rows:
        op = t[0]
        if op in RRI: mem[a] = RRI[op]
        elif op == "DEC": mem[a] = int(t[1]) & 0xFFFF
        elif op == "HEX": mem[a] = int(t[1], 16) & 0xFFFF
        elif op in MRI:
            x = t[1]; ad = lab[x] if x in lab else int(x.rstrip("H"), 16)
            mem[a] = (8 * (len(t) > 2 and t[2] == "I") + MRI[op]) << 12 | ad & 0xFFF
        else: raise ValueError(f"unknown instruction {op}")
    return mem, lab, start
def run_basic(src, data=None, ac=0, e=0, inpr=0, fgi=0, stop=None, limit=100000):
    """Runs until HLT, address `stop`, or an empty cell. data = {addr: value}."""
    mem, lab, pc = assemble(src) if isinstance(src, str) else (dict(src[0]), {}, src[1])
    for k, v in (data or {}).items(): mem[k] = v & 0xFFFF
    code = set(mem); ien = 0; cyc = n = 0; outr = None; trace = []
    while n < limit and pc != stop and pc in mem:
        at = pc; ir = mem[pc]; pc = pc + 1 & 0xFFF; n += 1; I = ir >> 15; op = ir >> 12 & 7; ar = ir & 0xFFF
        if op == 7:
            cyc += 4
            if not I:
                if ir & 0x800: ac = 0
                if ir & 0x400: e = 0
                if ir & 0x200: ac ^= 0xFFFF
                if ir & 0x100: e ^= 1
                if ir & 0x080: ac, e = e << 15 | ac >> 1, ac & 1
                if ir & 0x040: ac, e = ac << 1 & 0xFFFF | e, ac >> 15
                if ir & 0x020: ac = ac + 1 & 0xFFFF
                if ir & 0x010 and not ac >> 15: pc += 1
                if ir & 0x008 and ac >> 15: pc += 1
                if ir & 0x004 and ac == 0: pc += 1
                if ir & 0x002 and e == 0: pc += 1
                if ir & 0x001: trace.append((at, ir, ac, e)); break
            else:
                if ir & 0x800: ac = ac & 0xFF00 | inpr; fgi = 0
                if ir & 0x400: outr = ac & 255
                if ir & 0x200 and fgi: pc += 1
                if ir & 0x100: pc += 1
                if ir & 0x080: ien = 1
                if ir & 0x040: ien = 0
        else:
            cyc += CYC[op]
            if I: ar = mem.get(ar, 0) & 0xFFF
            v = mem.get(ar, 0)
            if op == 0: ac &= v
            elif op == 1: s = ac + v; ac, e = s & 0xFFFF, s >> 16
            elif op == 2: ac = v
            elif op == 3: mem[ar] = ac
            elif op == 4: pc = ar
            elif op == 5: mem[ar] = pc; pc = ar + 1
            elif op == 6:
                v = v + 1 & 0xFFFF; mem[ar] = v
                if v == 0: pc += 1
        pc &= 0xFFF; trace.append((at, ir, ac, e))
    return {"mem": mem, "ac": ac, "e": e, "pc": pc, "ien": ien, "cycles": cyc, "n": n, "outr": outr, "trace": trace, "labels": lab}

# ---------- cache ----------
class Cache:
    """ways=1 direct mapped; ways=None fully associative. policy 'back' (dirty bit) or 'through'."""
    def __init__(s, size, block, ways, policy="back", bits=32):
        s.block = block; s.nblocks = size // block; s.ways = ways or s.nblocks; s.sets = s.nblocks // s.ways
        s.off = block.bit_length() - 1; s.idx = s.sets.bit_length() - 1; s.tagbits = bits - s.off - s.idx
        s.policy = policy; s.lines = [[None] * s.ways for _ in range(s.sets)]; s.hits = s.misses = 0; s.log = []
    def split(s, a): return a >> s.off + s.idx, a >> s.off & s.sets - 1, a & s.block - 1
    def access(s, a, write=False):
        tag, st, _ = s.split(a); L = s.lines[st]
        w = next((i for i, x in enumerate(L) if x and x["tag"] == tag), None); hit = w is not None
        if hit: s.hits += 1; old = L[w]["lru"]
        else:
            s.misses += 1; old = s.ways
            w = next((i for i, x in enumerate(L) if x is None), None)
            if w is None: w = max(range(s.ways), key=lambda i: L[i]["lru"])
            L[w] = {"tag": tag, "lru": s.ways, "dirty": False, "base": a & ~(s.block - 1)}
        for x in L:
            if x and x["lru"] < old: x["lru"] += 1
        L[w]["lru"] = 0
        if write and s.policy == "back": L[w]["dirty"] = True
        s.log.append((a, hit, st, st * s.ways + w)); return hit
    def table(s): return [dict(x, set=i, block=i * s.ways + j) for i, L in enumerate(s.lines) for j, x in enumerate(L) if x]
    @property
    def rate(s): return s.hits / (s.hits + s.misses)

# ---------- MIPS ----------
RN = ("zero at v0 v1 a0 a1 a2 a3 t0 t1 t2 t3 t4 t5 t6 t7 s0 s1 s2 s3 s4 s5 s6 s7 t8 t9 k0 k1 gp sp fp ra").split()
def mips_parse(src):
    ins, lab = [], {}
    for ln in src.splitlines():
        ln = ln.split("#")[0].strip()
        m = re.match(r"(\w+)\s*:\s*(.*)", ln)
        if m: lab[m[1]] = len(ins); ln = m[2].strip()
        if not ln or ln.startswith(".") or ln in ("_done", "done"): continue
        op, *rest = ln.split(None, 1); op = op.lower()
        a = [re.sub(r"\$(\d+)", lambda g: "$" + RN[int(g[1])], x.strip()) for x in (rest[0] if rest else "").split(",") if x.strip()]
        if len(a) == 2 and op in TWO_OP: a = [a[0], a[0], a[1]]      # `sub $a0, $a1` means `sub $a0, $a0, $a1`
        ins.append((op, a, ln))
    return ins, lab
TWO_OP = {"add", "addu", "addi", "addiu", "sub", "subu", "and", "andi", "or", "ori", "xor", "xori", "sll", "srl", "sra"}
STORES = {"sw", "sh", "sb"}; BRANCH = {"beq", "bne", "bgez", "bltz", "blez", "bgtz", "beqz", "bnez", "j", "jr", "jal", "b", "bgt", "blt", "ble", "bge"}
def _regs(a): return re.findall(r"\$(\w+)", a)
def rw(i):
    """(written register | None, read registers)"""
    op, a, _ = i
    if op in BRANCH or op in STORES: return None, {r for x in a for r in _regs(x)} - {"zero"}
    if op in ("mult", "multu", "div", "divu"): return "lo", {r for x in a for r in _regs(x)} - {"zero"}
    if op in ("mflo", "mfhi"): return _regs(a[0])[0], {"lo"}
    if not a: return None, set()
    return _regs(a[0])[0], {r for x in a[1:] for r in _regs(x)} - {"zero"}
def run_mips(src, sym=None, mem=None, base=0, limit=100000):
    """sym: {data label: address}; mem: {byte address: value}. -> regs, mem, order (instruction indexes), code/data address traces"""
    ins, lab = mips_parse(src); sym = sym or {}; mem = dict(mem or {}); R = dict.fromkeys(RN, 0); R["lo"] = R["hi"] = 0; pc = n = 0
    order, code, dat = [], [], []
    val = lambda x: R[x[1:]] if x[0] == "$" else sym[x] if x in sym else int(x, 0)
    def ea(x):
        m = re.match(r"(-?\w*)\s*\(\s*\$(\w+)\s*\)", x)
        return twos((int(m[1], 0) if m[1] and m[1] not in sym else sym.get(m[1], 0)) + R[m[2]]) if m else val(x)
    while pc < len(ins) and n < limit:
        op, a, _ = ins[pc]; order.append(pc); code.append(base + 4 * pc); n += 1; nx = pc + 1; w = None
        s = lambda k: signed(val(a[k]) & 0xFFFFFFFF)
        if op in ("add", "addu", "addi", "addiu"): w = s(1) + s(2)
        elif op in ("sub", "subu"): w = s(1) - s(2)
        elif op in ("and", "andi"): w = val(a[1]) & val(a[2])
        elif op in ("or", "ori"): w = val(a[1]) | val(a[2])
        elif op in ("xor", "xori"): w = val(a[1]) ^ val(a[2])
        elif op == "nor": w = ~(val(a[1]) | val(a[2]))
        elif op in ("sll", "sllv"): w = val(a[1]) << (val(a[2]) & 31)
        elif op in ("srl", "srlv"): w = val(a[1]) >> (val(a[2]) & 31)
        elif op in ("sra", "srav"): w = s(1) >> (val(a[2]) & 31)
        elif op in ("slt", "slti"): w = int(s(1) < s(2))
        elif op in ("sltu", "sltiu"): w = int(val(a[1]) < val(a[2]))
        elif op in ("li", "la", "move"): w = val(a[1])
        elif op == "lui": w = val(a[1]) << 16
        elif op == "mul": w = s(1) * s(2)
        elif op in ("mult", "multu"): p = s(0) * s(1); R["lo"], R["hi"] = twos(p), twos(p >> 32)
        elif op == "mflo": w = R["lo"]
        elif op == "mfhi": w = R["hi"]
        elif op in ("lw", "lh", "lhu", "lb", "lbu"):
            k = {"w": 4, "h": 2, "b": 1}[op[1]]; e = ea(a[1]); dat.append((e, False)); w = sum(mem.get(e + i, 0) << 8 * i for i in range(k))
            if not op.endswith("u"): w = signed(w, 8 * k)
        elif op in STORES:
            e = ea(a[1]); dat.append((e, True))
            for i in range({"w": 4, "h": 2, "b": 1}[op[1]]): mem[e + i] = val(a[0]) >> 8 * i & 255
        elif op in BRANCH:
            t = {"beq": lambda: val(a[0]) == val(a[1]), "bne": lambda: val(a[0]) != val(a[1]), "bgez": lambda: s(0) >= 0, "bltz": lambda: s(0) < 0,
                 "blez": lambda: s(0) <= 0, "bgtz": lambda: s(0) > 0, "beqz": lambda: s(0) == 0, "bnez": lambda: s(0) != 0,
                 "bgt": lambda: s(0) > s(1), "blt": lambda: s(0) < s(1), "ble": lambda: s(0) <= s(1), "bge": lambda: s(0) >= s(1)}.get(op, lambda: True)()
            if op == "jr": break
            if t: nx = lab[a[-1]]
        elif op == "nop": pass
        else: raise ValueError(op)
        if w is not None and a[0] != "$zero": R[a[0][1:]] = twos(w)
        pc = nx
    return {"regs": R, "mem": mem, "order": order, "code": code, "data": dat, "ins": ins}
def word(mem, a): return sum(mem.get(a + i, 0) << 8 * i for i in range(4))

def pipeline(ins, order=None, predict=True, forward=False):
    """Clock of each stage per executed instruction: [{F,D,E,M,W}]. predict=False: the instruction after a taken/not-taken
    branch is fetched only the clock after the branch's E. Stages are held while the next one is busy."""
    order = list(range(len(ins))) if order is None else order; out = []; ready = {}; p = None
    for k in order:
        i = ins[k]; dst, src = rw(i)
        F = 1 if p is None else p["D"]
        if p and p["br"] and not predict: F = p["E"] + 1
        D = F + 1 if p is None else max(F + 1, p["E"])
        E = max([D + 1, (p["M"] if p else 0)] + [ready.get(r, 0) for r in src])
        M = E + 1; W = M + 1
        if dst: ready[dst] = (M + 1 if i[0].startswith("l") and i[0] not in ("li", "la", "lui") else E + 1) if forward else W + 1
        p = {"F": F, "D": D, "E": E, "M": M, "W": W, "br": i[0] in BRANCH}; out.append(p)
    return [{x: q[x] for x in "FDEMW"} for q in out]

# ---------- parallel / booth ----------
def amdahl(serial, n): return 1 / (serial + (1 - serial) / n)
def gustafson(serial, n): return serial + n * (1 - serial)
def booth(m, q, bits):
    A, Q, q1, ops, steps = 0, twos(q, bits), 0, 0, []
    for _ in range(bits):
        c = (Q & 1, q1); act = {(1, 0): "A-M", (0, 1): "A+M"}.get(c, "-")
        if act != "-": ops += 1; A = twos(A + (-m if act == "A-M" else m), bits)
        q1 = Q & 1; Q = Q >> 1 | (A & 1) << bits - 1; A = A >> 1 | (A >> bits - 1) << bits - 1
        steps.append((act, format(A, f"0{bits}b"), format(Q, f"0{bits}b"), q1))
    return {"product": signed(A << bits | Q, 2 * bits), "ops": ops, "shifts": bits, "steps": steps}
