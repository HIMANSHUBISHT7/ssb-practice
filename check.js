// Self-check for the generators. Run: node check.js   (or one part: node check.js q0|q1|q2|q3|m0|m1|banks|gpe|course|papers|know|offline)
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
const maths = shard => ({ MATH }) => {
  let n = 0;
  Object.keys(MATH.CATS).filter((_, i) => i % 2 === shard).forEach(g => {
    for (let lv = 1; lv <= 3; lv++) for (let seed = 1; seed <= 400; seed++, n++) {
      const q = MATH.make({ g, seed, lv }), at = `maths ${g} lv${lv} seed${seed}`;
      assert.equal(q.opts.length, 4, at); assert.equal(new Set(q.opts).size, 4, at + ' has two identical options');
      assert(q.ans >= 0 && q.ans < 4 && q.why && !/undefined|NaN|Infinity|\[object/.test(q.q + q.why + q.opts.join() + (q.fig || '')), at);
      assert.equal(MATH.make({ g, seed, lv }).ans, q.ans, at + ' does not rebuild the same');
    }
  });
  return `${n} maths questions`;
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
  banks() { // every bank row well-formed, ids and questions unique, right answers not bunched on one letter
    const ids = new Set(), seen = new Set(), pos = {}; let n = 0;
    for (const f of ['eng', 'gk1', 'gk2', 'def']) {
      const psg = new Map(), used = new Set();
      vm.runInNewContext(fs.readFileSync(`${__dirname}/js/qb-${f}.js`, 'utf8'), { QB: { passage: (id, h) => { assert(!psg.has(id), id + ' twice'); psg.set(id, h); }, add: (sec, rows) => rows.forEach(([id, topic, q, opts, ans, why, p]) => {
        const at = `qb-${f}.js ${id}`, all = q + opts.join(' ') + why; n++;
        assert(/^[a-z]{1,3}\d{3,5}$/.test(id) && !ids.has(id), at + ': bad or repeated id'); ids.add(id);
        assert(topic.length > 2 && q.trim().length > 3 && why.trim().length > 3, at + ': empty field');
        assert(opts.length === 4 && opts.every(o => o.trim()) && new Set(opts.map(o => o.trim().toLowerCase())).size === 4, at + ': needs 4 different options');
        assert(Number.isInteger(ans) && ans >= 0 && ans < 4, at + ': answer index');
        assert(p === undefined || (psg.has(p) && used.add(p)), at + ': missing passage');
        assert(![...all.matchAll(/<\/?([a-z0-9]+)/gi)].some(t => !/^(b|i|u|br|sup|sub|p|em|strong|ol|ul|li|table|tr|td|th|span)$/i.test(t[1])), at + ': tag not allowed');
        assert(!/\bundefined\b|\bNaN\b|\[object/.test(all) && !/<script|javascript:|\son\w+\s*=/i.test(all), at + ': bad text');
        const key = (p || '') + q.replace(/<[^>]+>|\s+/g, ' ').trim().toLowerCase(); assert(!seen.has(key), at + ': same question twice'); seen.add(key);
        if (!/Spotting errors|Sentence improvement|Ordering|Statements|Match|Assertion/.test(topic)) (pos[sec] ||= [0, 0, 0, 0])[ans]++; // these keep the printed order
      }) } });
      for (const id of psg.keys()) assert(used.has(id), `qb-${f}.js: passage ${id} never used`);
    }
    for (const [sec, c] of Object.entries(pos)) { const t = c.reduce((a, b) => a + b); assert(c.every(x => x / t >= .15 && x / t <= .35), `${sec}: right answers bunched, A-D ${c}`); }
    return `${n} bank questions`;
  },
  papers() { // only UPSC's own papers may be published here: anything else would be someone else's copyright
    const dir = `${__dirname}/papers`, list = JSON.parse(fs.readFileSync(`${dir}/index.json`, 'utf8')), files = fs.readdirSync(dir).filter(f => f !== 'index.json');
    assert(files.length === list.length && list.every(f => files.includes(f)), 'papers/index.json must list every file in papers/');
    let n = 0; for (const f of list) for (const p of JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8')).papers) { n++; assert(/^(cds|nda)-/.test(p.id), `${f} ${p.id}: only UPSC's CDS and NDA papers are published`); assert(p.q.every(x => !x.why), `${f} ${p.id}: explanations are someone else's writing`); }
    return `${n} published UPSC papers`;
  },
  know() { // every fact names an https source, and the Hindi and Hinglish pages match the English one entry for entry
    const dir = `${__dirname}/js/know`, kept = eval(fs.readFileSync(`${__dirname}/sw.js`, 'utf8').match(/FILES = (\[.*?\]);/s)[1]);
    const topics = [...fs.readFileSync(`${__dirname}/js/know.js`, 'utf8').matchAll(/^  \['(\w+)', \{ en:/gm)].map(m => m[1]), url = u => assert(/^https:\/\/[^\s"<>]+$/.test(u), 'not an https link: ' + u);
    const load = f => { const m = fs.readFileSync(`${dir}/${f}`, 'utf8').match(/^KNOW\['(\w+\.(?:en|hi|hn))'\] = ([\s\S]*);\s*$/); assert(m && m[1] + '.js' === f, f + ": must hold KNOW['<topic>.<lang>'] = {...};"); return JSON.parse(m[2]); };
    const shape = D => JSON.stringify(D.sections.map(s => [s.id, s.table ? [s.table.head.length, s.table.rows.length] : 0, (s.src || []).map(x => x[1]), (s.entries || []).map(x => [x.id, x.src.map(y => y[1]), (x.facts || []).length])]));
    assert(topics.length >= 7, 'topics not found in js/know.js'); let n = 0, files = 0, photos = 0; const used = new Set();
    for (const t of topics) {
      const en = load(`${t}.en.js`), want = shape(en);
      for (const l of ['en', 'hi', 'hn']) {
        const f = `${t}.${l}.js`; if (l !== 'en' && !fs.existsSync(`${dir}/${f}`)) continue; files++; // a missing translation shows the English page
        const D = l === 'en' ? en : load(f), at = f + ': '; assert(kept.includes('js/know/' + f), at + 'missing from sw.js'); assert(/^\d{4}-\d\d-\d\d$/.test(D.checked), at + 'checked date');
        assert(D.sections.length && new Set(D.sections.map(s => s.id)).size === D.sections.length, at + 'sections');
        for (const s of D.sections) {
          assert(/^[a-z0-9-]+$/.test(s.id) && s.title, at + s.id + ': id and title');
          if (s.table) { assert(s.table.rows.every(r => r.length === s.table.head.length && r.every(c => typeof c === 'string' && c)), at + s.id + ': table rows'); assert(s.src?.length, at + s.id + ': a table needs its sources'); }
          (s.src || []).forEach(x => url(x[1]));
          const ids = (s.entries || []).map(x => x.id); assert(new Set(ids).size === ids.length, at + s.id + ': same entry twice');
          for (const x of s.entries || []) { assert(/^[a-z0-9-]+$/.test(x.id) && x.title && x.text && x.src?.length, at + x.id + ': id, title, text and a source'); x.src.forEach(y => url(y[1])); assert(!/\bundefined\b|\[object|<script/i.test(JSON.stringify(x)), at + x.id + ': bad text'); if (l === 'en') n++; }
        }
        if (l !== 'en') assert(shape(D) === want, at + 'its sections, entries, facts and sources must match the English page');
      }
      const fi = `${t}.img.js`; if (fs.existsSync(`${dir}/${fi}`)) { // photos: each for a real entry, on disk, with its photographer, licence and Commons page
        const m = fs.readFileSync(`${dir}/${fi}`, 'utf8').match(/KNOW\['(\w+)\.img'\] = ([\s\S]*);\s*$/); assert(m && m[1] === t, fi + ": must hold KNOW['<topic>.img'] = {...};"); assert(kept.includes('js/know/' + fi), fi + ': missing from sw.js'); files++;
        const ids = new Set(en.sections.flatMap(s => (s.entries || []).map(x => x.id)));
        for (const [k, [f, w, h, by, lic, u]] of Object.entries(JSON.parse(m[2]))) { assert(ids.has(k), fi + ': no entry ' + k); assert(/^img\/know\/[\w-]+\.jpg$/.test(f) && fs.existsSync(`${__dirname}/${f}`) && w > 0 && h > 0 && by && lic && /^https:\/\/commons\.wikimedia\.org\/wiki\/File:\S+$/.test(u), fi + ': ' + k + ': file, size, photographer, licence and Commons page'); used.add(f); photos++; }
      }
    }
    const loose = fs.readdirSync(`${__dirname}/img/know`).filter(f => !used.has('img/know/' + f)); assert(!loose.length, 'photos no page uses: ' + loose.join(', '));
    return `${n} entries with sources, ${photos} photos with credits, ${files} files`;
  },
  offline() { // sw.js must keep every file the page needs, and only files that exist
    const read = f => fs.readFileSync(`${__dirname}/${f}`, 'utf8'), kept = eval(read('sw.js').match(/FILES = (\[.*?\]);/s)[1]);
    const need = [...(read('index.html') + read('style.css')).matchAll(/(?:src|href)="([^"#:]+)"|url\(["']?([^"'):#]+)/g)].map(m => m[1] || m[2]);
    assert(need.length > 10); need.forEach(f => assert(kept.includes(f), f + ' is missing from sw.js')); kept.forEach(f => assert(fs.existsSync(`${__dirname}/${f}`), f + ' does not exist'));
    return `${kept.length} files kept for use without internet`;
  }
};
for (let i = 0; i < SHARDS; i++) PARTS['q' + i] = questions(i);
for (let i = 0; i < 2; i++) PARTS['m' + i] = maths(i);

if (part) {
  const ctx = vm.createContext({});
  vm.runInContext(['oir', 'gto', 'math'].map(f => fs.readFileSync(`${__dirname}/js/${f}.js`, 'utf8')).join('\n') + ';this.OIR=OIR;this.GTO=GTO;this.MATH=MATH;', ctx);
  const t = Date.now(); console.log(`pass ${part}: ${PARTS[part](ctx)} (${Date.now() - t} ms)`);
} else for (const p in PARTS) spawn(process.execPath, [__filename, p], { stdio: 'inherit' }).on('exit', c => { if (c) process.exitCode = 1; });
