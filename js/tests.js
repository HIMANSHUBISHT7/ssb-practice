const NAME = { oir: 'Officer Intelligence Rating', ppdt: 'Picture Perception', tat: 'Thematic Apperception', wat: 'Word Association', srt: 'Situation Reaction', sdt: 'Self Description', gd: 'Group Discussion', gpe: 'Group Planning Exercise', pgt: 'Obstacle planning', lect: 'Lecturette', int: 'Personal Interview', ciq: 'Rapid-fire chain', conf: 'Conference', def: 'Defence awareness', news: 'Current affairs', journal: 'Journal', piq: 'Personal file', mist: 'Mistake notebook', week: 'Weekly review', exam: 'Written test', mock: 'AFCAT practice paper' };
const totalDays = () => S.set.target * 7, dayNow = () => Math.min(...blocks().map(blockN)); // the day you are on: it moves on only when every part of it is finished
const progWeek = n => Math.min(12, Math.ceil(Math.ceil(n / 7) * 12 / S.set.target));
const level = () => { const w = progWeek(Room.n || dayNow()); return Math.min(3, (w <= 2 ? 1 : w <= 6 ? 2 : 3) + S.set.level - 1); };

/* ---------- pictures: drawn ones, mixed with your own from the pictures folder ---------- */
const own = [];
(function find(i, ext = ['jpg', 'png', 'jpeg', 'webp']) { if (!ext.length) return; const m = new Image(), src = `pictures/${i}.${ext[0]}`; m.onload = () => { own.push(src); find(i + 1); }; m.onerror = () => find(i, ext.slice(1)); m.src = src; })(1);
const newPic = () => own.length && Math.random() < .5 ? { src: own[draw('pics', own.length, 1)[0]] } : { seed: seedNow() };
const showPic = (p, haze) => p.blank ? '<div class="scene blank">Blank slide</div>' : p.src ? `<img class="scene" src="${esc(p.src)}" alt="Practice picture">` : SCENE.draw(Number(p.seed) || 1, haze);

