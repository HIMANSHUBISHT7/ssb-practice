// Self-check for the generators. Run: node check.js   (or one part: node check.js q0|q1|q2|q3|gpe|course|offline)
const fs = require('fs'), vm = require('vm'), assert = require('assert'), { spawn } = require('child_process');
const SHARDS = 4, part = process.argv[2];

const questions = shard => ({ OIR }) => {
  let n = 0;
  Object.keys(OIR.CATS).filter((_, i) => i % SHARDS === shard).forEach(g => {
    for (let lv = 1; lv <= 3; lv++) for (let seed = 1; seed <= 600; seed++, n++) {
      const q = OIR.make({ g, seed, lv }), at = `${g} lv${lv} seed${seed}`;
      assert.equal(q.opts.length, 4, at); assert.equal(new Set(q.opts).size, 4, at + ' has two identical options');
      assert(q.ans >= 0 && q.ans < 4 && q.why && !/undefined|NaN/.test(q.q + q.why + q.opts.join() + (q.fig || '')), at);
      assert.equal(OIR.make({ g, seed, lv }).ans, q.ans, at + ' does not rebuild the same');
    }
  });
  for (const net of OIR._.NETS) { const o = OIR._.opposites(net); assert.equal(Object.keys(o).length, 6); for (const k in o) assert(o[k] != k && o[o[k]] == k); }
  assert.equal(OIR._.opposites(OIR._.NETS[0])[1], 3); // squares two apart in a straight row must face each other
  return `${n} questions`;
};
const PARTS = {
  gpe({ GTO }) {
    for (let seed = 0; seed < 300; seed++) {
      const s = GTO.gpe(seed); assert.equal(GTO.judge(s, s.ref).saved, 4, 'planning exercise ' + seed + ' has no full solution');
      assert(s.p.every(p => p.dl >= s.p[0].dl), 'the life at risk must be the most urgent');
    }
    return '300 planning exercises, each with a full solution';
  },
  course({ GTO }) {
    let twists = 0;
    for (let seed = 0; seed < 300; seed++) for (let lv = 1; lv <= 3; lv++) {
      const c = GTO.course(seed, lv), p = GTO.solve(c); assert(p && p.at(-1)[0] === 'F'); let at = 'S';
      for (const [b, h] of p) { assert.equal(GTO.why(c, at, b, h), ''); at = b; }
      const t = GTO.twist(c, p[0][0], seed); if (t) { twists++; assert(GTO.solve(t[0], p[0][0])); }
    }
    return `900 obstacle courses, ${twists} with a mid-task change`;
  },
  offline() { // sw.js must keep every file the page needs, and only files that exist
    const read = f => fs.readFileSync(`${__dirname}/${f}`, 'utf8'), kept = eval(read('sw.js').match(/FILES = (\[.*?\]);/s)[1]);
    const need = [...(read('index.html') + read('style.css')).matchAll(/(?:src|href)="([^"#:]+)"|url\(["']?([^"'):#]+)/g)].map(m => m[1] || m[2]);
    assert(need.length > 10); need.forEach(f => assert(kept.includes(f), f + ' is missing from sw.js')); kept.forEach(f => assert(fs.existsSync(`${__dirname}/${f}`), f + ' does not exist'));
    return `${kept.length} files kept for use without internet`;
  }
};
for (let i = 0; i < SHARDS; i++) PARTS['q' + i] = questions(i);

if (part) {
  const ctx = vm.createContext({});
  vm.runInContext(['oir', 'gto'].map(f => fs.readFileSync(`${__dirname}/js/${f}.js`, 'utf8')).join('\n') + ';this.OIR=OIR;this.GTO=GTO;', ctx);
  const t = Date.now(); console.log(`pass ${part}: ${PARTS[part](ctx)} (${Date.now() - t} ms)`);
} else for (const p in PARTS) spawn(process.execPath, [__filename, p], { stdio: 'inherit' }).on('exit', c => { if (c) process.exitCode = 1; });
