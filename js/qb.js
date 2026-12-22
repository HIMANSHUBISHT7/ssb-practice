/* ---------- written tests: every question is rebuilt from a short reference ---------- */
// 'g:cat:seed:lv' reasoning, 'm:cat:seed:lv' maths, 'i:id' question bank, 'd:n' defence list, 'u:id' your own, 'p:paper:n' real past paper
const SEC = { oir: 'Reasoning', eng: 'English', gk: 'General knowledge', def: 'Defence', ca: 'Current affairs', math: 'Elementary mathematics', num: 'Numerical ability', rma: 'Reasoning and military aptitude' };
// marks per question and the deduction for a wrong answer, as in the real papers
const MARKS = { cds: [1, 1 / 3], afcat: [3, 1], ssb: [1, 0] };
// AFCAT 2026 papers: general awareness 25 (about 8 current affairs, 5 defence), English 30, numerical 20, reasoning and military aptitude 25
const AFCAT_MIX = [['ca', .08], ['def', .05], ['gk', .12], ['eng', .3], ['num', .2], ['rma', .25]];
// CDS maths, average questions per 100 in 2024-2026 papers, by topic group
const CDS_MATH = { Arithmetic: 34, Algebra: 13, Trigonometry: 14, Geometry: 18, Mensuration: 15, Statistics: 6 };

const QB = (() => {
  const items = new Map(), psg = new Map(), real = new Map();
  const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  // bank rows: [id, topic, question, [four options in the order printed], index of the right one, why, passage id]
  function add(sec, rows) { for (const [id, topic, q, opts, ans, why, p] of rows) items.set(id, { id, sec, topic, q, opts, ans, why: why || '', p }); }
  const passage = (id, html) => psg.set(id, html);
  function show(it, ref, e = x => x, mix) { // options keep their printed order; only the old defence list, stored right-first, is shuffled, the same way every time
    const order = mix ? Rng(hash(ref)).shuffle(it.opts.map((_, i) => i)) : it.opts.map((_, i) => i);
    return { ref, sec: it.sec, topic: it.topic, q: e(it.q), ctx: it.p ? psg.get(it.p) || '' : '', fig: it.fig || '', opts: order.map(i => e(it.opts[i])), ans: order.indexOf(it.ans), why: e(it.why) };
  }
  function get(ref) {
    const [k, a, b, c] = String(ref).split(':');
    try {
      if (k === 'g' && OIR.CATS[a]) return { ...OIR.make({ g: a, seed: +b, lv: +c }), ref, sec: 'oir', topic: OIR.CATS[a][0] };
      if (k === 'm' && typeof MATH === 'object' && MATH.CATS[a]) return { ...MATH.make({ g: a, seed: +b, lv: +c }), ref, sec: 'math', topic: MATH.CATS[a][0] };
      if (k === 'i' && items.has(a)) return show(items.get(a), ref);
      if (k === 'd' && BANK.DEF[a]) { const [q, ...o] = BANK.DEF[a]; return show({ sec: 'def', topic: 'Defence', q, opts: o, ans: 0, why: `The answer is ${o[0]}.` }, ref, esc, 1); }
      if (k === 'u') { const u = S.mine.find(x => x.id === a); return u && show(u, ref, esc); }
      if (k === 'p') { const p = real.get(a), x = p?.q[b]; return x && { ...show({ ...x, sec: x.sec || p.sec, topic: x.topic || p.name }, ref, plain), ctx: x.ctx ? `<p>${plain(x.ctx)}</p>` : '', fig: x.img ? `<img class="scan" data-scan="${a}:${b}" alt="The question as printed in the paper">` : '' }; }
    } catch (e) { console.warn('cannot rebuild', ref, e); }
    return null;
  }
  // pack text is escaped; only the paper's underlines (antonyms and synonyms need them) and line breaks (numbered statements, lists) come back
  const plain = s => esc(s).replace(/&lt;u&gt;([\s\S]*?)&lt;\/u&gt;/g, '<u>$1</u>').replace(/\n/g, '<br>');
  // a stored answer: [ref, chosen (or null), right 1/0, seconds, topic]
  const row = (q, chosen, secs) => [q.ref, chosen, +(chosen === q.ans), Math.round(secs), q.topic];
  return { add, passage, get, row, items, real, hash };
})();

