"""Simulator of the microprogrammed computer (course slides, chapter 6). Runs the microprogram text shipped in a solution."""
FETCH = """ORG 64
FETCH: PCTAR U JMP NEXT
READ, INCPC U JMP NEXT
DRTAR U MAP
INDRCT: READ U JMP NEXT
DRTAR U RET"""
F = [{"NOP", "ADD", "CLRAC", "INCAC", "DRTAC", "DRTAR", "PCTAR", "WRITE"},
     {"NOP", "SUB", "OR", "AND", "READ", "ACTDR", "INCDR", "PCTDR"},
     {"NOP", "XOR", "COM", "SHL", "SHR", "INCPC", "ARTPC"}]


def assemble(*texts):
    cm, lab, fix = {}, {}, []
    for text in texts:
        at = None
        for line in text.splitlines():
            t = line.replace(",", " , ").split()
            if not t:
                continue
            if t[0] == "ORG":
                at = int(t[1]); continue
            if t[0].endswith(":"):
                lab[t.pop(0)[:-1]] = at
            k = next(i for i, x in enumerate(t) if x in ("U", "I", "S", "Z"))
            ops = [x for x in t[:k] if x != ","]
            fields = [next(j for j in range(3) if o in F[j]) for o in ops]
            assert len(set(fields)) == len(fields), "two micro-operations from the same field: " + line
            br = t[k + 1]; ad = t[k + 2] if len(t) > k + 2 else None
            assert at not in cm, "control address used twice %d" % at
            cm[at] = (set(ops), t[k], br, ad); at += 1
    return cm, lab


def run_instruction(prog, opcode, ea, mem, ac=0, indirect=False):
    """Fetch one instruction at PC=0 and run it until control returns to FETCH."""
    cm, lab = assemble(prog, FETCH)
    mem = dict(mem); mem[0] = (indirect << 15) | (opcode << 11) | ea
    pc = ar = dr = sbr = 0; car = 64; seen_map = False
    for _ in range(100):
        ops, cd, br, ad = cm[car]
        cond = {"U": True, "I": bool(dr >> 15), "S": bool(ac >> 15), "Z": ac == 0}[cd]
        n = dict(ac=ac, dr=dr, ar=ar, pc=pc)
        for o in ops:
            if o == "DRTAC": n["ac"] = dr
            elif o == "SHL": n["ac"] = ac << 1 & 0xFFFF
            elif o == "SHR": n["ac"] = ac >> 1
            elif o == "READ": n["dr"] = mem.get(ar, 0)
            elif o == "ACTDR": n["dr"] = ac
            elif o == "PCTAR": n["ar"] = pc
            elif o == "DRTAR": n["ar"] = dr & 0x7FF
            elif o == "INCPC": n["pc"] = pc + 1
            elif o == "WRITE": mem[ar] = dr
            elif o != "NOP": raise ValueError(o)
        nxt = car + 1
        if br == "MAP": nxt = (dr >> 11 & 15) << 2; seen_map = True
        elif br == "RET": nxt = sbr
        elif cond:
            nxt = car + 1 if ad == "NEXT" else 64 if ad == "FETCH" else lab[ad]
            if br == "CALL": sbr = car + 1
        ac, dr, ar, pc, car = n["ac"], n["dr"], n["ar"], n["pc"], nxt
        if seen_map and car == 64:
            return mem, ac
    raise RuntimeError("never returned to FETCH")


def block(text, start):
    """The fenced block of `text` that contains `start`."""
    return next(b for i, b in enumerate(text.split("```")) if i % 2 and start in b)
