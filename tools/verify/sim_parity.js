// sim.js against archlib.py:  node tools/verify/sim_parity.js [seed]
// sim_fixtures.py generates random cases and answers them with archlib; every state, trace, table and chart must match.
// Then the hand-checked cases of test_archlib.py, the presets, and the Hebrew error paths.
const path = require("path"), { spawnSync } = require("child_process"), { deepStrictEqual: same } = require("assert");
const { core: C, BASIC, PIPE, forQuestion } = require(path.join(__dirname, "..", "..", "sim.js"));
const t0 = Date.now();
const py = spawnSync(process.env.PYTHON || "py", [path.join(__dirname, "sim_fixtures.py"), ...process.argv.slice(2, 3)],
  { encoding: "utf8", maxBuffer: 1 << 28, env: Object.assign({}, process.env, { PYTHONUTF8: "1", PYTHONDONTWRITEBYTECODE: "1" }) });
if (py.status !== 0) { console.error(py.error || py.stderr); process.exit(1); }
const FX = JSON.parse(py.stdout);
let fail = 0; const count = {};
function check(group, name, fn) {
  count[group] = (count[group] || 0) + 1;
  try { fn(); } catch (e) { if (++fail <= 8) console.log(`FAIL ${group} / ${name}\n${String(e.message).slice(0, 700)}`); }
}
const obj = o => JSON.parse(JSON.stringify(o));

for (const f of FX.basic) check("basic", f.name, () => {
  const p = C.assemble(f.src); same(p.errors, []); same(obj(p.mem), f.asm); same(p.labels, f.labels); same(p.start, f.start);
  const data = {}; for (const k in f.data) data[k] = f.data[k] & 0xFFFF;
  const m = C.machine(f.src, Object.assign({}, f.opts, { data })).run(), w = f.want;
  same(obj(m.mem), w.mem);
  same([m.ac, m.e, m.pc, m.ien, m.cycles, m.n, m.outr], [w.ac, w.e, w.pc, w.ien, w.cycles, w.n, w.outr]);
  same(m.trace.map(t => [t.at, t.ir, t.ac, t.e]), w.trace);
});
for (const f of FX.cache) check("cache", f.name, () => {
  const c = C.cache(...f.cfg), w = f.want, acc = f.loop ? C.loopTrace(...f.loop).map(a => [a, false]) : f.acc;
  same(acc.length, f.n);
  for (const [a, wr] of acc) c.access(a, wr);
  same([c.tagbits, c.idx, c.off], w.split); same([c.hits, c.misses, c.rate()], [w.hits, w.misses, w.rate]);
  same(c.log.map(r => [r.a, r.hit, r.set, r.block]), w.log);
  const row = x => [x.set, x.block, x.tag, x.lru, x.dirty, x.base];
  same(c.table().map(row), w.table.map(row));
});
for (const f of FX.pipeline) check("pipeline", f.name, () => {
  const p = C.parseMips(f.src); same(p.errors, []); same(p.labels, f.labels);
  same(p.ins.map(i => { const r = C.rw(i); return [r.dst, r.src.slice().sort()]; }), f.ins);
  const ex = C.execOrder(p.ins, p.labels, f.taken, 1000); same(ex.error, null); same(ex.order, f.order);
  const r = C.pipeline(p.ins, ex.order, f);
  same(r.rows.map(({ F, D, E, M, W }) => ({ F, D, E, M, W })), f.rows);
  same(r.rows.map(q => q.stalls.filter(s => s.kind === "data").flatMap(s => s.regs.map(x => [x.reg, x.from])).sort()), f.by);
  same(r.total, r.rows.length + 4 + r.rows.flatMap(q => q.stalls).reduce((s, x) => s + x.clocks, 0));   // the listed stalls add up
});

/* the numbers written in test_archlib.py, independent of the fixtures */
const byName = (g, n) => FX[g].find(f => f.name.startsWith(n));
check("literal", "25A-A Q1a", () => {
  for (const [a, b, clk] of [[5, 9, 49], [9, 5, 46], [4, 4, 46]]) {
    const m = C.machine(byName("basic", "25A-A").src, { data: { 0x300: a, 0x301: b }, stop: 0x10C }).run();
    same([m.mem[0x302], m.cycles, m.status], [Math.abs(a - b), clk, "stop"]);
  }
});
check("literal", "26A-A Q3b", () => {
  const c = C.cache(1024, 16, 4); C.loopTrace(0x08202028, 3, 7, 10).forEach(a => c.access(a));
  same([c.hits, c.misses, c.tagbits, c.table().map(x => x.block)], [70, 3, 24, [8, 12, 16]]);
});
check("literal", "26A-B Q2a", () => { const c = C.cache(1024, 16, 4); byName("cache", "26A-B").acc.forEach(([a, w]) => c.access(a, w)); same([c.hits, c.misses], [18, 3]); });
check("literal", "25A-A Q1b", () => {
  const p = C.parseMips(PIPE[0].src);
  same([C.pipeline(p.ins, null, { predict: false }).total, C.pipeline(p.ins, C.execOrder(p.ins, p.labels, { 4: 1 }, 60).order).total], [21, 16]);
});