// legacy rows from before the store existed: reasoning [g, ok, secs, seed, lv, chosen]
const rowsOf = t => t.k === 'oir' ? t.a.map(x => [`g:${x[0]}:${x[3]}:${x[4]}`, x[5] ?? (x[1] ? -1 : null), x[1], x[2], OIR.CATS[x[0]]?.[0] || x[0]]) : t.q || [];

/* ---------- choosing questions ---------- */
// AFCAT 2025-2026 reasoning and military aptitude: directions, blood relations, coding, analogy, anagrams, clocks, ranking, then dice, pattern completion, figure series, odd figure, embedded figures, water and mirror images
const OIR_RMA = ['direction', 'blood', 'coding', 'coding', 'analogy', 'jumble', 'clock', 'ranking', 'series', 'letters', 'oddword', 'cubes', 'cubes', 'complete', 'figseries', 'figclass', 'figanalogy', 'embedded', 'water', 'mirror', 'matrix'].filter(g => OIR.CATS[g]);
function topicStats(sec) {
  const m = {}; for (const t of of('exam', 'oir', 'def', 'mist')) for (const r of rowsOf(t)) if (secOf(r[0]) === sec) (m[r[4]] ||= []).push(r[2]);
  return Object.fromEntries(Object.entries(m).map(([k, l]) => { const v = l.slice(-40); return [k, { n: l.length, acc: avg(v) }]; }));
}
const secOf = ref => { const [k, a, b] = ref.split(':'); return k === 'g' ? 'oir' : k === 'm' ? 'math' : k === 'i' ? QB.items.get(a)?.sec : k === 'd' ? 'def' : k === 'u' ? S.mine.find(x => x.id === a)?.sec : k === 'p' ? QB.real.get(a)?.q[b]?.sec || QB.real.get(a)?.sec : ''; };

// n questions of a section; about a third come from the weakest topics once there is enough history
function pickSec(sec, n, lv = level()) {
  const r = Rng(seedNow()), st = topicStats(sec), weakFirst = l => [...l].sort((a, b) => (st[a]?.acc ?? .5) - (st[b]?.acc ?? .5));
  if (sec === 'oir' || sec === 'rma') {
    const cats = r.shuffle(sec === 'rma' ? OIR_RMA : Object.keys(OIR.CATS)), weak = weakFirst(cats.map(g => OIR.CATS[g][0])).map(l => cats.find(g => OIR.CATS[g][0] === l)).slice(0, 4);
    return Array.from({ length: n }, (_, i) => QB.get(`g:${i % 3 === 2 ? weak[i % 4] : cats[i % cats.length]}:${seedNow()}:${r() < .25 ? lv - 1 : lv}`)).filter(Boolean);
  }
  if ((sec === 'math' || sec === 'num') && typeof MATH === 'object') {
    const cats = r.shuffle(Object.keys(MATH.CATS).filter(g => sec === 'math' || MATH.CATS[g][1] === 'Arithmetic')), mlv = sec === 'num' ? Math.min(2, lv) : Math.max(2, lv);
    const weak = weakFirst(cats.map(g => MATH.CATS[g][0])).map(l => cats.find(g => MATH.CATS[g][0] === l)).slice(0, 4);
    // a topic group comes up as often as in the real paper, then a category inside it
    const groups = Object.entries(CDS_MATH).map(([k, w]) => [cats.filter(g => MATH.CATS[g][1] === k), w]).filter(x => x[0].length), sum = groups.reduce((a, x) => a + x[1], 0);
    const draw1 = () => { let x = r() * sum; for (const [l, w] of groups) if ((x -= w) < 0) return r.pick(l); return r.pick(cats); };
    return Array.from({ length: n }, (_, i) => QB.get(`m:${i % 3 === 2 ? weak[i % 4] : draw1()}:${seedNow()}:${r() < .25 ? mlv - 1 : mlv}`)).filter(Boolean);
  }
  const pool = [...QB.items.values()].filter(x => x.sec === sec).map(x => 'i:' + x.id).concat(S.mine.filter(x => x.sec === sec).map(x => 'u:' + x.id)).concat(sec === 'def' ? BANK.DEF.map((_, i) => 'd:' + i) : []);
  if (!pool.length) return [];
  // passages stay together: a comprehension or cloze passage brings all its questions
  const used = new Set(S.seen['q:' + sec] || []), fresh = r.shuffle(pool.filter(x => !used.has(x))).sort((a, b) => b.startsWith('u:') - a.startsWith('u:')), out = []; let inPsg = 0; // questions you added, the newest news, come first
  for (const ref of [...fresh, ...r.shuffle(pool)]) {
    if (out.length >= n) break; if (out.includes(ref)) continue;
    const it = ref.startsWith('i:') && QB.items.get(ref.slice(2));
    if (it?.p) { const group = [...QB.items.values()].filter(x => x.p === it.p).map(x => 'i:' + x.id); if (out.length + group.length <= n + 2 && inPsg + group.length <= Math.max(5, n / 5)) { out.push(...group.filter(g => !out.includes(g))); inPsg += group.length; } } // passages about as often as in the real paper
    else out.push(ref);
  }
  S.seen['q:' + sec] = used.size + out.length >= pool.length ? out : [...used, ...out];
  return out.map(QB.get).filter(Boolean);
}

