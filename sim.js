"use strict";
/* sim.js: three simulators for the course: the basic computer (Mano), a cache, and the MIPS pipeline.
   Sim.core  = pure logic, no DOM. tools/verify/archlib.py is the reference; tools/verify/sim_parity.js compares the two.
   Sim.page  = the UI on #screen-sim (mounted by app.js: header button, home card, ?sim=<kind>, "נסו בסימולטור"). */
(function (root) {
  const hex = (v, n) => v.toString(16).toUpperCase().padStart(n, "0");
  const s16 = v => (v > 0x7FFF ? v - 0x10000 : v);

  /* ==================== core: basic computer ==================== */
  const MRI = { AND: 0, ADD: 1, LDA: 2, STA: 3, BUN: 4, BSA: 5, ISZ: 6 };
  const RRI = { CLA: 0x7800, CLE: 0x7400, CMA: 0x7200, CME: 0x7100, CIR: 0x7080, CIL: 0x7040, INC: 0x7020, SPA: 0x7010, SNA: 0x7008,
    SZA: 0x7004, SZE: 0x7002, HLT: 0x7001, INP: 0xF800, OUT: 0xF400, SKI: 0xF200, SKO: 0xF100, ION: 0xF080, IOF: 0xF040 };
  const CYC = [6, 6, 6, 5, 5, 6, 7];          // memory-reference instructions; register and I/O instructions take 4
  const MRI_NAME = Object.keys(MRI);
  const HEX_RE = /^(0X)?[0-9A-F]+H*$/;
  const hexVal = s => parseInt(s.replace(/^0X/, "").replace(/H+$/, ""), 16);

  /* Mano syntax: `LOOP, LDA PTR I`, ORG/DEC/HEX/END, `/` or `;` comments; addresses are hex.
     -> {mem, labels, start, cells:{addr:{text,line,data}}, count, errors:[{line,msg}], warnings:[{line,msg}]} */
  function assemble(src) {
    const rows = [], labels = {}, errors = [], warnings = [], mem = {}, cells = {};
    const err = (line, msg) => errors.push({ line, msg }), warn = (line, msg) => warnings.push({ line, msg });
    let lc = 0, start = null;
    const lines = String(src).split(/\r\n|\r|\n/);
    for (let i = 0; i < lines.length; i++) {
      const n = i + 1;
      let ln = lines[i].split(/[\/;]/)[0].trim();
      if (!ln) continue;
      const m = ln.match(/^([A-Za-z_]\w*)\s*[,:]\s*(.*)$/);
      if (m) {
        const L = m[1].toUpperCase();
        if (L in labels) err(n, `התווית ${L} כבר הוגדרה`);
        labels[L] = lc; ln = m[2].trim();
      }
      if (!ln) continue;
      const t = ln.toUpperCase().split(/\s+/);
      if (t[0] === "ORG") {
        if (!t[1] || !HEX_RE.test(t[1]) || hexVal(t[1]) > 0xFFF) { err(n, "אחרי ORG צריכה לבוא כתובת הקסדצימלית עד FFF"); continue; }
        lc = hexVal(t[1]); if (start === null) start = lc; continue;
      }
      if (t[0] === "END") break;
      if (lc > 0xFFF) { err(n, "התוכנית חורגת מסוף הזיכרון (FFF)"); break; }
      rows.push({ a: lc, t, line: n, text: ln.toUpperCase().replace(/\s+/g, " ") }); lc++;
    }
    if (start === null) start = 0;
    for (const r of rows) {
      const op = r.t[0], x = r.t[1]; let v = 0;
      if (Object.hasOwn(RRI, op)) {
        if (x) warn(r.line, `להוראה ${op} אין אופרנד, לכן ${x} לא נלקח בחשבון`);
        v = RRI[op];
      } else if (op === "DEC") {
        if (!/^[+-]?\d+$/.test(x || "")) err(r.line, "אחרי DEC צריך לבוא מספר עשרוני שלם");
        else if (+x < -32768 || +x > 65535) err(r.line, `המספר ${x} לא נכנס ב-16 סיביות`);
        else v = +x & 0xFFFF;
      } else if (op === "HEX") {
        if (!/^[+-]?(0X)?[0-9A-F]+$/.test(x || "")) err(r.line, "אחרי HEX צריך לבוא מספר הקסדצימלי");
        else {
          const neg = x[0] === "-", u = parseInt(x.replace(/^[+-]/, "").replace(/^0X/, ""), 16);
          if (u > 0xFFFF) err(r.line, `המספר ${x} לא נכנס ב-16 סיביות`); else v = (neg ? -u : u) & 0xFFFF;
        }
      } else if (Object.hasOwn(MRI, op)) {
        let ad = 0;
        if (!x) err(r.line, `חסרה כתובת או תווית אחרי ${op}`);
        else if (Object.hasOwn(labels, x)) ad = labels[x];
        else if (HEX_RE.test(x)) {
          ad = hexVal(x);
          if (ad > 0xFFF) err(r.line, `הכתובת ${x} גדולה מ-FFF`);
          else if (/^[A-F]/.test(x)) warn(r.line, `אין תווית בשם ${x}, לכן זו הכתובת ${hex(ad, 3)}`);
        } else err(r.line, `התווית ${x} לא מוגדרת`);
        if (r.t[2] && r.t[2] !== "I") err(r.line, `אחרי הכתובת יכול לבוא רק I (מיעון עקיף), ולא ${r.t[2]}`);
        v = (8 * (r.t[2] === "I") + MRI[op]) << 12 | ad & 0xFFF;
      } else err(r.line, /^\d/.test(op) && /[,:]/.test(r.text) ? "שם של תווית חייב להתחיל באות" : `ההוראה ${op} לא מוכרת`);
      if (r.a in mem) warn(r.line, `הכתובת ${hex(r.a, 3)} כבר תפוסה, והשורה הזאת דורסת אותה`);
      mem[r.a] = v; cells[r.a] = { text: r.text, line: r.line, data: op === "DEC" || op === "HEX" };
    }
    if (!rows.length && !errors.length) err(0, "עוד לא נכתבה תוכנית");
    return { mem, labels, start, cells, count: rows.filter(r => r.t[0] !== "DEC" && r.t[0] !== "HEX").length, errors, warnings };
  }
  /* data cells, one group per line: `300 = -7`, `A = 5`, `200 = 3, 0x1F, -4` (consecutive cells) */
  function parseData(text, labels) {
    const data = {}, errors = [];
    String(text || "").split(/\r\n|\r|\n/).forEach((raw, i) => {
      const ln = raw.split(/[\/;]/)[0].trim(); if (!ln) return;
      const err = msg => errors.push({ line: i + 1, msg, data: true });
      const m = ln.match(/^(\w+)\s*[=:]\s*(.+)$/);
      if (!m) return err("כל שורה צריכה להיראות כך: 300 = 5");
      const k = m[1].toUpperCase();
      let a = labels && Object.hasOwn(labels, k) ? labels[k] : HEX_RE.test(k) ? hexVal(k) : null;
      if (a === null) return err(`התווית ${k} לא מוגדרת בתוכנית`);
      for (const v0 of m[2].trim().split(/[\s,]+/).filter(Boolean)) {
        const v = v0.toUpperCase();
        let x = /^[+-]?\d+$/.test(v) ? +v : /^0X[0-9A-F]+$/.test(v) || /^[0-9A-F]+H$/.test(v) ? hexVal(v) : NaN;
        if (Number.isNaN(x)) return err(`הערך ${v0} לא מובן. כותבים מספר עשרוני, או הקסדצימלי עם 0x`);
        if (x < -32768 || x > 65535) return err(`המספר ${v0} לא נכנס ב-16 סיביות`);
        if (a > 0xFFF) return err("הכתובת גדולה מ-FFF");
        data[a++] = x & 0xFFFF;
      }
    });
    return { data, errors };
  }
  function disasm(ir) {
    const op = ir >> 12 & 7;
    if (op !== 7) return `${MRI_NAME[op]} ${hex(ir & 0xFFF, 3)}${ir >> 15 ? " I" : ""}`;
    const k = Object.keys(RRI).find(n => RRI[n] === ir); return k || hex(ir, 4);
  }
  /* A machine that runs until HLT, address `stop`, an empty cell, or `limit` instructions.
     src: source text or {mem,start}. status: ready | halt | stop | empty | limit */
  function machine(src, opts) {
    const o = Object.assign({ data: {}, ac: 0, e: 0, inpr: 0, fgi: 0, stop: null, limit: 100000, traceMax: Infinity }, opts);
    const p = typeof src === "string" ? assemble(src) : Object.assign({ labels: {}, cells: {}, errors: [], warnings: [] }, src);
    const m = { prog: p, errors: p.errors, mem: Object.assign({}, p.mem, o.data), ac: o.ac, e: o.e, pc: p.start, ir: null, ien: 0, outr: null,
      cycles: 0, n: 0, trace: [], status: "ready", ranData: null, readEmpty: null };
    const mem0 = Object.assign({}, m.mem);
    let fgi = o.fgi;
    const inc = k => { m.pc = m.pc + k & 0xFFF; };
    const rd = a => { if (!(a in m.mem)) { if (m.readEmpty === null) m.readEmpty = a; return 0; } return m.mem[a]; };
    const settle = () => { if (m.status === "ready") m.status = m.n >= o.limit ? "limit" : m.pc === o.stop ? "stop" : !(m.pc in m.mem) ? "empty" : "ready"; };
    m.step = () => {
      if (m.status !== "ready") return false;
      const at = m.pc, ir = m.ir = m.mem[at], I = ir >> 15, op = ir >> 12 & 7;
      if (m.ranData === null && (at in o.data || (p.cells[at] || {}).data)) m.ranData = at;
      let ar = ir & 0xFFF, cyc = 4, wrote = null; inc(1); m.n++;
      if (op === 7) {
        if (!I) {
          if (ir & 0x800) m.ac = 0;
          if (ir & 0x400) m.e = 0;
          if (ir & 0x200) m.ac ^= 0xFFFF;
          if (ir & 0x100) m.e ^= 1;
          if (ir & 0x080) { const b = m.ac & 1; m.ac = m.e << 15 | m.ac >> 1; m.e = b; }
          if (ir & 0x040) { const b = m.ac >> 15; m.ac = m.ac << 1 & 0xFFFF | m.e; m.e = b; }
          if (ir & 0x020) m.ac = m.ac + 1 & 0xFFFF;
          if (ir & 0x010 && !(m.ac >> 15)) inc(1);
          if (ir & 0x008 && m.ac >> 15) inc(1);
          if (ir & 0x004 && m.ac === 0) inc(1);
          if (ir & 0x002 && m.e === 0) inc(1);
          if (ir & 0x001) m.status = "halt";
        } else {
          if (ir & 0x800) { m.ac = m.ac & 0xFF00 | o.inpr; fgi = 0; }
          if (ir & 0x400) m.outr = m.ac & 255;
          if (ir & 0x200 && fgi) inc(1);
          if (ir & 0x100) inc(1);
          if (ir & 0x080) m.ien = 1;
          if (ir & 0x040) m.ien = 0;
        }
      } else {
        cyc = CYC[op];
        if (I) ar = rd(ar) & 0xFFF;
        if (op === 0) m.ac &= rd(ar);
        else if (op === 1) { const s = m.ac + rd(ar); m.ac = s & 0xFFFF; m.e = s >> 16; }
        else if (op === 2) m.ac = rd(ar);
        else if (op === 3) { m.mem[ar] = m.ac; wrote = ar; }
        else if (op === 4) m.pc = ar;
        else if (op === 5) { m.mem[ar] = m.pc; wrote = ar; m.pc = ar; inc(1); }
        else if (op === 6) { const v = rd(ar) + 1 & 0xFFFF; m.mem[ar] = v; wrote = ar; if (v === 0) inc(1); }
      }
      m.cycles += cyc;
      const c = p.cells[at];
      m.trace.push({ i: m.n, at, ir, ac: m.ac, e: m.e, cycles: m.cycles, wrote, val: wrote === null ? null : m.mem[wrote],
        text: c && !c.data && p.mem[at] === ir ? c.text : disasm(ir) });
      if (m.trace.length > o.traceMax) m.trace.shift();
      settle(); return true;
    };
    m.run = () => { while (m.step()); return m; };
    m.changed = () => Object.keys(m.mem).map(Number).sort((a, b) => a - b).filter(a => m.mem[a] !== mem0[a])
      .map(a => ({ a, before: a in mem0 ? mem0[a] : null, after: m.mem[a] }));
    if (!p.errors.length) settle(); else m.status = "error";
    return m;
  }

  /* ==================== core: cache ==================== */
  const isPow2 = n => Number.isInteger(n) && n > 0 && Number.isInteger(Math.log2(n));
  /* ways: 1 = direct mapped, null = fully associative. policy: "back" (dirty bit) | "through". LRU counter: 0 = most recent. */
  function cache(size, block, ways, policy, bits) {
    policy = policy || "back"; bits = bits || 32;
    if (!isPow2(size) || !isPow2(block)) return { error: "גודל המטמון וגודל הבלוק חייבים להיות חזקות של 2" };
    if (block > size) return { error: "הבלוק גדול מהמטמון כולו" };
    const nblocks = size / block; ways = ways || nblocks;
    if (!isPow2(ways)) return { error: "מספר הבלוקים בסט חייב להיות חזקה של 2" };
    if (ways > nblocks) return { error: `במטמון יש רק ${nblocks} בלוקים, פחות מ-${ways} בכל סט` };
    const sets = nblocks / ways, off = Math.log2(block), idx = Math.log2(sets), tagbits = bits - off - idx;
    if (tagbits < 0) return { error: `ל-${off + idx} סיביות של Set ו-Byte אין מקום בכתובת של ${bits} סיביות` };
    const lines = Array.from({ length: sets }, () => Array(ways).fill(null));
    const c = { size, block, ways, sets, nblocks, off, idx, tagbits, bits, policy, hits: 0, misses: 0, log: [] };
    c.split = a => ({ tag: Math.floor(a / 2 ** (off + idx)), set: Math.floor(a / block) % sets, byte: a % block });
    c.access = (a, write) => {
      const { tag, set, byte } = c.split(a), L = lines[set];
      let w = L.findIndex(x => x && x.tag === tag), old = ways, evicted = null;
      const hit = w >= 0;
      if (hit) { c.hits++; old = L[w].lru; }
      else {
        c.misses++; w = L.indexOf(null);
        if (w < 0) { w = 0; L.forEach((x, i) => { if (x.lru > L[w].lru) w = i; }); evicted = { base: L[w].base, dirty: L[w].dirty }; }
        L[w] = { tag, lru: ways, dirty: false, base: a - byte };
      }
      for (const x of L) if (x && x.lru < old) x.lru++;
      L[w].lru = 0;
      if (write && policy === "back") L[w].dirty = true;
      const r = { a, write: !!write, hit, tag, set, byte, block: set * ways + w, evicted };
      c.log.push(r); return r;
    };
    c.table = () => lines.flatMap((L, s) => L.map((x, j) => x && Object.assign({ set: s, block: s * ways + j }, x)).filter(Boolean));
    c.rate = () => (c.log.length ? c.hits / c.log.length : 0);
    return c;
  }
  /* "1000 r", "w 0x1004", "1008, 100C" -> [[address, isWrite]...] */
  function parseAddrs(text, bits) {
    const list = [], errors = [], max = 2 ** (bits || 32);
    String(text || "").split(/\r\n|\r|\n/).forEach((raw, i) => {
      for (const part of raw.split(/#|\/\//)[0].split(/[,;]/)) {
        const t = part.trim().split(/\s+/).filter(Boolean), rw = x => /^[rw]$/i.test(x);
        const prefix = t.length > 1 && rw(t[0]); let pend = false;
        if (t.length === 1 && rw(t[0])) { errors.push({ line: i + 1, msg: `ליד ${t[0]} חסרה כתובת` }); continue; }
        for (const x of t) {
          if (rw(x)) { const wr = /w/i.test(x); if (prefix) pend = wr; else list[list.length - 1][1] = wr; continue; }
          const m = x.match(/^(?:0x)?([0-9a-f]+)h?$/i), a = m ? parseInt(m[1], 16) : NaN;
          if (!(a < max)) { errors.push({ line: i + 1, msg: m ? `הכתובת ${x} ארוכה מדי` : `${x} אינה כתובת הקסדצימלית` }); return; }
          list.push([a, pend]);
        }
      }
    });
    if (!list.length && !errors.length) errors.push({ line: 0, msg: "עוד לא נכתבו כתובות" });
    return { list, errors };
  }
  /* the fetch addresses of a program: `before` instructions, then a loop of `length` instructions, `iterations` times (4 bytes each) */
  function loopTrace(start, before, length, iterations) {
    const out = [];
    for (let k = 0; k < before; k++) out.push(start + 4 * k);
    for (let i = 0; i < iterations; i++) for (let k = 0; k < length; k++) out.push(start + 4 * (before + k));
    return out;
  }

  /* ==================== core: MIPS pipeline ==================== */
  const RN = ("zero at v0 v1 a0 a1 a2 a3 t0 t1 t2 t3 t4 t5 t6 t7 s0 s1 s2 s3 s4 s5 s6 s7 t8 t9 k0 k1 gp sp fp ra").split(" ");
  const OPS = {};                             // mnemonic -> number of operands
  const def = (n, s) => s.split(" ").forEach(k => { OPS[k] = n; });
  def(3, "add addu addi addiu sub subu and andi or ori xor xori nor sll srl sra sllv srlv srav slt slti sltu sltiu mul beq bne blt bgt ble bge");
  def(2, "li la move lui neg not lw lh lhu lb lbu sw sh sb mult multu div divu bgez bltz blez bgtz beqz bnez");
  def(1, "j jal b jr mflo mfhi"); def(0, "nop syscall");
  const STORES = new Set(["sw", "sh", "sb"]), LOADS = new Set(["lw", "lh", "lhu", "lb", "lbu"]);
  const JUMPS = new Set(["j", "jal", "b", "jr"]);
  const COND = new Set("beq bne blt bgt ble bge bgez bltz blez bgtz beqz bnez".split(" "));
  const isBranch = op => JUMPS.has(op) || COND.has(op);
  const regName = r => (/^\d+$/.test(r) ? RN[+r] : r === "s8" ? "fp" : RN.includes(r) ? r : undefined);
  const regsOf = a => [...String(a).matchAll(/\$(\w+)/g)].map(m => regName(m[1]));

  function parseMips(src) {
    const ins = [], labels = {}, errors = [];
    String(src).split(/\r\n|\r|\n/).forEach((raw, i) => {
      const err = msg => errors.push({ line: i + 1, msg });
      let ln = raw.split(/#|;|\/\//)[0].trim();
      const m = ln.match(/^(\w+)\s*:\s*(.*)$/);
      if (m) { if (m[1] in labels) err(`התווית ${m[1]} כבר הוגדרה`); labels[m[1]] = ins.length; ln = m[2].trim(); }
      if (!ln || ln[0] === "." || ln === "_done" || ln === "done") return;
      const mm = ln.match(/^(\S+)\s*(.*)$/), op = mm[1].toLowerCase(), args = mm[2].split(",").map(x => x.trim()).filter(Boolean);
      if (!Object.hasOwn(OPS, op)) return err(`ההוראה ${mm[1]} לא מוכרת`);
      if (OPS[op] === 3 && args.length === 2 && !COND.has(op)) args.unshift(args[0]);   // `sub $a0, $a1` = `sub $a0, $a0, $a1`
      if (args.length !== OPS[op]) return err(`להוראה ${op} צריך ${OPS[op]} אופרנדים עם פסיק ביניהם, ונמצאו ${args.length}`);
      const bad = args.flatMap(a => [...a.matchAll(/\$(\w*)/g)]).find(x => regName(x[1]) === undefined);
      if (bad) return err(`אין אוגר בשם $${bad[1]}`);
      if (args.length && !["j", "jal", "b"].includes(op) && args[0][0] !== "$") return err(`האופרנד הראשון של ${op} חייב להיות אוגר, למשל $t0`);
      ins.push({ op, args, text: ln.replace(/\s+/g, " "), line: i + 1 });
    });
    if (!ins.length && !errors.length) errors.push({ line: 0, msg: "עוד לא נכתבו הוראות" });
    return { ins, labels, errors };
  }
  /* {dst: written register | null, src: [read registers]} */
  function rw(i) {
    const rd = as => [...new Set(as.flatMap(regsOf))].filter(r => r !== "zero");
    if (isBranch(i.op) || STORES.has(i.op)) return { dst: null, src: rd(i.args) };
    if (["mult", "multu", "div", "divu"].includes(i.op)) return { dst: "lo", src: rd(i.args) };
    if (i.op === "mflo" || i.op === "mfhi") return { dst: regsOf(i.args[0])[0], src: ["lo"] };
    if (!i.args.length) return { dst: null, src: [] };
    return { dst: regsOf(i.args[0])[0], src: rd(i.args.slice(1)) };
  }
  /* which instructions execute, in order. taken[k] = how many times the conditional branch at index k is taken */
  function execOrder(ins, labels, taken, limit) {
    const left = Object.assign({}, taken), order = []; let pc = 0;
    while (pc < ins.length) {
      if (order.length >= limit) return { order, error: `התוכנית מריצה יותר מ-${limit} הוראות. הקטינו את מספר הקפיצות, או קצרו את הקוד` };
      const i = ins[pc], k = pc; order.push(k); pc++;
      if (i.op === "jr") break;
      let go = JUMPS.has(i.op);
      if (!go && left[k] > 0) { left[k]--; go = true; }
      if (go) {
        const L = i.args[i.args.length - 1];
        if (!Object.hasOwn(labels, L)) return { order, error: `התווית ${L} לא מופיעה בקוד (שורה ${i.line})` };
        pc = labels[L];
      }
    }
    return { order, error: null };
  }
  /* Clock of every stage per executed instruction. No forwarding: E(consumer) >= W(producer)+1. predict=false: the next
     instruction is fetched only after the branch's E. Each row carries its stalls:
       {kind:"data", clocks, regs:[{reg, from}]}   waits in D for a register written by executed instruction #from
       {kind:"branch", clocks:2, from}             fetched late, after the branch #from */
  function pipeline(ins, order, opts) {
    const { predict = true, forward = false } = opts || {}, out = [], ready = {}; let p = null;
    (order || ins.map((_, k) => k)).forEach((k, n) => {
      const i = ins[k], { dst, src } = rw(i), stalls = [];
      let F = p ? p.D : 1;
      if (p && p.br && !predict) { F = p.E + 1; stalls.push({ kind: "branch", clocks: 2, from: n - 1 }); }
      const D = p ? Math.max(F + 1, p.E) : F + 1;
      const wait = src.filter(r => ready[r] && ready[r].at > D + 1).sort((a, b) => ready[b].at - ready[a].at);
      const E = Math.max(D + 1, p ? p.M : 0, ...src.map(r => (ready[r] ? ready[r].at : 0)));
      if (E > D + 1) stalls.push({ kind: "data", clocks: E - D - 1, regs: wait.map(r => ({ reg: r, from: ready[r].by })) });
      const M = E + 1, W = M + 1;
      if (dst) ready[dst] = { at: forward ? (LOADS.has(i.op) ? M + 1 : E + 1) : W + 1, by: n };
      p = { k, F, D, E, M, W, br: isBranch(i.op), stalls }; out.push(p);
    });
    return { rows: out, total: out.length ? out[out.length - 1].W : 0 };
  }

  const core = { assemble, parseData, disasm, machine, cache, parseAddrs, loopTrace, parseMips, rw, execOrder, pipeline, isBranch, s16, hex };

  /* ==================== presets ==================== */
  const BASIC = [
    { id: "abs", label: "|a-b|", src: `ORG 100
LDA B
CMA
INC
ADD A        / AC = A - B
SNA          / negative: skip the BUN
BUN SAVE
CMA          / AC = -AC
INC
SAVE, STA C
HLT
A, DEC 0
B, DEC 0
C, DEC 0
END`, data: "A = 5\nB = 9" },
    { id: "ashr", label: "הזזה אריתמטית ימינה, 32 סיביות", src: `ORG 100
LDA HI
CIL          / E = sign bit
LDA HI
CIR          / sign stays, E = low bit of HI
STA HI
LDA LO
CIR          / E enters LO
STA LO
HLT
HI, HEX 0
LO, HEX 0
END`, data: "HI = 0xFFFF\nLO = 0xFFF6" },
    { id: "sum", label: "סכום מערך בלולאה", src: `ORG 100
CLA
LOOP, ADD PTR I   / AC = AC + M[M[PTR]]
ISZ PTR           / next cell
ISZ CNT           / skip when CNT = 0
BUN LOOP
STA SUM
HLT
PTR, HEX 200
CNT, DEC -5
SUM, DEC 0
END`, data: "200 = 3, -1, 7, 10, 4" }];
  const PIPE = [
    { id: "lw", label: "תלות אחרי lw", src: `la $t3, vec
lw $t0, 0($t3)
lw $t1, 4($t3)
sub $t2, $t1, $t0
bgez $t2, xx
sub $t2, $t0, $t1
xx: sw $t2, 8($t3)` },
    { id: "loop", label: "לולאה", src: `li $t4, 3
Loop: lw $t0, 0($t1)
addu $t3, $t3, $t0
addi $t1, $t1, 4
addi $t4, $t4, -1
bne $t4, $zero, Loop
sw $t3, 0($t5)`, taken: { 5: 2 } }];
  const PIPE_MAX = 60, TRACE_MAX = 300, ACC_ROWS = 200, ACC_MAX = 50000;

  /* ==================== UI ==================== */
  const KINDS = ["basic", "cache", "pipeline"];
  const TITLE = { basic: "המחשב הבסיסי", cache: "זיכרון מטמון", pipeline: "Pipeline" };
  const ICON = { basic: "🖥️", cache: "🗄️", pipeline: "⛓️" };
  const TOPIC_KIND = { basic_prog: "basic", cache: "cache", pipeline: "pipeline" };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const L = s => `<bdi dir="ltr" class="sim-m">${esc(s)}</bdi>`;
  /* Latin / numeric runs inside a Hebrew message are isolated, so signs and $ stay on the right side */
  const he = s => esc(s).replace(/(?:0x|\$|-(?=\d))?[A-Za-z0-9](?:[\w()+.-]*[\w)])?(?: = [\w-]+)?/g, m => `<bdi dir="ltr">${m}</bdi>`);
  const errHtml = es => (es.length ? `<div class="sim-err" role="alert">${es.slice(0, 6).map(e =>
    `<div>${e.line ? `<b>${e.data ? "נתונים, " : ""}שורה ${e.line}:</b> ` : ""}${he(e.msg)}</div>`).join("")}${es.length > 6 ? `<div>ועוד ${es.length - 6}</div>` : ""}</div>` : "");
  const box = (label, table, cls) => `<div class="sim-scroll${cls ? " " + cls : ""}" dir="ltr" tabindex="0" role="region" aria-label="${label}">${table}</div>`;
  const seg = (name, label, opts, cur) => `<div class="sim-field"><span class="sim-lbl" id="simL_${name}">${label}</span><div class="sim-seg" role="group" aria-labelledby="simL_${name}">` +
    opts.map(([v, t]) => `<button type="button" data-seg="${name}" data-v="${v}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join("") + `</div></div>`;
  const area = (name, label, rows, val, hint) => `<label class="sim-field"><span class="sim-lbl">${label}</span>` +
    `<textarea class="sim-in" dir="ltr" data-f="${name}" rows="${rows}" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off">${esc(val)}</textarea>` +
    (hint ? `<span class="sim-hint">${hint}</span>` : "") + `</label>`;
  const num = (name, label, val, min, max) => `<label class="sim-field"><span class="sim-lbl">${label}</span><input class="sim-in" dir="ltr" type="number" inputmode="numeric" data-f="${name}" min="${min}" max="${max}" value="${esc(val)}"></label>`;
  const select = (name, label, opts, cur) => `<label class="sim-field"><span class="sim-lbl">${label}</span><select class="sim-in" dir="ltr" data-f="${name}">` +
    opts.map(([v, t]) => `<option value="${v}"${String(v) === String(cur) ? " selected" : ""}>${t}</option>`).join("") + `</select></label>`;
  const presets = list => `<div class="sim-presets"><span class="sim-lbl">דוגמאות:</span>${list.map(p => `<button type="button" class="btn ghost" data-preset="${p.id}">${p.label.includes("|") ? L(p.label) : p.label}</button>`).join("")}</div>`;
  const stat = (k, v, sub) => `<div class="sim-stat"><span>${k}</span><b dir="ltr">${v}</b>${sub ? `<small dir="ltr">${sub}</small>` : ""}</div>`;
  const kb = n => (n >= 1024 ? n / 1024 + " KB" : n + " B");
  const dirOf = n => `<bdi dir="ltr">${n}</bdi>`;

  /* ---------- basic computer ---------- */
  const basicUI = {
    init: () => ({ src: BASIC[0].src, data: BASIC[0].data, m: null }),
    form: st => presets(BASIC) + `<div class="sim-cols">` +
      area("src", "תוכנית", 15, st.src, `כתובות בהקסדצימלי. תווית: ${L("LOOP, LDA A")}. מיעון עקיף: ${L("LDA PTR I")}. הערה אחרי ${L("/")}.`) +
      area("data", "תאי נתונים", 5, st.data, `שורה לכל תא: ${L("300 = -7")} או ${L("A = 0x1F")}. כמה תאים רצופים: ${L("200 = 3, 5, 8")}.`) + `</div>` +
      `<div class="sim-actions"><button type="button" class="btn primary" data-act="run">הרצה ▶</button>` +
      `<button type="button" class="btn ghost" data-act="step">צעד אחד</button><button type="button" class="btn ghost" data-act="reset">איפוס</button></div>`,
    load(st) {
      const p = assemble(st.src), d = parseData(st.data, p.labels);
      st.errors = p.errors.concat(d.errors); st.warn = p.warnings;
      st.m = st.errors.length ? null : machine(p, { data: d.data, traceMax: TRACE_MAX });
    },
    act(st, a) {
      if (a === "reset" || !st.m || st.m.status !== "ready") basicUI.load(st);
      if (st.m && a === "run") st.m.run();
      if (st.m && a === "step") st.m.step();
    },
    out(st) {
      if (!st.m && !st.errors) basicUI.load(st);
      if (st.errors.length) return errHtml(st.errors);
      const m = st.m, lab = {}; for (const k in m.prog.labels) if (!(m.prog.labels[k] in lab)) lab[m.prog.labels[k]] = k;
      const where = a => hex(a, 3) + (lab[a] ? ` (${lab[a]})` : ""), nx = m.prog.cells[m.pc];
      const MSG = {
        halt: ["ok", "התוכנית הסתיימה ב-HLT."],
        empty: ["warn", `התוכנית נעצרה: אין הוראה בכתובת ${hex(m.pc, 3)}. חסר HLT?`],
        limit: ["bad", `נעצר אחרי ${m.n} הוראות. כנראה לולאה אינסופית: בדקו את המונה ואת תנאי היציאה.`],
        ready: ["", m.n ? `ההוראה הבאה: ${hex(m.pc, 3)} ${nx ? nx.text : disasm(m.mem[m.pc])}` : "מוכן להרצה."] };
      const [cls, msg] = MSG[m.status];
      const notes = st.warn.map(w => `שורה ${w.line}: ${w.msg}.`);
      if (m.ranData !== null) notes.push(`המחשב הריץ את תא הנתונים ${where(m.ranData)} כאילו היה הוראה. חסר HLT לפניו?`);
      if (m.readEmpty !== null) notes.push(`התוכנית קראה את ${hex(m.readEmpty, 3)}, תא שלא הוגדר. הערך שנלקח הוא 0.`);
      const ch = m.changed();
      return `<div class="sim-msg ${cls}" role="status">${he(msg)}</div>` + (notes.length ? `<div class="sim-msg warn">${notes.map(n => `<div>${he(n)}</div>`).join("")}</div>` : "") +
        `<div class="sim-stats">${stat("AC", hex(m.ac, 4), s16(m.ac))}${stat("E", m.e)}${stat("PC", hex(m.pc, 3))}${stat("IR", m.ir === null ? "-" : hex(m.ir, 4))}${stat("מחזורי שעון", m.cycles)}${stat("הוראות", m.n)}</div>` +
        `<h3>זיכרון שהשתנה</h3>` + (ch.length ? box("זיכרון שהשתנה", `<table class="sim-t"><thead><tr><th>Address</th><th>Before</th><th>After</th><th>Decimal</th></tr></thead><tbody>${ch.map(c =>
          `<tr><td>${where(c.a)}</td><td>${c.before === null ? "-" : hex(c.before, 4)}</td><td><b>${hex(c.after, 4)}</b></td><td>${s16(c.after)}</td></tr>`).join("")}</tbody></table>`)
          : `<p class="sim-hint">עדיין לא השתנה אף תא.</p>`) +
        (m.trace.length ? `<h3>מהלך הביצוע${m.n > m.trace.length ? ` (${m.trace.length} ההוראות האחרונות)` : ""}</h3>` + box("מהלך הביצוע", `<table class="sim-t"><thead><tr><th>#</th><th>PC</th><th>Instruction</th><th>AC</th><th>E</th><th>Write</th><th>Clocks</th></tr></thead><tbody>${m.trace.map(t =>
          `<tr><td>${t.i}</td><td>${hex(t.at, 3)}</td><td>${esc(t.text)}</td><td>${hex(t.ac, 4)}</td><td>${t.e}</td><td>${t.wrote === null ? "" : `M[${hex(t.wrote, 3)}]=${hex(t.val, 4)}`}</td><td>${t.cycles}</td></tr>`).join("")}</tbody></table>`, "tall") : "");
    },
    after(st, out) { const b = out.querySelector(".tall"); if (b) b.scrollTop = b.scrollHeight; },
    preset(st, id) { const p = BASIC.find(x => x.id === id); st.src = p.src; st.data = p.data; st.m = st.errors = null; },
    changed(st) { st.m = st.errors = null; }
  };

  /* ---------- cache ---------- */
  const pows = (a, b) => { const r = []; for (let n = a; n <= b; n *= 2) r.push([n, kb(n)]); return r; };
  const cacheUI = {
    init: () => ({ size: 1024, block: 16, ways: 4, policy: "back", bits: 32, mode: "loop", start: "08202028", before: 3, length: 7, iter: 10,
      list: "1000 r\n1004 w\n1010 r\n2000 r\n1008 r\n3000 w", missOnly: false }),
    form: st => `<div class="sim-grid">` + select("size", "גודל המטמון", pows(16, 65536), st.size) + select("block", "גודל בלוק", pows(4, 256), st.block) +
      select("ways", "ארגון", [[1, "Direct mapped"], [2, "2-way"], [4, "4-way"], [8, "8-way"], [16, "16-way"], [0, "Fully associative"]], st.ways) +
      select("policy", "כתיבה", [["back", "Write back"], ["through", "Write through"]], st.policy) +
      select("bits", "סיביות בכתובת", [16, 20, 24, 32].map(n => [n, n]), st.bits) + `</div>` +
      seg("mode", "מה ניגש לזיכרון?", [["loop", "קוד עם לולאה"], ["list", "רשימת כתובות"]], st.mode) +
      (st.mode === "loop" ? `<div class="sim-grid"><label class="sim-field"><span class="sim-lbl">כתובת התחלה (hex)</span><input class="sim-in" dir="ltr" type="text" data-f="start" spellcheck="false" autocomplete="off" value="${esc(st.start)}"></label>` +
        num("before", "הוראות לפני הלולאה", st.before, 0, 10000) + num("length", "הוראות בלולאה", st.length, 1, 10000) + num("iter", "מספר חזרות", st.iter, 1, 10000) + `</div>` +
        `<p class="sim-hint">כל הוראת MIPS תופסת 4 בתים, וכל הבאה של הוראה היא קריאה אחת.</p>`
        : area("list", "כתובות", 7, st.list, `כתובת הקסדצימלית בכל שורה, ואחריה ${L("r")} לקריאה או ${L("w")} לכתיבה. בלי אות: קריאה.`)),
    trace(st) {
      const max = 2 ** st.bits;
      if (st.mode === "list") return parseAddrs(st.list, st.bits);
      const bad = msg => ({ errors: [{ line: 0, msg }] }), s = String(st.start).trim(), int = (v, lo) => /^\d+$/.test(String(v).trim()) && +v >= lo;
      if (!/^(0x)?[0-9a-f]+h?$/i.test(s)) return bad("כתובת ההתחלה צריכה להיות מספר הקסדצימלי");
      const a = parseInt(s.replace(/^0x/i, ""), 16);
      if (a % 4) return bad("כתובת של הוראת MIPS חייבת להתחלק ב-4");
      if (!int(st.before, 0) || !int(st.length, 1) || !int(st.iter, 1)) return bad("מספר ההוראות ומספר החזרות צריכים להיות מספרים שלמים וחיוביים");
      if (+st.before + st.length * st.iter > ACC_MAX) return bad(`יותר מ-${ACC_MAX} גישות. הקטינו את מספר החזרות`);
      if (a + 4 * (+st.before + +st.length) > max) return bad("הקוד חורג מסוף מרחב הכתובות");
      return { list: loopTrace(a, +st.before, +st.length, +st.iter).map(x => [x, false]), errors: [] };
    },
    out(st) {
      const c = cache(+st.size, +st.block, +st.ways || null, st.policy, +st.bits);
      if (c.error) return errHtml([{ line: 0, msg: c.error }]);
      const part = (n, name, cls) => (n ? `<div class="${cls}" style="flex-grow:${n}"><b>${n}</b><span>${name}</span></div>` : "");
      const split = `<h3>חלוקת הכתובת</h3><div class="sim-split" dir="ltr">${part(c.tagbits, "Tag", "t")}${part(c.idx, c.ways === 1 ? "Block" : "Set", "s")}${part(c.off, "Byte", "b")}</div>` +
        `<p class="sim-hint">${dirOf(c.nblocks)} בלוקים, ${dirOf(c.sets)} סטים, ${dirOf(c.ways)} בלוקים בכל סט.</p>`;
      const t = cacheUI.trace(st);
      if (t.errors.length) return errHtml(t.errors) + split;
      for (const [a, w] of t.list) c.access(a, w);
      const ad = a => hex(a, Math.ceil(c.bits / 4)), td = Math.max(1, Math.ceil(c.tagbits / 4)), back = c.policy === "back";
      const wr = t.list.some(x => x[1]), log = c.log.map((r, i) => Object.assign({ i: i + 1 }, r)), rows = (st.missOnly ? log.filter(r => !r.hit) : log), shown = rows.slice(0, ACC_ROWS);
      const wb = c.log.filter(r => r.evicted && r.evicted.dirty).length;
      return `<div class="sim-stats${back && wr ? " four" : ""}" role="status">${stat("יחס פגיעה", +(100 * c.rate()).toFixed(2) + "%", `${c.hits}/${c.log.length}`)}${stat("פגיעות", c.hits)}${stat("החטאות", c.misses)}${back && wr ? stat("כתיבות חזרה", wb) : ""}</div>` + split +
        `<h3>המטמון בסוף</h3>` + box("המטמון בסוף", `<table class="sim-t"><thead><tr><th>Set</th><th>Block</th><th>Tag</th><th>LRU</th>${back ? "<th>Dirty</th>" : ""}<th>Addresses</th></tr></thead><tbody>${c.table().map(x =>
          `<tr><td>${x.set}</td><td>${x.block}</td><td>${hex(x.tag, td)}</td><td>${x.lru}</td>${back ? `<td>${+x.dirty}</td>` : ""}<td>${ad(x.base)} - ${ad(x.base + c.block - 1)}</td></tr>`).join("")}</tbody></table>`, "tall") +
        `<p class="sim-hint">מוצגים רק בלוקים מלאים. LRU: ${dirOf(0)} הוא הבלוק שניגשו אליו אחרון.</p>` +
        `<h3>הגישות לפי הסדר</h3><label class="sim-chk"><input type="checkbox" data-f="missOnly"${st.missOnly ? " checked" : ""}> <span>רק החטאות</span></label>` +
        box("הגישות לפי הסדר", `<table class="sim-t"><thead><tr><th>#</th><th>Address</th><th>R/W</th><th>Tag</th><th>${c.ways === 1 ? "Block" : "Set"}</th><th>Byte</th><th>Result</th><th>Evicted</th></tr></thead><tbody>${shown.map(r =>
          `<tr class="${r.hit ? "hit" : "miss"}"><td>${r.i}</td><td>${ad(r.a)}</td><td>${r.write ? "W" : "R"}</td><td>${hex(r.tag, td)}</td><td>${r.set}</td><td>${r.byte}</td><td><b>${r.hit ? "Hit" : "Miss"}</b></td><td>${r.evicted ? ad(r.evicted.base) + (r.evicted.dirty ? " (dirty)" : "") : ""}</td></tr>`).join("")}</tbody></table>`, "tall") +
        (rows.length > shown.length ? `<p class="sim-hint">מוצגות ${dirOf(shown.length)} הראשונות מתוך ${dirOf(rows.length)}.</p>` : "");
    }
  };

  /* ---------- pipeline ---------- */
  const pipeUI = {
    init: () => ({ src: PIPE[0].src, predict: true, forward: false, taken: {} }),
    form: st => presets(PIPE) + area("src", "הוראות MIPS", 9, st.src, `הוראה בכל שורה. תווית: ${L("xx: sw $t2, 8($t3)")}. הערה אחרי ${L("#")}.`) +
      `<div class="sim-grid two">` + seg("predict", "ניחוש הקפיצה", [["true", "נכון"], ["false", "שגוי"]], st.predict) +
      seg("forward", "Forwarding", [["false", "בלי"], ["true", "עם"]], st.forward) + `</div><div data-taken></div>`,
    /* one number per conditional branch; redrawn only when the set of branches changes, so typing keeps the focus */
    sync(st, el) {
      const p = parseMips(st.src), br = p.errors.length ? [] : p.ins.map((x, k) => [x, k]).filter(([x]) => COND.has(x.op) && Object.hasOwn(p.labels, x.args[x.args.length - 1]));
      if (p.errors.length) return;
      const sig = br.map(([x, k]) => k + x.text).join("|"), host = el.querySelector("[data-taken]");
      if (host.dataset.sig === sig) return;
      host.dataset.sig = sig; const old = st.taken; st.taken = {};
      br.forEach(([, k]) => { if (old[k]) st.taken[k] = old[k]; });
      host.innerHTML = br.length ? `<div class="sim-lbl">כמה פעמים כל קפיצה מתבצעת? 0: ממשיכים להוראה הבאה.</div><div class="sim-taken">${br.map(([x, k]) =>
        `<label>${L(x.text)}<input class="sim-in" dir="ltr" type="number" inputmode="numeric" min="0" max="${PIPE_MAX}" data-taken-k="${k}" value="${st.taken[k] || 0}"></label>`).join("")}</div>` : "";
    },
    out(st) {
      const p = parseMips(st.src); if (p.errors.length) return errHtml(p.errors);
      const ex = execOrder(p.ins, p.labels, st.taken, PIPE_MAX); if (ex.error) return errHtml([{ line: 0, msg: ex.error }]);
      const r = pipeline(p.ins, ex.order, st), n = r.rows.length, text = i => p.ins[r.rows[i].k].text;
      const cells = (q, i) => {
        const br = q.stalls.find(s => s.kind === "branch"), dt = q.stalls.find(s => s.kind === "data"); let h = "";
        const why = dt ? "Waits for " + dt.regs.map(x => `$${x.reg} from #${x.from + 1}`).join(", ") : "";
        for (let c = 1; c <= r.total; c++) {
          const s = "FDEMW".split("").find(x => q[x] === c);
          if (s) h += `<td class="st ${s}">${s}</td>`;
          else if (c > q.F && c < q.D) h += `<td class="hold" title="Waits for #${i} to leave D">-</td>`;
          else if (c > q.D && c < q.E) h += `<td class="stall" title="${esc(why)}">S</td>`;
          else if (br && c >= q.F - br.clocks && c < q.F) h += `<td class="flush" title="Wrong guess at #${br.from + 1}">x</td>`;
          else h += "<td></td>";
        }
        return h;
      };
      const li = [];
      r.rows.forEach((q, i) => q.stalls.forEach(s => {
        const me = `<b>הוראה ${i + 1}</b> ${L(text(i))}`, clk = s.clocks === 1 ? "מחזור אחד" : s.clocks === 2 ? "שני מחזורים" : `${s.clocks} מחזורים`;
        li.push(s.kind === "data" ? `<li>${me} מחכה ${clk} ל-${s.regs.map(x => `${L("$" + x.reg)} מהוראה ${x.from + 1} ${L(text(x.from))}`).join(" ול-")}.</li>`
          : `<li>${me} נכנסת רק אחרי שלב ${L("E")} של הקפיצה בהוראה ${s.from + 1}: ${clk} אבודים.</li>`);
      }));
      return `<div class="sim-stats four" role="status">${stat("סך מחזורי שעון", r.total)}${stat("הוראות שבוצעו", n)}${stat("בלי השהיות", n + 4)}${stat("מחזורי השהיה", r.total - n - 4)}</div>` +
        `<h3>תרשים</h3>` + box("תרשים ה-Pipeline", `<table class="sim-t sim-pipe"><thead><tr><th class="ins">Instruction</th>${Array.from({ length: r.total }, (_, c) => `<th>${c + 1}</th>`).join("")}</tr></thead><tbody>${r.rows.map((q, i) =>
          `<tr><th class="ins" scope="row"><span>${i + 1}</span>${esc(text(i))}</th>${cells(q, i)}</tr>`).join("")}</tbody></table>`) +
        `<div class="sim-legend"><span><i class="stall">S</i> השהיה בגלל תלות</span><span><i class="hold">-</i> מחכה שההוראה הקודמת תתקדם</span>${st.predict ? "" : `<span><i class="flush">x</i> ניחוש שגוי</span>`}</div>` +
        `<h3>סיבות ההשהיה</h3>` + (li.length ? `<ol class="sim-why">${li.join("")}</ol>` : `<p class="sim-hint">אין השהיות.</p>`) +
        `<p class="sim-hint">${st.forward ? "עם Forwarding: תוצאת ALU זמינה אחרי E, ותוצאת טעינה אחרי M." : "בלי Forwarding: שלב E של הוראה תלויה מתחיל רק אחרי שלב W של ההוראה שהיא מחכה לה."}</p>`;
    },
    after(st, out, el) { pipeUI.sync(st, el); },
    preset(st, id) { const p = PIPE.find(x => x.id === id); st.src = p.src; st.taken = Object.assign({}, p.taken); }
  };

  const UI = { basic: basicUI, cache: cacheUI, pipeline: pipeUI };

  /* the whole page. spec {kind, src?, data?}; onKind(kind) is called when the user switches tabs */
  function page(host, spec, onKind) {
    const mem = host._sim = host._sim || { kind: "basic", st: {} }, sp = spec || {};
    if (KINDS.includes(sp.kind)) mem.kind = sp.kind;
    for (const k of KINDS) mem.st[k] = mem.st[k] || UI[k].init();
    if (sp.src) { const st = mem.st[mem.kind] = UI[mem.kind].init(); st.src = sp.src; if (mem.kind === "basic") st.data = sp.data || ""; }
    host.innerHTML = `<div class="sim-tabs" role="group" aria-label="בחירת סימולטור">${KINDS.map(k => `<button type="button" data-tab="${k}"><span aria-hidden="true">${ICON[k]}</span> ${TITLE[k]}</button>`).join("")}</div><div class="sim-form"></div><div class="sim-out"></div>`;
    const form = host.querySelector(".sim-form"), out = host.querySelector(".sim-out");
    const ui = () => UI[mem.kind], st = () => mem.st[mem.kind];
    const drawOut = () => {
      if (ui().sync) ui().sync(st(), form);
      out.innerHTML = ui().out(st());
      if (ui().after) ui().after(st(), out, form);
    };
    const draw = () => {
      host.dataset.kind = mem.kind;
      host.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tab === mem.kind));
      form.innerHTML = ui().form(st()); drawOut();
    };
    host.onclick = e => {
      const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
      if (d.tab) { if (d.tab !== mem.kind) { mem.kind = d.tab; draw(); if (onKind) onKind(mem.kind); } }
      else if (d.preset) { ui().preset(st(), d.preset); draw(); const again = form.querySelector(`[data-preset="${d.preset}"]`); if (again) again.focus(); }
      else if (d.act) { ui().act(st(), d.act); drawOut(); }
      else if (d.seg) {
        st()[d.seg] = d.v === "true" ? true : d.v === "false" ? false : d.v;
        if (d.seg === "mode") { draw(); form.querySelector(`[data-seg="mode"][data-v="${d.v}"]`).focus(); }
        else { form.querySelectorAll(`[data-seg="${d.seg}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); drawOut(); }
      }
    };
    host.oninput = e => {
      const t = e.target, f = t.dataset.f;
      if (t.dataset.takenK) st().taken[t.dataset.takenK] = Math.max(0, parseInt(t.value, 10) || 0);
      else if (f) st()[f] = t.type === "checkbox" ? t.checked : t.value;
      else return;
      if (ui().changed) ui().changed(st());
      drawOut();
      if (f === "missOnly") out.querySelector("[data-f=missOnly]").focus();
    };
    draw();
    return host;
  }

  /* the simulator for a question's topic, prefilled with its program when one of its code blocks parses cleanly */
  function forQuestion(q, ctx) {
    const kind = q && Object.hasOwn(TOPIC_KIND, q.topic) ? TOPIC_KIND[q.topic] : null;
    if (!kind) return null;
    const blocks = s => [...String(s || "").matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map(m => m[1]);
    const given = [...blocks(q.question), ...(ctx ? [ctx.code, ...blocks(ctx.text)] : [])].filter(Boolean), sol = blocks(q.solution);
    const ok = s => { const p = kind === "basic" ? assemble(s) : parseMips(s); return !p.errors.length && (kind === "basic" ? p.count : p.ins.length) >= 3; };
    const src = kind === "cache" ? null : (kind === "basic" ? sol.concat(given) : given.concat(sol)).find(ok);
    return src ? { kind, src: src.trim() } : { kind };
  }

  const Sim = { core, page, forQuestion, KINDS, TITLE, BASIC, PIPE };
  root.Sim = Sim;
  /* Back/forward: app.js sets Sim.onPop. Registered here because sim.js loads before navurl.js: browsers call window's
     listeners in order, and navurl.js would reload the page or restart the drill. */
  if (typeof window !== "undefined") window.addEventListener("popstate", e => { if (Sim.onPop && Sim.onPop()) e.stopImmediatePropagation(); });
  if (typeof module !== "undefined" && module.exports) module.exports = Sim;
})(typeof window !== "undefined" ? window : globalThis);