/* presets and user-facing paths */
const runP = (id, data) => { const b = BASIC.find(x => x.id === id), p = C.assemble(b.src), d = C.parseData(data || b.data, p.labels); same([p.errors, p.warnings, d.errors], [[], [], []]);
  const m = C.machine(p, { data: d.data }).run(); same(m.status, "halt"); same(m.ranData, null); return k => m.mem[p.labels[k]]; };
check("ui-logic", "preset abs", () => { for (const [a, b] of [[5, 9], [9, 5], [-7, 4], [-7, -4], [0, 0], [100, -100]]) same(runP("abs", `A = ${a}\nB = ${b}`)("C"), Math.abs(a - b)); });
check("ui-logic", "preset ashr", () => { for (const x of [-10, 10, 1, -1, 0, -2147483648, 2147483647, 65536, 98304]) {
  const v = runP("ashr", `HI = ${x >>> 16}\nLO = ${x & 0xFFFF}`); same((v("HI") << 16 | v("LO")), x >> 1); } });
check("ui-logic", "preset sum", () => same(runP("sum")("SUM"), 23));
check("ui-logic", "pipeline presets", () => { for (const x of PIPE) { const p = C.parseMips(x.src); same(p.errors, []); same(C.execOrder(p.ins, p.labels, x.taken || {}, 60).error, null); } });
check("ui-logic", "infinite loop guard", () => same(C.machine("ORG 10\nA, BUN A").run().status, "limit"));
check("ui-logic", "missing HLT runs into data", () => { const m = C.machine("LDA A\nA, DEC 5").run(); same([m.ranData, m.status], [1, "empty"]); });
check("ui-logic", "PC wraps after FFF", () => same(C.machine("ORG FFF\nSPA").step && (() => { const m = C.machine("ORG FFF\nSPA"); m.step(); return m.pc; })(), 1));
for (const [src, line] of [["", 0], ["LDA", 1], ["CLA\nLDA NOPE", 2], ["FOO 5", 1], ["LDA 1000", 1], ["DEC x", 1], ["DEC 70000", 1], ["HEX 12345", 1], ["ORG", 1], ["LDA 100 X", 1], ["A, CLA\nA, CLA", 2], ["1A, CLA", 1], ["constructor", 1], ["LDA toString", 1]])
  check("ui-logic", "assembler error: " + src, () => { const p = C.assemble(src); same(p.errors.map(e => e.line), [line]); same(C.machine(src).run().status, "error"); });
for (const s of ["300", "300 = x", "NOPE = 5", "300 = 70000", "FFF = 1, 2"]) check("ui-logic", "data error: " + s, () => same(C.parseData(s, {}).errors.length, 1));
check("ui-logic", "data formats", () => same(obj(C.parseData("300 = -7\nA = 0x1F ; note\n200 = 3, 0AH", { A: 5 })), { data: { 768: 65529, 5: 31, 512: 3, 513: 10 }, errors: [] }));
check("ui-logic", "address list", () => {
  same(C.parseAddrs("1000 r\nw 0x1004\n1008, 100C w # x").list, [[0x1000, false], [0x1004, true], [0x1008, false], [0x100C, true]]);
  for (const s of ["", "xyz", "r", "123456789"]) same(C.parseAddrs(s, 32).errors.length, 1);
});
for (const a of [[1000, 16, 1], [16, 32, 1], [64, 16, 8], [64, 16, 3]]) check("ui-logic", "cache config " + a, () => same(typeof C.cache(...a).error, "string"));
for (const s of ["", "foo $t0", "add $t0", "beq $t0, X", "add $t0 $t1 $t2", "add $x9, $t0, $t1", "add 5, $t0, $t1", "constructor $t0"]) check("ui-logic", "mips error: " + s, () => same(C.parseMips(s).errors.length, 1));
check("ui-logic", "register numbers and tabs", () => { const p = C.parseMips("add\t$8, $9, $0\nsub $t1, $t0, $0"); same(p.errors, []); same(C.pipeline(p.ins).rows[1].stalls, [{ kind: "data", clocks: 2, regs: [{ reg: "t0", from: 0 }] }]); });
check("ui-logic", "two-operand form reads its target", () => same(C.rw(C.parseMips("sub $a0, $a1").ins[0]), { dst: "a0", src: ["a0", "a1"] }));
check("ui-logic", "endless MIPS loop / missing label", () => { for (const s of ["A: nop\nj A", "j B"]) { const p = C.parseMips(s); same(typeof C.execOrder(p.ins, p.labels, {}, 60).error, "string"); } });
check("ui-logic", "forQuestion", () => {
  same(forQuestion({ topic: "io_interrupts" }), null); same(forQuestion({ topic: "constructor" }), null); same(forQuestion({ topic: "cache", question: "x" }), { kind: "cache" });
  same(forQuestion({ topic: "basic_prog", question: "q", solution: "a\n```\n0101 1111\n```\n```\nLDA 300\nINC\nHLT\n```" }), { kind: "basic", src: "LDA 300\nINC\nHLT" });
  same(forQuestion({ topic: "pipeline", question: "q" }, { code: PIPE[0].src }), { kind: "pipeline", src: PIPE[0].src });
});

console.log(Object.entries(count).map(([k, n]) => `${k} ${n}`).join(", ") + `, ${((Date.now() - t0) / 1000).toFixed(1)}s`);
console.log(fail ? `${fail} FAILED` : "sim parity ok");
process.exit(fail ? 1 : 0);