/* ---------- your own questions, pasted in a simple text form ---------- */
// Q: text / A) .. B) .. C) .. D) .. / Ans: B / Why: .. / Topic: ..   Questions are separated by a blank line.
function parseMine(text, sec) {
  const out = [], bad = [];
  for (const block of text.replace(/\r/g, '').split(/\n\s*\n/).map(b => b.trim()).filter(Boolean)) {
    const it = { q: '', opts: [], ans: -1, why: '', topic: SEC[sec] };
    for (const line of block.split('\n')) {
      const m = line.match(/^\s*(?:q(?:uestion)?\s*\d*[:.)]|\d+[.)])\s*(.*)$/i), o = line.match(/^\s*\(?([a-e])[).:]\s*(.*)$/i), a = line.match(/^\s*(?:ans(?:wer)?|correct)\s*[:.-]\s*\(?([a-e1-5])\)?/i), w = line.match(/^\s*(?:why|explanation|reason)\s*[:.-]\s*(.*)$/i), tp = line.match(/^\s*topic\s*[:.-]\s*(.*)$/i);
      if (a) it.ans = /\d/.test(a[1]) ? +a[1] - 1 : a[1].toLowerCase().charCodeAt(0) - 97;
      else if (w) it.why = w[1].trim(); else if (tp) it.topic = tp[1].trim().slice(0, 40);
      else if (o && !m) it.opts.push(o[2].trim()); else if (m) it.q = m[1].trim(); else if (it.opts.length) it.opts[it.opts.length - 1] += ' ' + line.trim(); else it.q += (it.q ? ' ' : '') + line.trim();
    }
    if (it.q && it.opts.length >= 2 && it.opts.length <= 5 && it.ans >= 0 && it.ans < it.opts.length && new Set(it.opts).size === it.opts.length) out.push({ ...it, sec, id: Date.now().toString(36) + out.length, on: today() });
    else bad.push(block.split('\n')[0].slice(0, 60));
  }
  return { out, bad };
}
const MINE_PROMPT = sec => `Make 10 multiple-choice questions for the ${SEC[sec]} section of the CDS and AFCAT exams from the news or notes I paste below. Only use facts stated in what I paste or that you are certain of. Use exactly this form, with a blank line between questions and nothing else:

Q: question text
A) option
B) option
C) option
D) option
Ans: B
Why: one line with the fact behind the answer
Topic: a two or three word topic

What I paste:
`;