const field = (name, label, o = {}) => `<label class="fld">${esc(label)}${o.hint ? `<small>${esc(o.hint)}</small>` : ''}${o.rows ? `<textarea name="${name}" rows="${o.rows}" ${o.auto ? 'autofocus' : ''}>${esc(o.val)}</textarea>` : `<input name="${name}" ${o.type ? `type="${o.type}"` : ''} value="${esc(o.val)}" ${o.auto ? 'autofocus' : ''} autocomplete="off">`}</label>`;
const paper = (name, o = {}) => S.set.paper ? '<p class="onpaper">Write on paper, as at the board. You can type it up afterwards.</p>' : `<textarea class="sheet" name="${name}" rows="${o.rows || 12}" autofocus aria-label="${esc(o.label || 'Your story')}" placeholder="${esc(o.ph || '')}"></textarea>`;
const ticks = (name, list) => `<fieldset class="ticks">${list.map((q, i) => `<label><input type="checkbox" name="${name}" value="${i}"><span>${esc(q)}</span></label>`).join('')}</fieldset>`;
const radios = (name, list, on = -1, col = '') => `<fieldset class="chips ${col}">${list.map(([v, l], i) => `<label><input type="radio" name="${name}" value="${esc(v)}" ${i === on ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('')}</fieldset>`;
const olqPick = lead => `<h3>${esc(lead)}</h3><p class="hint">Tick at most three, and only where you could quote the proof.</p><fieldset class="chips">${QUAL.map(q => `<label><input type="checkbox" name="olq" value="${esc(q)}"><span>${esc(q)}</span></label>`).join('')}</fieldset>`;
const heardBack = v => v ? `<div class="heard"><dl><div><dt>Speaking</dt><dd>${mmss(v.spoken)}</dd></div><div><dt>Longest silence</dt><dd>${v.longest} s</dd></div><div><dt>Pauses over 2 s</dt><dd>${v.pauses}</dd></div></dl><audio controls src="${v.url}"></audio><p class="hint">Listen once now. The recording is gone when you continue.</p></div>` : '';
const slim = v => v && { secs: v.secs, spoken: v.spoken, longest: v.longest, pauses: v.pauses };
const pctOf = (a, f) => Math.round(a.filter(f).length / a.length * 100);

async function hear(name, text, who = 0, show = true) { // the officer speaks; the clock starts only afterwards
  const id = Room.id;
  await phase({ name, next: null, hall: true, body: `<div class="officer"><p>${show ? esc(text) : 'Listen. The whole chain is asked once.'}</p></div>`, mount: (R, done) => say(text, who).then(() => done('heard')) });
  alive(id);
}

// a written test left halfway comes back with the same questions, answers and time left
// shortcut: one half-done test is kept, the newest; keep a list if people juggle several
const resume = (key, make) => {
  const L = S.live?.key === key && Array.isArray(S.live.refs) && Array.isArray(S.live.a) && S.live.a.length === S.live.refs.length ? S.live : null, qs = L?.refs.map(r => QB.get(r));
  if (L && qs.every(Boolean) && confirm(`You left ${L.name} halfway on ${nice(L.on)}, with ${L.a.filter(x => x !== null).length} of ${qs.length} answered. Carry on with it?\n\nCancel starts a new one.`)) return [qs, L];
  return [make(), null];
};
// every question you met before, and how it went the last time
const history = () => { const m = new Map(); for (const t of S.tries) for (const r of rowsOf(t)) { const h = m.get(r[0]) || { n: 0 }; h.n++; h.right = !!r[2]; h.on = t.on; m.set(r[0], h); } return m; };
async function quiz(name, qs, secs, blind, key = '', L = null) {
  const a = L ? L.a : qs.map(() => null), t = L ? L.t : qs.map(() => 0), flag = L?.flag || qs.map(() => 0), peek = L?.peek || qs.map(() => 0), seen = history(); let i = L?.i || 0, since = performance.now();
  if (L) secs = Math.max(60, Math.round(secs - t.reduce((x, y) => x + y, 0)));
  const spend = () => { const n = performance.now(); t[i] += (n - since) / 1000; since = n; };
  const save = () => { if (key) { S.live = { key, name, on: L?.on || today(), refs: qs.map(q => q.ref), a, t, flag, peek, i }; persist(); } };
  await phase({
    name, secs, blind, next: 'Finish the test', sure: () => { const k = a.filter(x => x === null).length, f = flag.filter(Boolean).length; return k || f ? `${k ? `${plural(k, 'question')} not answered. ` : ''}${f ? `${plural(f, 'question')} marked for review. ` : ''}Finish anyway?` : ''; },
    body: '<div id="q"></div><div id="qt" class="row qtools"></div><nav id="qs" class="qs" aria-label="Questions"></nav>', mount(R) {
      const go = j => { spend(); i = Math.max(0, Math.min(qs.length - 1, j)); show(); save(); };
      const mark = j => { if (peek[i]) return; a[i] = j; if (i < qs.length - 1) go(i + 1); else { show(); save(); } };
      const show = () => {
        const q = qs[i], h = seen.get(q.ref);
        $('#q').innerHTML = `<p class="qn"><span>Question ${i + 1} of ${qs.length}</span><span><span class="tag ${h ? 'rev' : 'new'}">${h ? `Revision: seen ${plural(h.n, 'time')}, ${h.right ? 'right' : 'wrong'} last time, ${nice(h.on)}` : 'New'}</span>${flag[i] ? ' <span class="tag fl">Marked for review</span>' : ''}</span></p>` + (peek[i]
          ? `<div class="sol">${qView(q, a[i])}<p class="hint">${a[i] === null ? 'You saw the solution before answering, so this counts as left and comes back in your mistake notebook.' : 'Your answer was locked when you opened the solution.'}</p></div>`
          : `${q.ctx ? `<div class="psg">${q.ctx}</div>` : ''}<div class="ask">${q.q}</div>${q.fig || ''}<div class="opts ${q.opts[0].startsWith('<svg') ? 'figs' : ''}">${q.opts.map((o, j) => `<button data-o="${j}" class="${a[i] === j ? 'on' : ''}"><b>${j + 1}</b><span>${o}</span></button>`).join('')}</div>`);
        $('#qt').innerHTML = [['back', '← Back', i > 0], ['clear', 'Clear answer', a[i] !== null && !peek[i]], ['flag', flag[i] ? 'Unmark' : 'Mark for review', 1], ['peek', 'Show solution', !peek[i] && !S.set.strict], ['skip', 'Skip →', i < qs.length - 1]].filter(x => x[2]).map(([k, l]) => `<button class="ghost" data-t="${k}">${l}</button>`).join('');
        $('#qs').innerHTML = qs.map((_, j) => `<button data-i="${j}" class="${j === i ? 'at' : ''} ${a[j] !== null ? 'on' : ''} ${flag[j] ? 'fl' : ''} ${peek[j] ? 'pk' : ''}" aria-label="Question ${j + 1}${a[j] !== null ? ', answered' : ''}${flag[j] ? ', marked' : ''}">${j + 1}</button>`).join('');
      };
      const tool = { back: () => go(i - 1), skip: () => go(i + 1), clear: () => { a[i] = null; show(); save(); }, flag: () => { flag[i] = flag[i] ? 0 : 1; show(); save(); }, peek: () => { peek[i] = 1; show(); save(); } };
      $('main', R).onclick = e => { const o = e.target.closest('[data-o]'), n = e.target.closest('[data-i]'), k = e.target.closest('[data-t]'); if (o) mark(+o.dataset.o); if (n) go(+n.dataset.i); if (k) tool[k.dataset.t](); };
      Room.keys = e => { if (e.target.closest?.('footer,header')) return; if (e.key >= '1' && e.key <= String(qs[i].opts.length)) mark(e.key - 1); else if (e.key === 'ArrowRight') go(i + 1); else if (e.key === 'ArrowLeft') go(i - 1); };
      show(); save();
    }
  });
  spend(); if (key) { delete S.live; persist(); } return { a, t };
}
async function quizBack(name, qs, a, extra = '') {
  const bad = [...qs.keys()].filter(i => a[i] !== qs[i].ans);
  await phase({
    name: name + ': review', body: `<h2>${qs.length - bad.length} of ${qs.length} correct</h2>${extra}<p>${bad.length ? 'Read why, then solve each one once more in your head. Every question stays in your day\'s results.' : 'Nothing to correct.'}</p>${bad.map(i => `<article class="fix">${qView(qs[i], a[i])}</article>`).join('')}`
  });
}
// how often each type comes up in real booklets, per 50 questions (counted from DIPR-style sets); unlisted types count 1
const OIR_W = { groupa: 9, figseries: 7, dict: 6, oddword: 5, figanalogy: 4, jumble: 4, analogy: 3, cubes: 2, twonext: 2, missdig: 2, digcount: 2, arith: 2, figclass: 2, series: 2, water: .5, spatial: .5, matrix: .5 };
// one question with your answer marked; chosen is null when left, -1 when only "right" was kept
const qView = (q, chosen) => `${q.ctx ? `<details class="psg"><summary>Passage</summary>${q.ctx}</details>` : ''}<div class="ask">${q.q}</div>${q.fig || ''}<div class="opts done ${q.opts[0].startsWith('<svg') ? 'figs' : ''}">${q.opts.map((o, j) => `<div class="${j === q.ans ? 'right' : j === chosen ? 'wrong' : ''}"><b>${j === q.ans ? '✓' : j === chosen ? '✗' : ''}</b><span>${o}</span></div>`).join('')}</div><p>${chosen === null ? '<b>Not answered.</b> ' : ''}${q.why || 'No worked solution is on file for this one; the tick shows the answer key.'}</p>`;
const PACE = { oir: 20, eng: 60, gk: 60, def: 40, ca: 40, math: 72, num: 60, rma: 50 }; // seconds a question, as in the real papers
const ahead = d => { const x = new Date(); x.setDate(x.getDate() + d); return today(x); };
const refOf = w => w.r || (w.g ? `g:${w.g}:${w.seed}:${w.lv}` : 'd:' + w.d); // notebook entries from before the store existed
const noteWrong = q => { if (!S.wrong.some(x => refOf(x) === q.ref)) S.wrong.push({ r: q.ref, due: ahead(1), hit: 0 }); };
// scores any finished set of questions the same way, records it question by question and shows the review
async function finish(k, name, qs, a, t, extra = {}, mark = 'cds') {
  const rows = qs.map((q, i) => QB.row(q, a[i], t[i])), right = rows.filter(r => r[2]).length, left = a.filter(x => x === null).length, [m, cut] = MARKS[mark];
  qs.forEach((q, i) => rows[i][2] || noteWrong(q));
  const net = Math.round((right * m - (qs.length - right - left) * cut) * 10) / 10, rec = record(k, { ...extra, mark, q: rows, pc: Math.round(right / qs.length * 100), net, max: qs.length * m }), slow = t.filter(x => x > (PACE[extra.sec] || 45) * 2).length;
  await quizBack(name, qs, a, `<p>${mark === 'ssb' ? '' : `Marks as in the exam: <b>${net} of ${rec.max}</b>, with ${left} left and ${qs.length - right - left} wrong. `}${slow ? `${plural(slow, 'question')} took more than twice the exam's time per question.` : ''}</p>`);
  return rec;
}

function catStats() {
  const m = {}; for (const t of of('oir')) for (const [g, ok, s] of t.a) (m[g] ||= []).push([ok, s]);
  return Object.fromEntries(Object.entries(m).map(([g, l]) => { const r = l.slice(-40); return [g, { n: l.length, acc: avg(r.map(x => x[0])), secs: avg(r.map(x => x[1])) }]; }));
}
const weakCats = n => { const c = catStats(); return Object.keys(OIR.CATS).map(g => { const k = Math.min(40, c[g]?.n || 0); return [g, ((c[g]?.acc || 0) * k + 1) / (k + 2)]; }).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]); };

async function storyReview(name, t, list, haze) {
  const Q = ['The main person wants something clear and reasonable.', 'I could have done what this person did.', 'The end comes from action, not from luck.', 'It is my own story, not one I had ready.'];
  const f = await phase({
    name: name + ': review', wide: true, body: list.map((s, i) => `<article class="story"><div class="shot">${showPic(s.p, haze)}</div><div>${S.set.paper && !s.x ? field('x' + i, 'Type up your story if you want it checked and kept', { rows: 8 }) : `<p class="written">${esc(s.x) || '<em>Nothing written.</em>'}</p>${s.x ? checkList(storyChecks(s.x)) : ''}`}${ticks('self' + i, Q)}</div></article>`).join('') + '<p class="hint">The marked list only counts words and forms. The four statements need your honesty.</p>',
    foot: list.some(s => s.x) ? copyBtn('Copy for a strict AI review', askAI('picture stories', list.map((s, i) => `Story ${i + 1}: ${s.x}`).join('\n\n'))) : ''
  });
  list.forEach((s, i) => { if (f['x' + i]) s.x = f['x' + i]; s.self = f['self' + i].length; });
  if (list.some(s => s.x) || !S.set.paper) t.pc = Math.round(avg(list.flatMap(s => s.x ? storyChecks(s.x).map(c => +c[1]) : [0])) * 100);
}
const secsOf = v => v.voice ? v.voice.spoken : v.used;

const T = {
  async brief({ k }) {
    const b = BANK.BRIEF[k];
    await phase({ name: NAME[k], next: 'I am ready', body: `<h2>${esc(NAME[k])}</h2><dl class="brief">${['What it looks at', 'At the board', 'How to work', 'The usual trap'].map((h, i) => `<div><dt>${h}</dt><dd>${esc(b[i])}</dd></div>`).join('')}</dl>` });
  },

  /* ---------- reasoning ---------- */
  async oir({ n = 30, kind, weak, full }) {
    const r = Rng(seedNow()), all = Object.keys(OIR.CATS).filter(g => !kind || OIR.CATS[g][1] === kind), pool = r.shuffle(weak ? weakCats(5) : all), lv = level(), name = NAME.oir;
    const sum = all.reduce((s, g) => s + (OIR_W[g] ?? 1), 0), pick = i => { if (weak) return pool[i % pool.length]; let x = r() * sum; for (const g of all) if ((x -= OIR_W[g] ?? 1) < 0) return g; return all[0]; };
    const qs = r.shuffle(Array.from({ length: n }, (_, i) => OIR.make({ g: pick(i), seed: seedNow(), lv: r() < .25 ? lv - 1 : lv }))).map(q => ({ ...q, ref: `g:${q.g}:${q.seed}:${q.lv}`, topic: OIR.CATS[q.g][0] }));
    if (full) await phase({ name, next: 'Start', body: `<h2>${n} questions, ${Math.round(n * PACE.oir / 60)} minutes</h2><p>As in the hall: no watch, no negative marking, and the booklet is taken away when time is up. Keep moving; leave nothing blank.</p>` });
    const { a, t } = await quiz(name, qs, n * PACE.oir, full), ok = qs.map((q, i) => +(a[i] === q.ans)), slow = t.filter(x => x > 60).length;
    qs.forEach((q, i) => ok[i] || noteWrong(q));
    record('oir', { a: qs.map((q, i) => [q.g, ok[i], Math.round(t[i]), q.seed, q.lv, a[i]]), pc: Math.round(avg(ok) * 100) });
    await quizBack(name, qs, a, slow ? `<p><b>${plural(slow, 'question')} took more than a minute.</b> At the board that time belongs to the next question.</p>` : '');
  },
  async def({ n = 15 }) {
    const qs = pickSec('def', n), { a, t } = await quiz(NAME.def, qs, n * PACE.def); await finish('def', NAME.def, qs, a, t, { sec: 'def' });
  },
  async mist({ n = 10 }) {
    const due = S.wrong.filter(w => w.due <= today()).slice(0, n); if (!due.length) return;
    const keep = due.map(w => [w, QB.get(refOf(w))]).filter(x => x[1]), qs = keep.map(x => x[1]); if (!qs.length) return;
    const { a, t } = await quiz(NAME.mist, qs, qs.length * 45);
    keep.forEach(([w], i) => { w.r = refOf(w); if (a[i] === qs[i].ans) { w.hit++; w.due = ahead(w.hit === 1 ? 3 : 7); } else { w.hit = 0; w.due = ahead(1); } });
    S.wrong = S.wrong.filter(w => w.hit < 3); persist();
    const rows = qs.map((q, i) => QB.row(q, a[i], t[i])); record('mist', { q: rows, pc: Math.round(avg(rows.map(r => r[2])) * 100) });
    await quizBack(NAME.mist, qs, a, '<p>Three correct answers on different days remove a question from the notebook.</p>');
  },
  /* ---------- written exams ---------- */
  async exam({ sec, n = 20, mark = 'cds' }) {
    const key = `exam:${sec}:${n}:${mark}`, [qs, L] = resume(key, () => pickSec(sec, n)); if (!qs.length) { await phase({ name: SEC[sec], body: `<h2>No ${esc(SEC[sec])} questions yet</h2><p>Add your own under Practice, then this part will use them.</p>` }); return; }
    const { a, t } = await quiz(SEC[sec], qs, Math.round(qs.reduce((s, q) => s + (PACE[secOf(q.ref)] || 60), 0)), false, key, L); await finish('exam', SEC[sec], qs, a, t, { sec }, mark);
  },
  async paper({ id, from = 0, n }) {
    const p = QB.real.get(id); if (!p) return; const key = `paper:${id}:${from}:${n || ''}`, [qs, L] = resume(key, () => usableQ(p).slice(from, n ? from + n : undefined).map(i => QB.get(`p:${id}:${i}`)).filter(Boolean));
    const { a, t } = await quiz(p.name, qs, Math.round(qs.length * p.mins * 60 / p.total), false, key, L); await finish('exam', p.name, qs, a, t, { sec: p.sec, paper: id, from }, p.mark);
  },
  // AFCAT order: general awareness, English, numerical ability, then reasoning and military aptitude
  async mock({ n = 50 }) {
    const key = `mock:${n}`, [qs, L] = resume(key, () => AFCAT_MIX.flatMap(([s, share]) => pickSec(s, Math.round(n * share)))), name = NAME.mock;
    if (!qs.length) return; const { a, t } = await quiz(name, qs, Math.round(qs.length * 72), false, key, L); await finish('exam', name, qs, a, t, { sec: 'mock' }, 'afcat');
  },

  /* ---------- picture stories ---------- */
  async ppdt() {
    const p = newPic(), name = NAME.ppdt;
    await phase({ name: name + ': look', secs: 30, hall: true, next: null, body: showPic(p, true) }); bell();
    const same = l => l.map(x => [x, x]);
    const m = await phase({ name: name + ': the characters', secs: 60, next: 'Start writing', body: `<h2>Mark what you saw</h2><div class="grid2">${field('n', 'How many people?', { type: 'number', auto: 1 })}${field('age', 'Age of the main person', { type: 'number' })}</div><h3>Main person</h3>${radios('sex', same(['Male', 'Female', 'Not clear']))}<h3>Mood</h3>${radios('mood', same(['Positive', 'Neutral', 'Negative']))}${field('act', 'The action of your story, in one line')}` });
    const w = await phase({ name: name + ': write', secs: 240, next: 'I have finished', body: paper('x', { ph: 'What led to this? What is happening? What is done, and how does it end?' }) }); bell();
    const t = record('ppdt', { p, x: w.x || '', m: { n: m.n, sex: m.sex, age: m.age, mood: m.mood, act: m.act } });
    const v = await speak({ name: name + ': narrate', secs: 60, next: 'Done speaking', body: '<h2>Tell your story to the group</h2><p>Face forward and speak without reading. Start with who you saw and where.</p>' });
    t.v = slim(v.voice); if (v.voice) await phase({ name: name + ': narration', body: `<h2>Your narration</h2>${heardBack(v.voice)}` });
    const s = { p, x: t.x }; await storyReview(name, t, [s], true); t.x = s.x; t.self = s.self; persist();
  },
  async tat({ n = 4, blank }) {
    const a = [], name = NAME.tat;
    for (let i = 0; i < n; i++) {
      const p = blank && i === n - 1 ? { blank: 1 } : newPic();
      await phase({ name: `${name}: picture ${i + 1} of ${n}`, secs: p.blank ? 15 : 30, hall: true, next: null, body: showPic(p) }); beep();
      const f = await phase({ name: `${name}: story ${i + 1} of ${n}`, secs: 240, next: i < n - 1 ? 'Next picture' : 'I have finished', body: paper('x', { ph: p.blank ? 'The blank slide: a story of your own choice.' : '' }) }); beep(); a.push({ p, x: f.x || '' });
    }
    const t = record('tat', { a }); await storyReview(name, t, a); persist();
  },

  /* ---------- words, situations, self ---------- */
  async wat({ n = 60 }) {
    const a = [], name = NAME.wat, typed = !S.set.paper, before = new Map(of('wat').flatMap(t => t.a).filter(x => x[1]).map(x => [x[0], x[1]]));
    await phase({ name, hall: true, next: 'Show the first word', body: `<div class="officer"><p>${n} words. Fifteen seconds each. The next word comes whether you are ready or not.</p></div>` });
    for (const [k, i] of draw('wat', BANK.WAT.length, n).entries()) {
      const w = BANK.WAT[i], t0 = performance.now(); let first = 0; beep(740, .12);
      const f = await phase({
        name, secs: 15, hall: true, next: null, body: `<div class="slide">${esc(w)}</div>${typed ? '<input class="answer" name="a" autofocus autocomplete="off" spellcheck="false" aria-label="Your sentence">' : ''}<p class="count">${k + 1} of ${n}</p>`, mount(R, done) {
          const e = $('.answer', R); if (!e) return; e.oninput = () => first ||= Math.round((performance.now() - t0) / 100) / 10; e.onkeydown = ev => { if (ev.key === 'Enter' && e.value.trim() && !S.set.strict) done('you'); };
        }
      });
      a.push([w, f.a || '', first]);
    }
    bell(); const t = record('wat', { a, ...(typed && { pc: pctOf(a, x => x[1]) }) }), bad = [...a.keys()].filter(i => watFlags(...a[i]).length), again = bad.slice(0, 6);
    const f = await phase({
      name: name + ': review', wide: true, body: `${typed ? `<h2>${a.filter(x => x[1]).length} of ${n} answered</h2><p>${bad.length ? `${plural(bad.length, 'sentence')} worth a second look. For the first few, write what you really think, in your own words.` : 'Nothing stands out. Read them once as a stranger would.'}</p>` : field('done', `How many of the ${n} did you finish on paper?`, { type: 'number' })}<table class="stack"><thead><tr><th>Word</th><th>Your sentence</th><th>Look again</th></tr></thead><tbody>${a.map(([w, x, l], i) => `<tr><td><b>${esc(w)}</b></td><td>${typed ? esc(x) || '<em>blank</em>' : `<input name="p${i}" aria-label="Your sentence for ${esc(w)}">`}${before.has(w) ? `<small class="old">Last time: ${esc(before.get(w))}</small>` : ''}${typed && again.includes(i) ? `<input name="b${i}" placeholder="Write it again" aria-label="New sentence for ${esc(w)}">` : ''}</td><td>${typed ? esc([...watFlags(w, x), l > 7 ? `froze for ${Math.round(l)} s` : ''].filter(Boolean).join('; ')) : ''}</td></tr>`).join('')}</tbody></table>`,
      foot: typed ? copyBtn('Copy for a strict AI review', askAI('Word Association sentences', a.map(x => `${x[0]}: ${x[1] || '(blank)'}`).join('\n'))) : ''
    });
    a.forEach((x, i) => { if (f['p' + i]) x[1] = f['p' + i]; if (f['b' + i]) x[3] = f['b' + i]; }); if (f.done) t.pc = Math.min(100, Math.round(f.done / n * 100)); persist();
  },
  async srt({ n = 30 }) {
    const a = draw('srt', BANK.SRT.length, n).map(i => [BANK.SRT[i], '', 0]), name = NAME.srt, typed = !S.set.paper; let i = 0, since = performance.now();
    await phase({
      name, secs: n * 30, next: 'Hand in the booklet', sure: () => { const k = a.filter(x => !x[1]).length; return k && typed ? `${plural(k, 'situation')} still empty. Hand in anyway?` : ''; }, body: '<div id="s"></div>', mount(R) {
        const t0 = performance.now(), keep = () => { a[i][2] += Math.round((performance.now() - since) / 1000); since = performance.now(); };
        const show = () => { const due = Math.min(n, Math.floor((performance.now() - t0) / 30000) + 1); $('#s').innerHTML = `<p class="qn">Situation ${i + 1} of ${n}<span class="${i + 1 < due ? 'low' : ''}">The clock is at ${due}</span></p><p class="sit">${esc(a[i][0])}</p>${typed ? `<textarea id="sa" class="sheet" rows="4" aria-label="Your reaction">${esc(a[i][1])}</textarea>` : '<p class="onpaper">Write on paper, then go on.</p>'}<div class="row"><button class="ghost" data-g="-1" ${i ? '' : 'disabled'}>Back</button><button data-g="1" ${i < n - 1 ? '' : 'disabled'}>Next situation</button><span class="hint">Enter goes to the next one</span></div>`; $('#sa')?.focus(); };
        const go = d => { keep(); i = Math.max(0, Math.min(n - 1, i + d)); show(); };
        $('main', R).onclick = e => { const b = e.target.closest('[data-g]'); if (b) go(+b.dataset.g); }; $('main', R).oninput = e => a[i][1] = e.target.value.trim();
        Room.keys = e => { if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && e.target.id === 'sa') { e.preventDefault(); if (i < n - 1) go(1); } }; show();
      }
    });
    bell(); const t = record('srt', { a, ...(typed && { pc: pctOf(a, x => x[1]) }) }), again = [...a.keys()].filter(i => a[i][1] && srtFlags(a[i][1]).length).slice(0, 5);
    const f = await phase({
      name: name + ': review', wide: true, body: `${typed ? `<h2>${a.filter(x => x[1]).length} of ${n} reached</h2><p>Ask of each: would I really do this, in this order, with what was around me?</p>` : field('done', `How many of the ${n} did you finish on paper?`, { type: 'number' })}<table class="stack"><thead><tr><th>Situation</th><th>Your reaction</th><th>Look again</th></tr></thead><tbody>${a.map(([s, x], i) => `<tr><td>${esc(s)}</td><td>${typed ? esc(x) || '<em>not reached</em>' : `<input name="p${i}" aria-label="Your reaction">`}${typed && again.includes(i) ? `<input name="b${i}" placeholder="Write it again" aria-label="New reaction">` : ''}</td><td>${typed ? esc(srtFlags(x).join('; ')) : ''}</td></tr>`).join('')}</tbody></table>`,
      foot: typed ? copyBtn('Copy for a strict AI review', askAI('Situation Reaction answers', a.filter(x => x[1]).map(x => `Situation: ${x[0]}\nI wrote: ${x[1]}`).join('\n\n'))) : ''
    });
    a.forEach((x, i) => { if (f['p' + i]) x[1] = f['p' + i]; if (f['b' + i]) x[3] = f['b' + i]; }); if (f.done) t.pc = Math.min(100, Math.round(f.done / n * 100)); persist();
  },
  async sdt() {
    const old = of('sdt').at(-1), name = NAME.sdt;
    const f = await phase({ name, secs: 900, next: 'I have finished', body: BANK.SDT.map(([k, q], i) => field(k, q, { rows: 5, auto: !i })).join('') }); bell();
    const a = Object.fromEntries(BANK.SDT.map(([k]) => [k, f[k]])), t = record('sdt', { a, pc: pctOf(Object.values(a), x => wordsOf(x).length >= 25) });
    const g = await phase({
      name: name + ': review', wide: true, body: `<h2>${old ? 'Now and last time' : 'Read it as a stranger'}</h2>${BANK.SDT.map(([k, q]) => `<h3>${esc(q)}</h3><div class="two"><p class="written">${esc(a[k]) || '<em>Empty.</em>'}</p>${old ? `<p class="written old"><small>${nice(old.on)}</small>${esc(old.a[k])}</p>` : ''}</div>`).join('')}${ticks('self', ['Each paragraph has one real example.', 'I named at least one thing I must improve, and what I am doing about it.', 'My mother, my teacher and my friend would agree with this.', 'The person I want to become follows from the person I described.'])}`,
      foot: copyBtn('Copy for a strict AI review', askAI('Self Description', BANK.SDT.map(([k, q]) => `${q}\n${a[k]}`).join('\n\n')))
    });
    t.self = g.self.length; persist();
  },

  /* ---------- group tasks ---------- */
  async gd() {
    const id = Room.id, r = Rng(seedNow()), name = NAME.gd, me = r.int(1, 8);
    const c = await phase({ name, secs: 90, next: 'The group is ready', body: `<h2>You are chest number ${me}</h2><p>Pick a topic and collect two reasons on each side.</p>${radios('t', draw('gd', BANK.GD.length, 2).map(i => [i, BANK.GD[i].t]), 0, 'col')}<div class="grid2">${field('for', 'For', { rows: 4 })}${field('against', 'Against', { rows: 4 })}</div>` });
    const topic = BANK.GD[+c.t], seats = [1, 2, 3, 4, 5, 6, 7, 8], others = r.shuffle(seats.filter(x => x !== me)), quiet = others.pop(), log = [];
    const lines = [topic.l[0], ...r.shuffle(topic.l.slice(1))].map((l, i) => [others[i % others.length], l.split('|')]);
    let want = false, mine = false, invite = false, brought = false, talking = false, cuts = 0, total = 0, t0 = 0, wake = null, failed = null;
    const nap = ms => new Promise(res => { const h = setTimeout(res, ms); wake = () => { clearTimeout(h); res(); }; });
    await phase({
      name: `${name}: ${topic.t}`, next: null, wide: true, body: `<div class="ring">${seats.map(s => `<div class="seat ${s === me ? 'me' : ''}" id="seat${s}"><b>${s}</b>${s === me ? 'You' : ''}</div>`).join('')}</div><p class="said" id="said" aria-live="polite">The group settles down.</p><div class="row mid"><button id="talk" class="go">Come in</button><button id="invite" class="ghost">Bring in No. ${quiet}</button></div><p class="hint mid">This button, or the space bar, starts and ends your turn. If someone is speaking, you are cutting them off.</p>`, mount(R, done) {
        const said = (s, x) => { $$('.seat', R).forEach(e => e.classList.toggle('on', e.id === 'seat' + s)); const e = $('#said'); if (e) e.innerHTML = s ? `<b>No. ${s}</b> ${esc(x)}` : esc(x); };
        const label = x => { const b = $('#talk'); if (b) b.textContent = x; };
        const voice = async (s, x) => { talking = true; said(s, x); await Promise.race([say(x, s), new Promise(res => wake = res)]); hush(); talking = false; alive(id); };
        const talk = () => { if (mine) mine = false; else if (want) return; else { want = true; if (talking) cuts++; } wake?.(); };
        $('#talk').onclick = e => { e.target.blur(); talk(); }; $('#invite').onclick = e => { brought = invite = e.target.disabled = true; wake?.(); };
        Room.keys = e => { if (e.code === 'Space' && !e.repeat && !e.target.closest?.('button')) { e.preventDefault(); talk(); } };
        (async () => {
          t0 = performance.now(); let after = false, i = 0; await nap(1800); alive(id);
          for (;;) {
            if (want) {
              want = false; mine = true; label('End my turn'); said(me, 'You have the group. Make one point and give one reason.');
              const m = await Mic.start(), s = performance.now(); if (mine) await nap(75000); mine = false; const v = await m?.stop(); alive(id); if (v?.url) URL.revokeObjectURL(v.url);
              const d = (performance.now() - s) / 1000; log.push([Math.round((s - t0) / 1000), Math.round(d)]); total += d; label('Come in'); after = true; await nap(700); alive(id);
            } else if (invite) {
              invite = false; await voice(quiet, r.pick(['Thank you. I feel we are forgetting how this looks from a small town. What works in a city may not work there.', 'Thanks. I was thinking about cost. Whatever we suggest, somebody must pay for it and run it for years.']));
            } else if (i < lines.length) {
              const [s, [side, x]] = lines[i++], lead = after ? r.pick(side === 'n' ? [`Taking number ${me}'s point further. `, `I would like to add to number ${me}. `] : [`I see number ${me}'s point, but let me put mine. `, `Number ${me} has raised something useful. `]) : i > 1 ? r.pick(['', '', 'Friends, one thing. ', 'One more side. ']) : '';
              after = false; await voice(s, lead + x); if (!want) { said(0, '…'); await nap(r.int(1300, 3600)); alive(id); }
            } else break;
          }
          said(0, 'Time is up.'); bell(); await wait(1500); alive(id); done('end');
        })().catch(e => { if (!(e instanceof Left)) { failed = e; done('error'); } });
      }
    });
    if (failed) throw failed;
    const share = Math.round(total / ((performance.now() - t0) / 1000) * 100), long = Math.max(0, ...log.map(x => x[1]));
    const checks = [['Came in within the first minute', log.length > 0 && log[0][0] <= 60, log.length ? `at ${log[0][0]} s` : 'never'], ['Spoke three to six times', log.length >= 3 && log.length <= 6, plural(log.length, 'time')], ['Kept each turn under 45 seconds', log.length > 0 && long <= 45, long ? `longest ${long} s` : ''], ['Did not cut anyone off', cuts === 0, plural(cuts, 'cut')], ['Took a fair share of the time', share >= 10 && share <= 30, share + '%'], ['Brought in the quiet member', brought, '']];
    const t = record('gd', { topic: topic.t, log, cuts, brought, share, pc: pctOf(checks, x => x[1]) });
    const f = await phase({ name: name + ': review', body: `<h2>${esc(topic.t)}</h2>${checkList(checks)}${field('x', 'Write your main point as you would say it now', { rows: 3 })}${ticks('self', ['I used something another member had said.', 'I gave a fact or an example, not only an opinion.', 'I would accept a common view that is not mine.'])}${olqPick('Which qualities did the group see in you?')}<p class="hint">These voices follow a script. They train entry, brevity and listening. For real friction, discuss with real people at least once a week.</p>` });
    Object.assign(t, { x: f.x, self: f.self.length, olq: f.olq.slice(0, 3) }); persist();
  },

  async gpe() {
    const s = GTO.gpe(seedNow()), name = NAME.gpe, map = gpeMap(s), ppl = n => n === 1 ? '1 person' : n + ' people';
    const story = `<p>${esc(s.who)} It is 2:00 p.m.</p><ol class="probs">${s.p.map(p => `<li><b>${esc(p.t)}.</b> ${esc(p.d)} <span>Needs ${ppl(p.need)} for ${p.serve} minutes. Must be over by ${clock(p.dl)}.</span></li>`).join('')}</ol><p class="hint">Jeep 30 km/h, up to 6 people. Motorcycle 40 km/h, 2 people. Bicycles 12 km/h, 4 people. On foot 5 km/h.</p>`;
    await phase({ name: name + ': the situation', secs: 300, wide: true, next: 'I have understood it', body: `<h2>${esc(s.t)}</h2><div class="split"><div>${map}</div><div>${story}</div></div>` });
    const w = await phase({ name: name + ': your written plan', secs: 600, wide: true, next: 'My plan is ready', body: `<div class="split"><div>${map}${story}</div><div>${paper('x', { rows: 18, label: 'Your plan', ph: 'Aim. Problems in order of importance, with reasons. Who goes where, how, and by when. What happens after that.' })}</div></div>` }); bell();
    const plan = { order: [0, 1, 2, 3], of: {}, team: { A: { tr: 'jeep', n: 0 }, B: { tr: 'bike', n: 0 }, C: { tr: 'cycle', n: 0 } } }; let tries = 0, best = 0;
    plan.order = Rng(s.seed).shuffle(plan.order); // the list starts mixed, so the order is your decision
    await phase({
      name: name + ': test your plan', secs: 480, wide: true, soft: true, next: 'Finish', body: `<div class="split"><div>${map}<p class="hint">Teams start at ${esc(s.names[0])}. A team with several problems takes them in your order of importance.</p></div><div id="plan"></div></div>`, mount() {
        let res = null; const box = $('#plan');
        const show = () => {
          const free = s.N - Object.values(plan.team).reduce((t, x) => t + x.n, 0);
          box.innerHTML = `<h3>Problems in order of importance</h3><ol class="rank">${plan.order.map((i, k) => {
            const x = res?.rows[i], p = s.p[i];
            return `<li><div class="mv"><button class="ghost" data-up="${k}" ${k ? '' : 'disabled'} aria-label="Move ${esc(p.t)} up">↑</button><button class="ghost" data-up="${k + 1}" ${k < 3 ? '' : 'disabled'} aria-label="Move ${esc(p.t)} down">↓</button></div><div><b>${esc(p.t)}</b><small>${esc(s.names[p.at])}, needs ${p.need}, by ${clock(p.dl)}</small>${res && !res.errs.length ? `<small class="${x?.ok ? 'yes' : 'no'}">${x ? `Reached ${clock(x.arr)}, done by ${clock(x.fin)}. ${x.ok ? 'In time.' : [x.late && `${x.late} min late`, x.short && `${x.short} too few`].filter(Boolean).join(', ') + '.'}` : 'Nobody sent.'}</small>` : ''}</div><select data-of="${i}" aria-label="Team for ${esc(p.t)}"><option value="">No team</option>${[...'ABC'].map(q => `<option ${plan.of[i] === q ? 'selected' : ''} value="${q}">Team ${q}</option>`).join('')}</select></li>`;
          }).join('')}</ol><h3>Teams</h3><div class="teams">${[...'ABC'].map(k => `<div><b>Team ${k}</b><select data-tr="${k}" aria-label="Transport for team ${k}">${Object.entries(GTO.TR).map(([v, x]) => `<option value="${v}" ${plan.team[k].tr === v ? 'selected' : ''}>${x[0]}</option>`).join('')}</select><span class="stepper"><button class="ghost" data-n="${k}" data-d="-1" aria-label="One fewer in team ${k}">−</button><output>${plan.team[k].n}</output><button class="ghost" data-n="${k}" data-d="1" aria-label="One more in team ${k}">+</button></span></div>`).join('')}</div><div class="row"><button id="chk" class="go">Check this plan</button><span>${free < 0 ? `${-free} too many people used` : `${free} of ${s.N} people free`}</span></div>${res ? `<p class="verdict">${res.errs.length ? res.errs.map(esc).join(' ') : res.saved === 4 ? 'All four problems solved in time.' : `${res.saved} of 4 solved in time. Change something and check again.`}</p>` : ''}`;
        };
        box.onclick = e => {
          const b = e.target.closest('button'); if (!b) return; const u = b.dataset.up, k = b.dataset.n; res = null;
          if (u) [plan.order[u - 1], plan.order[u]] = [plan.order[u], plan.order[u - 1]]; else if (k) plan.team[k].n = Math.max(0, Math.min(10, plan.team[k].n + +b.dataset.d)); else { res = GTO.judge(s, plan); tries++; best = Math.max(best, res.saved); }
          show();
        };
        box.onchange = e => { const d = e.target.dataset; if (d.of) plan.of[d.of] = e.target.value; if (d.tr) plan.team[d.tr].tr = e.target.value; res = null; show(); }; show();
      }
    });
    best = Math.max(best, GTO.judge(s, plan).saved);
    const t = record('gpe', { seed: s.seed, title: s.t, x: w.x || '', best, tries, lead: plan.order[0] === 0, pc: best * 25 }), ref = GTO.judge(s, s.ref);
    const f = await phase({
      name: name + ': review', wide: true, body: `<h2>${best} of 4 solved${tries > 1 ? `, after ${tries} checks` : ''}</h2>${plan.order[0] === 0 ? '' : `<p><b>You did not put “${esc(s.p[0].t)}” first.</b> A life at risk leads the list, whatever else is urgent.</p>`}<h3>One plan that works</h3><ul>${[...'ABC'].filter(k => s.ref.order.some(i => s.ref.of[i] === k)).map(k => `<li><b>${GTO.TR[s.ref.team[k].tr][0]}, ${ppl(s.ref.team[k].n)}:</b> ${s.ref.order.filter(i => s.ref.of[i] === k).map(i => `${esc(s.p[i].t)} (done by ${clock(ref.rows[i].fin)})`).join(', then ')}.</li>`).join('')}</ul>${S.set.paper ? field('x', 'Type up your written plan if you want to keep it', { rows: 6 }) : ''}${ticks('self', ['My written plan gave a reason for the order.', 'Every person had a job, and a place to meet at the end.', 'I could explain the plan in one minute, pointing at the map.'])}`,
      foot: w.x ? copyBtn('Copy for a strict AI review', askAI('Group Planning Exercise plan', `Situation: ${s.who}\nRoads: ${s.roads.map(([a, b, d]) => `${s.names[a]} to ${s.names[b]} ${d} km`).join('; ')}\nProblems:\n${s.p.map(p => `- ${p.t} at ${s.names[p.at]}: ${p.d} Needs ${ppl(p.need)}, ${p.serve} min, deadline ${clock(p.dl)}.`).join('\n')}\nIt is 2:00 p.m.\nMy plan: ${w.x}`)) : ''
    });
    if (f.x) t.x = f.x; t.self = f.self.length; persist();
  },

  async pgt({ kind = 'Progressive Group Task' }) {
    const cmd = /Command|Final/.test(kind), seed = seedNow(), moves = [], t0 = performance.now(); let c = GTO.course(seed, level()), at = 'S', how = 'step', bad = 0, note = '', twisted = false, ok = false; const best = c.best;
    await phase({
      name: kind, secs: 300, wide: true, soft: true, next: 'Give up this one', body: '<div id="ob"></div>', mount(R, done) {
        const box = $('#ob');
        const show = () => {
          box.innerHTML = `<p class="qn">Take the group from the start line to the finish line. Say each idea aloud before you try it.</p><div class="row tools" role="group" aria-label="Way across">${[['step', 'Step or jump', 1], ['plank', `Plank, ${c.m.plank} ft`, c.m.plank], ['balli', `Balli, ${c.m.balli} ft`, c.m.balli], ['cant', 'Plank tied to balli', c.m.plank && c.m.balli && c.m.rope]].map(([k, l, on]) => `<button data-h="${k}" class="${how === k ? 'on' : ''}" aria-pressed="${how === k}" ${on ? '' : 'disabled'}>${on ? l : l.replace(/, 0 ft/, ' gone')}</button>`).join('')}</div><p class="verdict" aria-live="polite">${esc(note) || 'Choose a way across, then the next structure. One square is 2 ft.'}</p>${courseMap(c, at, moves)}<p class="hint">You can step up to 4 ft. Material needs a foot of overlap; tied together it needs 5. White takes people and material, blue takes people only, red takes nothing.</p>`;
        };
        const go = b => {
          const w = GTO.why(c, at, b, how); if (w) { bad++; note = w; beep(220, .2); return show(); }
          moves.push([at, b, how]); at = b; note = `Across in ${plural(moves.length, 'move')}. Bring the material forward.`; beep(660, .1);
          if (b === 'F') { ok = true; bell(); show(); return setTimeout(() => done('across'), 700); }
          if (cmd && !twisted && moves.length === 2) { twisted = true; const x = GTO.twist(c, at, seed); if (x) { c = x[0]; note = 'GTO: ' + x[1]; how = 'step'; bell(); } }
          show();
        };
        const pick = e => { if (ok) return; const n = e.target.closest?.('[data-to]'), h = e.target.closest?.('[data-h]'); if (h) { how = h.dataset.h; show(); } if (n) go(n.dataset.to === 'F' ? 'F' : +n.dataset.to); };
        box.onclick = pick; box.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('g[data-to]')) { e.preventDefault(); pick(e); } }; show();
      }
    });
    const secs = Math.round((performance.now() - t0) / 1000), t = record('pgt', { kind, ok, moves: moves.length, best, bad, secs, pc: ok ? Math.max(40, 100 - bad * 8 - Math.max(0, moves.length - best - (twisted ? 2 : 0)) * 5) : 0 });
    const f = await phase({ name: kind + ': review', body: `<h2>${ok ? `Across in ${mmss(secs)}` : 'Not across this time'}</h2>${checkList([['Reached the finish line', ok, ''], ['No more than two failed ideas', bad <= 2, `${bad} failed`], ['Close to the shortest way', ok && moves.length <= best + 2, `${moves.length} moves, shortest ${best}`]])}${field('x', cmd ? 'You are the commander. Which two people would you call, and what would you tell each of them?' : 'Explain your solution to the group in three short sentences', { rows: 4 })}${ticks('self', ['I had a second idea before the first one failed.', 'I stayed calm when it failed.', cmd ? 'I would ask my helpers for ideas and still decide myself.' : 'I would accept a better idea from another member at once.'])}` });
    t.x = f.x; t.self = f.self.length; persist();
  },

  /* ---------- speaking ---------- */
  async lect() {
    const card = BANK.LECT[draw('lect', BANK.LECT.length, 1)[0]], name = NAME.lect;
    const c = await phase({ name: name + ': the card', secs: 30, next: 'Take this topic', body: `<h2>Choose one topic</h2>${radios('t', card.map((x, i) => [i, x]), 1, 'col')}<p class="hint">The first is the hardest, the last the easiest.</p>` }), topic = card[+c.t];
    const p = await phase({ name: name + ': prepare', secs: 180, next: 'I am ready to speak', body: `<h2>${esc(topic)}</h2>${field('a', 'Opening: why should this group care?', { rows: 2, auto: 1 })}${field('b', 'Three points, one example each', { rows: 5 })}${field('c', 'Your own view, in one sentence', { rows: 2 })}` }); bell();
    const v = await speak({ name: name + ': speak', secs: 180, bellAt: 150, next: 'I have finished', hall: true, body: `<div class="officer"><p>${esc(topic)}</p><small>Stand up. The bell rings with 30 seconds left.</small></div>` }); bell();
    const secs = secsOf(v), t = record('lect', { topic, plan: [p.a, p.b, p.c], v: slim(v.voice), secs, pc: Math.min(100, Math.round(secs / 180 * 100)) });
    const f = await phase({ name: name + ': review', body: `<h2>${esc(topic)}</h2>${heardBack(v.voice)}${checkList([['Filled at least 2½ minutes', secs >= 150, mmss(secs)], ...(v.voice ? [['No silence longer than 6 seconds', v.voice.longest <= 6, v.voice.longest + ' s']] : [])])}${ticks('self', ['I opened with a reason to listen.', 'Each point had an example.', 'I ended with a view of my own.', 'I looked up, not at my notes.'])}${olqPick('Which qualities did you show?')}` });
    Object.assign(t, { self: f.self.length, olq: f.olq.slice(0, 3) }); persist();
  },
  async int({ n = 6 }) {
    const r = Rng(seedNow()), name = NAME.int, fill = q => { let ok = true; const x = q.replace(/\{(\w+)\}/g, (_, k) => S.piq[k] || (ok = false, '')); return ok && x; };
    const old = new Set(of('int').slice(-3).flatMap(t => t.a.map(x => x[0]))), areas = Object.keys(BANK.ASK), qs = [], cut = x => x.replace(/\.$/, '');
    const byArea = [areas[0], ...r.shuffle(areas.slice(1))].map(k => r.shuffle(BANK.ASK[k].map(fill).filter(q => q && !old.has(q))));
    for (let i = 0; qs.length < n && i < 8; i++) for (const l of byArea) if (qs.length < n && l[i]) qs.push(l[i]);
    // the officer has read your journal and your tests
    const deeds = of('journal').filter(t => t.deed), sr = of('srt').flatMap(t => t.a).filter(x => x[1]);
    if (deeds.length && n > 3) { const d = r.pick(deeds); qs[2] = `On ${nice(d.on)} you wrote this in your journal: ${cut(d.deed)}. Tell me the full story.`; }
    if (sr.length && n > 5) { const x = r.pick(sr); qs[4] = `You were given this situation. ${x[0].replace(/ You…$/, '')} You wrote: ${cut(x[1])}. When did something like that really happen to you?`; }
    const MORE = ['What did you learn from it that you have used since?', 'What would the other person say about it?', 'And what happened after that?', 'What did it cost you?', 'Why did you choose that and not something else?'], a = [], clips = [];
    const put = async (label, q, secs) => { await hear(label, q); const v = await speak({ name: label, secs, next: 'I have answered', body: `<p class="sit">${esc(q)}</p>` }); a.push([q, secsOf(v), '']); clips.push(v.voice?.url); return secsOf(v); };
    for (const [i, q] of qs.entries()) {
      const sec = await put(`${name}: question ${i + 1} of ${qs.length}`, q, 120);
      if (sec < 15 || r() < .4) await put(name + ': follow-up', sec < 15 ? 'You were brief. Give me one example, with the place and the people.' : r.pick(MORE), 60);
    }
    const t = record('int', { a, pc: pctOf(a, x => x[1] >= 15) });
    const f = await phase({ name: name + ': review', wide: true, body: `<h2>What really happened?</h2><p>For each answer, note the true incident that proves it. These notes become your own answer bank.</p>${a.map(([q, s], i) => `<article class="qa"><p><b>${esc(q)}</b> <small>${mmss(s)}</small></p>${clips[i] ? `<audio controls src="${clips[i]}"></audio>` : ''}${field('n' + i, 'The incident: place, people, what I did, result', { rows: 2 })}</article>`).join('')}${ticks('self', ['I said “I do not know” instead of guessing.', 'Nothing I said would surprise my family.', 'I answered the question that was asked.'])}${olqPick('Which qualities did your answers prove?')}` });
    a.forEach((x, i) => x[2] = f['n' + i]); Object.assign(t, { self: f.self.length, olq: f.olq.slice(0, 3) }); persist();
  },
  async ciq() {
    const c = BANK.CIQ[draw('ciq', BANK.CIQ.length, 1)[0]], name = NAME.ciq; await hear(name, c.q.join(', ') + '.', 0, !S.set.sound || !voices.length);
    const v = await speak({ name, secs: 240, next: 'I have answered', body: `<h2>Answer the whole chain, in order</h2><p>Topic: ${esc(c.t)}. There were ${c.q.length} parts.</p>` }), t = record('ciq', { topic: c.t, v: slim(v.voice) });
    const f = await phase({ name: name + ': review', body: `<h2>Which parts did you answer?</h2>${heardBack(v.voice)}${ticks('got', c.q)}${olqPick('Which qualities did you show?')}` });
    Object.assign(t, { got: f.got.length, of: c.q.length, pc: Math.round(f.got.length / c.q.length * 100), olq: f.olq.slice(0, 3) }); persist();
  },
  async conf({ n = 4 }) {
    const name = NAME.conf, a = [];
    for (const i of draw('conf', BANK.CONF.length, n)) { const q = BANK.CONF[i]; await hear(name, q, a.length); const v = await speak({ name, secs: 60, next: 'I have answered', body: `<p class="sit">${esc(q)}</p>` }); a.push([q, secsOf(v), '']); }
    const t = record('conf', { a }), f = await phase({ name: name + ': after you leave the room', body: `${field('best', 'The task where you were most yourself', { rows: 2 })}${field('worst', 'The task that went badly, and your part in it', { rows: 2 })}${field('next', 'What will you do about it this month?', { rows: 2 })}${olqPick('What would the board agree on about you?')}` });
    Object.assign(t, { best: f.best, worst: f.worst, next: f.next, olq: f.olq.slice(0, 3) }); persist();
  },

  /* ---------- around the tests ---------- */
  async news() {
    const f = await phase({ name: NAME.news, secs: 420, next: 'Save this item', body: `<h2>One item from this week</h2>${field('h', 'What happened?', { rows: 2, auto: 1 })}${field('w', 'Why does it matter to India?', { rows: 2 })}${field('b', 'What do the two sides say?', { rows: 3 })}${field('m', 'What is your own view?', { rows: 2 })}` });
    if (f.h) record('news', { h: f.h, w: f.w, b: f.b, m: f.m });
  },
  async piq() {
    const f = await phase({ name: NAME.piq, next: 'Save my file', body: `<h2>The form behind every interview</h2><p>Your interview questions are built from this. Write only what is true. It stays on this device.</p>${BANK.PIQ.map(([k, l, h]) => field(k, l, { hint: h, val: S.piq[k] })).join('')}` });
    BANK.PIQ.forEach(([k]) => S.piq[k] = f[k]); persist();
  },
  async journal() {
    const f = await phase({ name: NAME.journal, next: 'Close the day', body: `<h2>Before you close the day</h2>${field('deed', 'One thing you did today that nobody told you to do', { rows: 3, auto: 1, hint: 'Small is fine. Place, people, what you did. The interviewer in this app will ask you about it.' })}<label class="fld">Which quality did it need?<select name="q"><option value="">Choose one</option>${QUAL.map(q => `<option>${esc(q)}</option>`).join('')}</select></label>${field('good', 'What went better than last time?', { rows: 2 })}${field('next', 'One thing to change tomorrow', { rows: 2 })}` });
    if (f.deed || f.good || f.next) record('journal', { deed: f.deed, q: f.q, good: f.good, next: f.next });
  },
  async week() {
    const from = ahead(-6), l = S.tries.filter(t => t.on >= from), ins = insights(), told = l.filter(t => t.k === 'journal' && t.next);
    const f = await phase({ name: NAME.week, next: 'Set this for next week', body: `<h2>Your week</h2><p>${plural(S.sessions.filter(s => s.on >= from).length, 'session')} finished and ${plural(l.filter(t => t.pc !== undefined).length, 'test')} attempted in seven days.</p>${told.length ? `<h3>What you told yourself to change</h3><ul>${told.map(t => `<li>${esc(t.next)}</li>`).join('')}</ul>` : ''}${ins.length ? `<h3>What the Mirror shows</h3><ul>${ins.map(x => `<li><b>${esc(x[0])}.</b> ${esc(x[1])}</li>`).join('')}</ul>` : ''}${field('fix', 'The one thing you will repair next week', { rows: 2, auto: 1 })}` });
    if (f.fix) record('week', { fix: f.fix });
  }
};

/* ---------- drawings for the planning tests ---------- */
const clock = m => { const t = 14 * 60 + m, h = Math.floor(t / 60); return `${(h + 11) % 12 + 1}:${String(t % 60).padStart(2, '0')}`; };
const upright = () => innerWidth < 640; // on a phone both drawings are turned so the whole width fits
function gpeMap(s) {
  const up = upright(), A = i => [30 + s.xy[i][0] * 24, 30 + s.xy[i][1] * 26], P = i => up ? A(i).reverse() : A(i), mid = (A(1)[0] + A(2)[0]) / 2, V = (x, y) => up ? `${y} ${x}` : `${x} ${y}`;
  return `<div class="scroll"><svg class="map" viewBox="0 0 ${V(570, 400)}" role="img" aria-label="Map of ${esc(s.names.join(', '))}"><path class="water" d="M${V(mid - 30, 0)}C${V(mid + 50, 90)} ${V(mid - 60, 180)} ${V(mid + 6, 250)}S${V(mid - 20, 350)} ${V(mid + 30, 400)}"/>${s.roads.map(([i, j]) => `<path class="road" d="M${P(i)}L${P(j)}"/>`).join('')}${s.roads.map(([i, j, d]) => { const p = P(i), q = P(j); return `<g transform="translate(${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2})"><rect x="-21" y="-11" width="42" height="21" rx="3"/><text y="5">${d} km</text></g>`; }).join('')}${s.names.map((n, i) => { const [x, y] = P(i); return `<circle cx="${x}" cy="${y}" r="${i ? 8 : 11}" class="${i ? '' : 'home'}"/><text class="nm" x="${Math.max(58, Math.min(up ? 342 : 512, x))}" y="${y + (y > (up ? 470 : 300) ? 30 : -17)}">${esc(n)}</text>`; }).join('')}</svg></div>`;
}
function courseMap(c, at, moves) {
  const k = 20, H = c.H * k, W = c.W * k, NM = { w: 'white', b: 'blue', r: 'red' }, up = upright(), V = (x, y) => up ? `${y} ${x}` : `${x} ${y}`;
  const bar = (x, w, more) => up ? `<rect x="-8" y="${x}" width="${H + 16}" height="${w}" ${more}/>` : `<rect x="${x}" y="-8" width="${w}" height="${H + 16}" ${more}/>`, turn = d => up ? '' : ` rotate(${d})`;
  const pos = (n, o) => typeof n === 'number' ? [c.n[n].x * k, c.n[n].y * k] : [n === 'S' ? 0 : W, typeof o === 'number' ? c.n[o].y * k : H / 2]; // people leave and reach the lines straight across
  return `<div class="scroll"><svg class="course ${up ? 'up' : ''}" viewBox="${V(-70, -8)} ${V(W + 140, H + 16)}" role="group" aria-label="Obstacle"><defs><pattern id="gd" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40"/></pattern></defs>${bar(-70, 70, 'class="ground"')}${bar(W, 70, 'class="ground"')}<rect width="${up ? H : W}" height="${up ? W : H}" fill="url(#gd)"/><text transform="translate(${V(-30, H / 2)})${turn(-90)}">Start</text><g data-to="F" tabindex="0" role="button" aria-label="Finish line">${bar(W, 70, 'fill="transparent"')}<text transform="translate(${V(W + 30, H / 2)})${turn(90)}">Finish</text></g>${moves.map(([a, b, h]) => `<path class="mv-${h}" d="M${V(...pos(a, b))}L${V(...pos(b, a))}"/>`).join('')}${c.n.map((n, i) => `<g data-to="${i}" tabindex="0" role="button" aria-label="Structure ${i + 1}, ${NM[n.c]}" class="st ${n.c} ${at === i ? 'here' : ''}" transform="translate(${V(n.x * k, n.y * k)})"><circle r="26" fill="transparent" stroke="none"/><circle r="15"/><text y="5">${i + 1}</text></g>`).join('')}</svg></div>`;
}