/* ---------- real past papers: kept on this device only, never in the app's public files ---------- */
// a pack: { papers: [{ id, name, sec, mark, mins, src, year, q: [{ q, opts, ans, fig, topic }] }] }; ans is null where no official key exists
const IDB = (mode, f) => new Promise((ok, no) => { const r = indexedDB.open('ssb', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onerror = () => no(r.error); r.onsuccess = () => { const tx = r.result.transaction('kv', mode), q = f(tx.objectStore('kv')); tx.oncomplete = () => ok(q.result); tx.onerror = () => no(tx.error); }; });
// scanned pictures stay in device storage, one record per paper, and only those on screen are read: all of them in memory is too much for a phone
let unsaved = []; const scans = new Map();
const scanOf = id => { const u = unsaved.find(x => x[0] === id); if (u) return Promise.resolve(u[1]); if (!scans.has(id)) { if (scans.size > 1) scans.delete(scans.keys().next().value); scans.set(id, IDB('readonly', s => s.get('img:' + id)).catch(() => null)); } return scans.get(id); };
new MutationObserver(() => { for (const im of document.querySelectorAll('img[data-scan]')) { const [id, i] = im.dataset.scan.split(':'); im.removeAttribute('data-scan'); scanOf(id).then(m => { if (m?.[i]) im.src = m[i]; }); } }).observe(document.documentElement, { childList: true, subtree: true });
function takePack(pack) { // a file from outside: keep only well-formed papers and questions
  let n = 0; const str = (x, max) => typeof x === 'string' && x.length <= max;
  for (const p of Array.isArray(pack?.papers) ? pack.papers : []) {
    if (!str(p.id, 60) || !/^[\w.-]+$/.test(p.id) || !str(p.name, 120) || !SEC[p.sec] || !Array.isArray(p.q)) continue;
    const q = p.q.filter(x => x && str(x.q, 6000) && Array.isArray(x.opts) && x.opts.length >= 2 && x.opts.length <= 5 && x.opts.every(o => str(o, 600)) && (x.ans === null || (Number.isInteger(x.ans) && x.ans >= 0 && x.ans < x.opts.length)));
    if (!q.length) continue;
    const imgs = {}; q.forEach((x, i) => { if (str(x.img, 400000) && /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/]+=*$/.test(x.img)) imgs[i] = x.img; }); if (Object.keys(imgs).length) unsaved = unsaved.filter(u => u[0] !== p.id).concat([[p.id, imgs]]);
    QB.real.set(p.id, { id: p.id, name: p.name, sec: p.sec, mark: MARKS[p.mark] ? p.mark : 'cds', mins: Math.min(300, Math.max(5, +p.mins || q.length)), year: +p.year || 0, src: /^https:\/\/[^\s"'<>]+$/.test(p.src || '') ? p.src : '', total: q.length, q: q.map(x => ({ q: x.q, opts: x.opts, ans: x.ans ?? null, fig: !!x.fig, topic: str(x.topic, 40) ? x.topic : '', sec: SEC[x.sec] ? x.sec : '', why: str(x.why, 3000) ? x.why : '', ctx: str(x.ctx, 8000) ? x.ctx : '', img: x.img === 1 || str(x.img, 400000) && /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/]+=*$/.test(x.img) ? 1 : 0 })) }); n++;
  }
  return n;
}
const usableQ = p => p.q.map((_, i) => i).filter(i => p.q[i].ans !== null && !p.q[i].fig);
const keepPacks = () => { const w = unsaved.slice(); return IDB('readwrite', s => { w.forEach(([id, m]) => s.put(m, 'img:' + id)); return s.put({ papers: [...QB.real.values()] }, 'papers'); }).then(r => { unsaved = unsaved.filter(u => !w.includes(u)); scans.clear(); return r; }); };
// papers come only from files the user loads, kept on that device
function loadPapers() {
  IDB('readonly', s => s.get('papers')).then(p => { if (takePack(p)) route(); if (unsaved.length) return keepPacks(); }).catch(() => { }); // papers kept before the pictures moved out are rewritten once
}
