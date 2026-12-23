/* ---------- three blocks a day, each started and resumed on its own ---------- */
const BLOCK = { scr: ['Screening', 'Reasoning and picture perception, as on the first day at the board.'], st2: ['After screening in', 'Psychology, group tasks and interview, one or two tests a day.'], exam: ['Written exams', 'CDS and AFCAT papers, in parts you can take at different times.'] };
const ST2 = ['tat', 'wat', 'srt', 'sdt', 'gd', 'gpe', 'pgt', 'lect', 'int', 'ciq', 'conf', 'piq', 'journal'];
const MIN = { brief: () => 2, mist: () => 5, oir: o => o.n * .4 + (o.full ? 1 : 0), def: o => o.n * .4 + 1, ppdt: () => 10, tat: o => o.n * 5.7, wat: o => o.n / 4 + 4, srt: o => o.n / 2 + 5, sdt: () => 18, piq: () => 10, int: o => o.n * 2.5 + 2, ciq: () => 6, gd: () => 11, gpe: () => 24, pgt: () => 6, lect: () => 8, news: () => 7, conf: () => 8, week: () => 5, journal: () => 4, exam: o => o.n * (PACE[o.sec] || 60) / 60 + 3, mock: o => o.n * 1.2 + 4, paper: o => { const p = QB.real.get(o.id); return p ? o.n * p.mins / p.total + 3 : 30; } };
const blockN = b => S.sessions.filter(s => s.b === b).length + 1;
const blocks = () => Object.keys(BLOCK).filter(b => b !== 'exam' || S.set.exams.length);

function weakKinds() {
  const all = [['oir', { n: 24, weak: 1 }], ['ppdt'], ['tat', { n: 3 }], ['wat', { n: 40 }], ['srt', { n: 20 }], ['gd'], ['gpe'], ['pgt', { kind: 'Command Task' }], ['lect'], ['int', { n: 5 }], ['ciq']];
  const sc = k => { const l = of(k).filter(t => t.pc !== undefined).slice(-3); return l.length ? avg(l.map(t => t.pc)) : 0; };
  return all.map(x => [x, sc(x[0])]).sort((a, b) => a[1] - b[1]);
}
const examSecs = () => { const x = S.set.exams; return [...new Set([...(x.length ? ['eng', 'gk', 'def', 'ca'] : []), ...(x.includes('cds') ? ['math'] : []), ...(x.includes('afcat') ? ['num', 'rma'] : [])])]; };
const secAcc = sec => { const r = of('exam', 'def').slice(-30).flatMap(rowsOf).filter(x => secOf(x[0]) === sec).slice(-60); return r.length ? avg(r.map(x => x[2])) : .5; };
function examPlan(d, n) {
  const x = S.set.exams, cds = x.includes('cds'), af = x.includes('afcat'), wk = Math.ceil(n / 7), E = (sec, n, mark = 'cds') => ['exam', { sec, n, mark }];
  const maths = cds ? E('math', 20) : af ? E('num', 20, 'afcat') : E('gk', 20), reason = af ? E('rma', 30, 'afcat') : E('def', 20), due = S.wrong.some(w => w.due <= today()) ? [['mist', { n: 10 }]] : [];
  const long = af && (!cds || wk % 2) ? ['mock', { n: 50 }] : cds ? E('math', 45) : E('gk', 55), weakest = examSecs().sort((a, b) => secAcc(a) - secAcc(b))[0];
  return [[maths, E('eng', 30)], [E('gk', 30), reason], [E('eng', 30), maths], [long], [...due, E('gk', 30), maths], [E('eng', 30), E('ca', 20), E('def', 15)], [...due, nextPaper() || E(weakest, 40, ['num', 'rma'].includes(weakest) ? 'afcat' : 'cds')]][d];
}
// the next 40 questions of a real paper for a section you prepare for, oldest untried part first
function nextPaper() {
  const ok = new Set(examSecs()), done = new Set(of('exam').filter(t => t.paper).map(t => t.paper + ':' + (t.from || 0)));
  for (const p of [...QB.real.values()].filter(p => ok.has(p.sec)).sort((a, b) => b.year - a.year)) for (let from = 0; from < usableQ(p).length; from += 40) if (!done.has(p.id + ':' + from)) return ['paper', { id: p.id, from, n: Math.min(40, usableQ(p).length - from) }];
}
function plan(b, n) {
  const w = progWeek(n), lv = Math.min(3, (w <= 2 ? 1 : w <= 6 ? 2 : 3) + S.set.level - 1), d = (n - 1) % 7;
  const tell = (...k) => S.set.strict || w > 4 ? [] : k.map(k => ['brief', { k }]), due = S.wrong.some(x => x.due <= today()) ? [['mist', { n: 10 }]] : [];
  const p = b === 'exam' ? examPlan(d, n) : {
    // real booklets: about 40-55 questions in 15-20 minutes each, two of them, then the picture
    scr: [
      () => [...tell('oir'), ['oir', { n: 50 }], ...tell('ppdt'), ['ppdt']],
      () => [['oir', { n: 35, kind: 'v' }], ['oir', { n: 20, weak: 1 }], ...due],
      () => [['oir', { n: 50 }], ['ppdt']],
      () => [['oir', { n: 36, full: 1 }], ['oir', { n: 36, full: 1 }]],
      () => [...due, ['oir', { n: 35, kind: 'n' }], ['ppdt']],
      () => [['oir', { n: 50 }], ['ppdt']],
      () => [['oir', { n: 45, full: 1 }], ['ppdt']]
    ],
    st2: [
      () => [...tell('tat'), ['tat', { n: 3 }], ...tell('wat'), ['wat', { n: 40 }]],
      () => [...tell('srt'), ['srt', { n: 20 }], ...tell('int'), ['int', { n: 5 }]],
      () => [['wat', { n: 60 }], ['srt', { n: 15 }]],
      () => [...tell('gpe'), ['gpe'], ['pgt', { kind: lv > 1 ? 'Command Task' : 'Progressive Group Task' }]],
      () => w === 1 && !S.piq.town ? [['piq'], ['sdt']] : [...tell('sdt'), ['sdt'], ['ciq'], ['journal']],
      () => [...tell('gd'), ['gd'], ...tell('lect'), ['lect'], ['pgt', { kind: 'Half Group Task' }], ['journal']],
      () => [['tat', { n: 4, blank: 1 }], ['conf', { n: 3 }]]
    ]
  }[b][d]();
  return p.map(([k, o = {}]) => ({ k, o, m: Math.round(MIN[k](o)) }));
}
const labelOf = s => s.k === 'brief' ? 'How it works: ' + NAME[s.o.k] : s.k === 'paper' ? `${QB.real.get(s.o.id)?.name || 'Past paper'}, ${s.o.n}` : s.k === 'exam' ? `${SEC[s.o.sec]}, ${s.o.n}` : s.k === 'pgt' && s.o.kind ? s.o.kind : NAME[s.k] + ({ v: ', verbal', n: ', non-verbal' }[s.o.kind] || '') + (s.o.n && !['int', 'conf', 'mist'].includes(s.k) ? `, ${s.o.n}` : '') + (s.o.weak ? ' from weak areas' : '') + (s.o.full ? ', full test' : '');

// a multiple-choice step handed in with nothing answered was skipped, not done
const blank = t => t.k === 'oir' ? t.a.every(r => r[5] == null) : !!t.mark && Array.isArray(t.q) && t.q.every(r => r[1] == null);
async function runBlock(b) {
  const n = blockN(b); if (n > dayNow()) return toast(`Finish the other parts of day ${dayNow()} first.`);
  if (S.cur[b]?.n !== n) S.cur[b] = { n, i: 0, used: 0, steps: plan(b, n) }; const cur = S.cur[b]; persist();
  const ok = await enter(`${BLOCK[b][0]} ${n}`, async () => {
    Room.n = n;
    while (cur.i < cur.steps.length) {
      const s = cur.steps[cur.i], t0 = Date.now(), tb = S.tries.length, wb = S.wrong.length; Room.title = `Part ${cur.i + 1} of ${cur.steps.length}`;
      await T[s.k](s.o); const skip = S.tries.slice(tb).filter(blank);
      if (skip.length) { skip.forEach(t => S.tries.splice(S.tries.indexOf(t), 1)); S.wrong.splice(wb); persist(); if (confirm('Nothing was answered, so this part does not count and the day stays open. Try it again now?')) continue; throw new Left(); }
      cur.used += Math.min((Date.now() - t0) / 1000, s.m * 120); cur.i++; persist();
    }
    S.sessions.push({ n, b, on: today(), mins: Math.max(1, Math.round(cur.used / 60)) }); delete S.cur[b]; persist(); bell();
  });
  if (ok) toast(dayNow() > n ? `Day ${n} is complete. Day ${n + 1} is ready whenever you are.` : `${BLOCK[b][0]} is done. The rest of day ${n} is waiting.`);
}
const free = (k, o = {}) => enter('Free practice', async () => { if (!S.set.strict && BANK.BRIEF[k] && !of(k).length) await T.brief({ k }); await T[k](o); });

/* ---------- pages ---------- */
const bib = n => { const s = String(n); return `<svg class="bib" viewBox="0 0 320 372" role="img" aria-label="Chest number ${n}"><path d="M66 74L52 334Q174 358 296 332L280 74Z" fill="rgb(0,0,0)" opacity=".22"/><path d="M96 0Q92 34 84 66M224 0Q228 34 236 66" fill="none" stroke="#e9edf3" stroke-width="15"/><path d="M48 60Q160 82 272 60L286 320Q160 346 34 320Z" fill="#fff"/><path d="M272 60L286 320Q252 328 222 331Q238 196 228 67Z" fill="#dde4ee"/><path d="M34 320L48 60Q60 63 72 65Q58 200 64 326Z" fill="#eef2f7"/><path d="M40 208L6 226M280 208L314 222" stroke="#e9edf3" stroke-width="9" stroke-linecap="round"/><path d="M56 74Q160 95 264 74M46 306Q160 330 274 306" fill="none" stroke="#b9c4d4" stroke-width="2" stroke-dasharray="7 6"/><text x="160" y="${s.length > 2 ? 248 : 268}" text-anchor="middle" font-size="${s.length > 2 ? 150 : 205}">${n}</text></svg>`; };
const go = h => location.hash = h;
const daysTo = s => Math.round((new Date(s + 'T00:00') - new Date(today() + 'T00:00')) / 864e5);
const when = s => new Date(s + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
let LIVE = null, pendingQ = null; // pendingQ: {sec, text} to fill into Your own questions // LIVE: data/live.json, refreshed every morning by .github/workflows/update.yml
// exam dates: UPSC's own list from LIVE beats the dates typed into facts.js
const examDates = () => {
  const up = (LIVE?.exams || []).filter(x => x.date >= today()).map(x => [x.exam, x.name, x.date, x.deadline >= today() ? `Apply by ${x.deadlineText}.` : 'Applications closed.', 'https://upsc.gov.in/examinations/active-exams']);
  return [...FACTS.dates.filter(x => !up.some(u => u[1] === x[1])), ...up].filter(x => x[2] >= today()).sort((a, b) => a[2] < b[2] ? -1 : 1);
};

function streak() { const days = new Set(S.sessions.map(s => s.on)); let k = 0, d = days.has(today()) ? 0 : -1; while (days.has(ahead(d - k))) k++; return k; }
const setupForm = () => `<fieldset class="set"><legend>Where you stand</legend>${radios('level', [[1, 'Starting from zero'], [2, 'I know some tests'], [3, 'I practise already']], S.set.level - 1)}</fieldset><fieldset class="set"><legend>How long is the programme?</legend>${radios('target', [[4, '4 weeks'], [8, '8 weeks'], [12, '12 weeks']], [4, 8, 12].indexOf(S.set.target))}</fieldset><fieldset class="set"><legend>How strict?</legend>${radios('strict', [[0, 'Explain, then test'], [1, 'Board conditions: no explanations, no pause']], +S.set.strict)}</fieldset><fieldset class="set"><legend>How do you write?</legend>${radios('paper', [[0, 'I type'], [1, 'On paper, as at the board']], +S.set.paper)}</fieldset><fieldset class="set"><legend>Sound and voices</legend>${radios('sound', [[1, 'On'], [0, 'Off']], +!S.set.sound)}</fieldset><fieldset class="set"><legend>Written exams you are preparing for</legend><fieldset class="chips">${[['cds', 'CDS: IMA, INA, AFA'], ['ota', 'CDS: OTA'], ['afcat', 'AFCAT']].map(([v, l]) => `<label><input type="checkbox" name="exams" value="${v}" ${S.set.exams.includes(v) ? 'checked' : ''}><span>${l}</span></label>`).join('')}</fieldset></fieldset>${field('board', 'Date of your SSB, if you have one', { type: 'date', val: S.set.board })}`;
function readSetup(root) {
  const v = n => $(`[name="${n}"]:checked`, root)?.value; const target = +v('target');
  Object.assign(S.set, { level: +v('level'), target, strict: v('strict') === '1', paper: v('paper') === '1', sound: v('sound') === '1', board: $('[name="board"]', root).value, exams: $$('[name="exams"]:checked', root).map(e => e.value) }); S.ready = true;
  for (const b in S.cur) if (!S.cur[b].i) delete S.cur[b]; persist(); // plans not yet started follow the new settings
}

const PAGE = {
  today() {
    if (!S.ready) return `<section class="hero"><div class="lead"><h1>Your number is ready</h1><p>Three parts a day: screening, the tests after screening in, and the written exams. Take them in any order, at any time. Nothing leaves this device.</p><form id="setup">${setupForm()}<button class="go">Pin the number on</button></form></div><div class="flag">${bib(1)}</div></section>`;
    const n = dayNow(), N = totalDays(), bs = blocks(), justDone = n > 1 && S.sessions.some(s => s.n === n - 1 && s.on === today() && bs.includes(s.b)), next = S.set.exams.map(e => examDates().find(x => x[0] === e)).filter(Boolean).sort((a, b) => a[2] < b[2] ? -1 : 1), fresh = LIVE ? LIVE.news.filter(x => x.d >= ahead(-1) && !S.read.includes(x.id)).length : 0;
    const left = S.set.board ? daysTo(S.set.board) : -1, th = thoughts().length, sp = of('lect', 'gd', 'int', 'ciq', 'conf').length, dd = of('journal').filter(t => t.deed).length;
    const weak = [...weakKinds().filter(x => of(x[0][0]).length).slice(0, 2).map(([[k, o = {}], v]) => [NAME[k], v, k, o]), ...examSecs().map(s => [s, Object.entries(topicStats(s)).filter(x => x[1].n >= 8).sort((a, b) => a[1].acc - b[1].acc)[0]]).filter(x => x[1]).sort((a, b) => a[1][1].acc - b[1][1].acc).slice(0, 2).map(([s, [tp, v]]) => [`${SEC[s]}: ${tp}`, v.acc * 100, 'exam', { sec: s, n: 15, mark: ['num', 'rma'].includes(s) ? 'afcat' : 'cds' }])];
    const card = b => {
      const cur = S.cur[b], wait = blockN(b) > n, steps = cur ? cur.steps : plan(b, blockN(b)), mins = steps.slice(cur?.i || 0).reduce((t, s) => t + s.m, 0);
      return `<article class="block ${wait ? 'done' : ''}"><h2>${BLOCK[b][0]}</h2><p>${wait ? `<b>Done for day ${n}.</b> Day ${n + 1} opens when the other parts of day ${n} are finished.` : esc(BLOCK[b][1])}</p>${wait ? '' : `<ol class="parts">${steps.map((s, i) => `<li class="${cur && i < cur.i ? 'done' : ''}"><span>${esc(labelOf(s))}</span><b>${s.m}<small> min</small></b></li>`).join('')}</ol>`}<div class="row">${wait ? '<a class="btn ghost" href="#practice">Practise freely meanwhile</a>' : `<button class="go" data-block="${b}">${cur ? `Continue at part ${cur.i + 1}` : 'Begin'}</button><small>Day ${n} of ${N}, about ${mins} min</small>`}</div></article>`;
    };
    return `<section class="hero"><div class="lead">${PEOPLE().length > 1 ? `<p class="who">Practising as <b>${esc(whoName())}</b> · <a href="#settings/people">change</a></p>` : ''}<h1>Day ${n}</h1><p>${justDone ? `Day ${n - 1} is complete. Day ${n} is ready whenever you are; tomorrow is fine.` : `${bs.length === 3 ? 'Three' : 'Two'} parts, in any order, at any time of the day. The day moves on only when all of them are finished, and a part you leave halfway waits for you.`}${left >= 0 ? ` Your board is ${left ? `in ${plural(left, 'day')}` : 'today'}.` : ''}</p>${next.length ? `<p>${next.map(x => `${esc(x[1])} is in ${plural(daysTo(x[2]), 'day')}${/^Apply/.test(x[3]) ? ` (${esc(x[3].replace(/\.$/, '').replace(/^A/, 'a'))})` : ''}.`).join(' ')} <a href="#exams">What each exam asks</a></p>` : ''}${fresh ? `<p><a href="#news">Current affairs: ${fresh} new since yesterday</a></p>` : ''}${S.live ? `<p>You left <b>${esc(S.live.name)}</b> halfway on ${nice(S.live.on)}. Start the same test again and it carries on from question ${S.live.i + 1}.</p>` : ''}<p><a class="btn quiet" href="#day/${today()}">Today's results, question by question</a></p></div><div class="flag">${bib(n)}</div></section>
      <section class="band blocks">${bs.map(card).join('')}</section>
      <section class="band"><h2>${N} days in the programme</h2><p>A day moves on only when all its parts are finished. Skip one and you stay on that day, so nothing is missed${streak() > 1 ? `. You have practised ${streak()} days in a row` : ''}.</p>${roster()}</section>
      <section class="strands"><a href="#mirror" class="t"><h2>Thought <span lang="hi">मनसा</span></h2><p>The psychologist reads what you write.</p><b>${th}</b><small>answers written</small></a><a href="#mirror" class="w"><h2>Word <span lang="hi">वाचा</span></h2><p>The interviewing officer hears what you say.</p><b>${sp}</b><small>times you spoke</small></a><a href="#mirror" class="d"><h2>Deed <span lang="hi">कर्मणा</span></h2><p>The GTO watches what you do.</p><b>${dd}</b><small>real deeds noted</small></a></section>
      <section class="band two"><div><h2>Needs work</h2>${weak.length ? `<ul class="plain">${weak.map(([l, v, k, o]) => `<li><div><b>${esc(l)}</b><small>${Math.round(v)}% on what can be counted, recent tries</small></div><button class="ghost" data-k="${k}" data-o="${esc(JSON.stringify(o))}">Practise</button></li>`).join('')}</ul>` : '<p>Finish your first tests and the weakest areas will be listed here.</p>'}</div><div><h2>What the Mirror says</h2>${insights().slice(0, 2).map(x => `<p><b>${esc(x[0])}.</b> ${esc(x[1])}</p>`).join('') || '<p>It compares what you write, what you say and what you do. It needs about twenty written answers before it can speak.</p>'}<p>${S.tries.length ? `Last backup: ${S.saved ? nice(S.saved) : 'never'}. <button class="link" data-do="backup">Download a backup</button>` : ''}</p></div></section>`;
  },

  practice() {
    const RANGE = [['Day 1: screening', [['oir', [['20 questions', { n: 20 }], ['Weak areas', { n: 20, weak: 1 }], ['Full 50', { n: 50 }]]], ['ppdt', [['One picture', {}]]]]], ['Day 2: psychology', [['tat', [['3 pictures', { n: 3 }], ['Full 12, last one blank', { n: 12, blank: 1 }]]], ['wat', [['20 words', { n: 20 }], ['Full 60', { n: 60 }]]], ['srt', [['15 situations', { n: 15 }], ['Full 60', { n: 60 }]]], ['sdt', [['15 minutes', {}]]]]], ['Days 3 and 4: group testing', [['gd', [['One discussion', {}]]], ['gpe', [['One plan', {}]]], ['pgt', ['Progressive Group Task', 'Half Group Task', 'Command Task', 'Final Group Task'].map(k => [k, { kind: k }])], ['lect', [['One topic', {}]]]]], ['Day 5: interview and conference', [['int', [['5 questions', { n: 5 }], ['12 questions', { n: 12 }]]], ['ciq', [['One chain', {}]]], ['conf', [['4 questions', { n: 4 }]]]]], ['Around the tests', [['def', [['15 questions', { n: 15 }]]], ['news', [['One item', {}]]], ['mist', [[`${S.wrong.filter(w => w.due <= today()).length} due`, { n: 20 }]]], ['journal', [['Write', {}]]]]]];
    const count = s => ({ oir: 'endless', math: 'endless', num: 'endless', rma: 'endless' })[s] || plural([...QB.items.values()].filter(x => x.sec === s).length + S.mine.filter(x => x.sec === s).length + (s === 'def' ? BANK.DEF.length : 0), 'question');
    const EX = [['eng', [10, 30, 120]], ['gk', [10, 30, 120]], ['math', [10, 25, 100]], ['num', [10, 20]], ['rma', [10, 30]], ['def', [15, 30]], ['ca', [15, 30]]];
    const written = `<h2 id="pw">Written exams</h2><ul class="plain">${EX.map(([s, l]) => `<li><div><b>${SEC[s]}</b><small>${count(s)}${['num', 'rma'].includes(s) ? ', AFCAT' : s === 'math' ? ', CDS' : ''}</small></div><div class="row">${l.map(n => `<button class="ghost" data-k="exam" data-o="${esc(JSON.stringify({ sec: s, n, mark: ['num', 'rma'].includes(s) ? 'afcat' : 'cds' }))}">${n >= 100 ? `Full paper, ${n}` : `${n} questions`}</button>`).join('')}</div></li>`).join('')}<li><div><b>${NAME.mock}</b><small>All four AFCAT sections in the real order, +3 and −1 marking</small></div><div class="row"><button class="ghost" data-k="mock" data-o='{"n":50}'>Half, 50 in 60 min</button><button class="ghost" data-k="mock" data-o='{"n":100}'>Full, 100 in 120 min</button></div></li>${pastPapers()}<li><div><b>Your own questions</b><small>${plural(S.mine.length, 'question')} added from news and notes</small></div><a class="btn ghost" href="#mine">Add or see them</a></li></ul>`;
    return `<section class="band"><h1>Practice any test</h1><p>Free practice counts in your progress but does not use up a chest number. The group obstacle race and the individual obstacles are physical, so they are not here.</p><nav class="jump" aria-label="Sections">${[...RANGE.map(([h], i) => [h, 'p' + i]), ['Written exams', 'pw'], ['Past papers', 'pp']].map(([h, id]) => `<button class="ghost" data-jump="${id}">${esc(h.replace(/^Days? [^:]*: (.)/, (_, c) => c.toUpperCase()))}</button>`).join('')}</nav>${RANGE.map(([h, l], i) => `<h2 id="p${i}">${h}</h2><ul class="plain">${l.map(([k, b]) => `<li><div><b>${esc(NAME[k])}</b><small>${esc(BANK.BRIEF[k]?.[0] || { def: 'Ranks, awards, operations and equipment.', mist: 'Questions you got wrong, returning until you know them.', journal: 'One real deed a day. The interviewer will ask about it.' }[k])}</small></div><div class="row">${b.map(([t, o]) => `<button class="ghost" data-k="${k}" data-o="${esc(JSON.stringify(o))}" ${t === '0 due' ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div></li>`).join('')}</ul>`).join('')}${written}</section>`;
  },

  exams() {
    const F = FACTS, mine = S.set.exams, when = s => new Date(s + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }), out = ' target="_blank" rel="noopener"';
    const btn = ([k, o, t]) => `<button class="ghost" data-k="${k}" data-o="${esc(JSON.stringify(o))}">${esc(t)}</button>`, table = r => `<table class="facts"><tbody>${r.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table>`;
    return `<section class="band"><h1>The exams</h1><p>What the official notices say. ${LIVE ? `CDS and NDA dates are read from upsc.gov.in every morning, last on ${when(LIVE.checked.slice(0, 10))}; the rest was checked on ${when(F.checked)}.` : `Checked on ${when(F.checked)}.`} Dates and numbers change: when a new notice comes out, the notice wins.</p>
      <nav class="jump" aria-label="Sections">${[['Coming up', 'x-dates'], ['How to prepare', 'x-plan'], ...F.exams.map(x => [x.name, 'x-' + x.id]), ['SSB', 'x-ssb'], ['Sources', 'x-src']].map(([t, id]) => `<button class="ghost" data-jump="${id}">${t}</button>`).join('')}</nav>
      <h2 id="x-dates">Coming up</h2><ul class="plain">${examDates().map(([e, name, on, note, src]) => `<li><div><b>${esc(name)}, ${when(on)}</b><small>${mine.includes(e) ? `In ${plural(daysTo(on), 'day')}. ` : ''}${esc(note)}${src ? ` <a href="${esc(src)}"${out}>Notice</a>` : ''}</small></div></li>`).join('') || '<li>No dates on file yet. Check upsc.gov.in and afcat.edcil.co.in.</li>'}</ul>
      <h2 id="x-plan">How to prepare</h2><ul class="plain">${F.plan.map(([w, t]) => `<li><div><b>${esc(w)}</b><small>${esc(t)}</small></div></li>`).join('')}</ul>
      ${F.exams.map(x => `<h2 id="x-${x.id}">${x.name}</h2>${table(x.rows)}${x.id === 'afcat' && LIVE?.afcat?.news?.length ? `<h3>Latest on afcat.edcil.co.in${LIVE.afcat.checked ? `, as of ${when(LIVE.afcat.checked)}` : ''}</h3><ul class="plain">${LIVE.afcat.news.map(s => `<li><small>${esc(s)}</small></li>`).join('')}</ul>` : ''}<div class="row">${x.practice.map(btn).join('')}${x.id === 'cds' ? '<a class="btn ghost" href="#practice/pp">Past papers</a>' : ''}</div>`).join('')}
      <h2 id="x-ssb">SSB</h2><p>${esc(F.ssb.news)}</p><ul class="plain">${F.ssb.tests.map(([k, t, [l, o]]) => `<li><div><b>${esc(NAME[k])}</b><small>${esc(t)}</small></div>${btn([k, o, l])}</li>`).join('')}</ul>
      <h3>Common screening mistakes</h3><ul class="plain">${F.ssb.mistakes.map(([w, t]) => `<li><div><b>${esc(w)}</b><small>${esc(t)}</small></div></li>`).join('')}</ul>
      <h2 id="x-src">Sources</h2><p>Every number here comes with its source in the full notes: ${F.notes.map(([t, f]) => `<a href="https://github.com/HIMANSHUBISHT7/ssb-practice/blob/main/${f}"${out}>${esc(t)}</a>`).join(', ')}. Official sites: <a href="https://upsc.gov.in"${out}>upsc.gov.in</a>, <a href="https://afcat.edcil.co.in"${out}>afcat.edcil.co.in</a>.</p></section>`;
  },

  news(f = '') {
    if (!LIVE) return `<section class="band"><h1>Current affairs</h1><p>${location.protocol === 'file:' ? 'Current affairs come from the website: open https://himanshubisht7.github.io/ssb-practice/ to see them.' : 'Loading. If nothing appears, connect to the internet once; the latest copy then stays on this device.'}</p></section>`;
    const read = new Set(S.read), all = LIVE.news, list = all.filter(x => !f || x.tag === f).slice(0, 200), days = [...new Set(list.map(x => x.d))];
    const chip = (k, l) => `<a class="btn ghost" href="#news${k ? '/' + k : ''}"${f === k ? ' aria-current="true"' : ''}>${l}&nbsp;<small>${all.filter(x => (!k || x.tag === k) && !read.has(x.id)).length}</small></a>`;
    return `<section class="band"><h1>Current affairs</h1><p>Updated automatically every morning, last on ${when(LIVE.checked.slice(0, 10))}. Read a few each day. Turn the ones worth remembering into questions: they then come up in your practice, first.</p>
      <nav class="jump" aria-label="Filter">${chip('', 'All')}${chip('defence', 'Defence')}${chip('india', 'India')}${chip('world', 'World')}</nav>
      ${days.map(d => `<h2>${when(d)}</h2><ul class="plain news">${list.filter(x => x.d === d).sort((a, b) => (b.tag === 'defence') - (a.tag === 'defence')).map(x => `<li class="${read.has(x.id) ? 'read' : ''}"><div><b${x.lang === 'hi' ? ' lang="hi"' : ''}>${esc(x.t)}</b><small>${x.src === 'pib' ? 'Government of India press release (PIB)' : 'Wikipedia, Current events'}${x.tag === 'defence' ? ' · Defence' : ''}${/^https:\/\//.test(x.link) ? ` · <a href="${esc(x.link)}" target="_blank" rel="noopener">Read more</a>` : ''}</small></div><div class="row"><button class="ghost" data-do="newsread" data-id="${esc(x.id)}">${read.has(x.id) ? 'Read ✓' : 'Mark read'}</button><button class="ghost" data-do="newsq" data-id="${esc(x.id)}">Make a question</button></div></li>`).join('')}</ul>`).join('') || '<p>Nothing here yet.</p>'}
      <p class="hint">World: Wikipedia, Portal:Current events, CC BY-SA 4.0. India: Press Information Bureau, Government of India; its feed gives headlines in Hindi.</p></section>`;
  },

  know(a) { return knowPage(a); },

  mirror() {
    const { rows, total } = strands(), h = habits(), ins = insights(), pc = x => Math.round(x * 100) + '%', mark = (on, v, w) => `<td class="${w}"><i class="${on ? 'on' : v ? 'some' : ''}"></i>${v || '–'}</td>`;
    const whole = QUAL.filter(q => { const s = shown(rows[q], total); return s.thought && s.word && s.deed; });
    return `<section class="band"><h1><span lang="hi">मनसा वाचा कर्मणा</span></h1><p>Three assessors study you separately: one reads your thoughts, one hears your words, one watches your deeds. They compare notes only at the end. This page compares yours first.</p>
      ${ins.length ? `<div class="find">${ins.map(x => `<article><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></article>`).join('')}</div>` : `<p class="empty">${total < 20 ? `The Mirror needs about twenty written answers. You have ${total}. One word test will do it.` : 'No pattern stands out yet. Keep writing honestly.'}</p>`}</section>
      <section class="band"><h2>${whole.length ? `${plural(whole.length, 'quality').replace('qualitys', 'qualities')} shown in all three` : 'Fifteen qualities, three witnesses'}</h2><p>A full mark means enough evidence. A ring means a trace. The marks count words you used, tags you gave and deeds you noted. They are not a score of your personality.</p>
      <table class="olq"><thead><tr><th>Quality</th><th class="t">Thought</th><th class="w">Word</th><th class="d">Deed</th></tr></thead><tbody>${QUAL.map(q => { const r = rows[q], s = shown(r, total); return `<tr><th>${q}</th>${mark(s.thought, r.thought, 't')}${mark(s.word, r.word, 'w')}${mark(s.deed, r.deed, 'd')}</tr>`; }).join('')}</tbody></table></section>
      <section class="band two"><div><h2>Words that stop you</h2><p>${h.stuck.length ? 'Left blank, or more than seven seconds before the first letter.' : 'Nothing yet. After a word test, the words that made you freeze appear here.'}</p><p class="tags">${h.stuck.map(x => `<span>${esc(x[0])}</span>`).join('')}</p></div><div><h2>Words you lean on</h2><p>${h.words.length ? 'Counted once per answer, across every test.' : 'Nothing yet.'}</p><p class="tags">${h.words.map(x => `<span>${esc(x[0])} <small>${x[1]}</small></span>`).join('')}</p></div></section>
      <section class="band"><h2>Habits in your answers</h2><dl class="facts">${[[h.watN, 'word sentences written'], [h.watN && pc(h.advice), 'of them give advice'], [h.srtN && pc(h.pass), 'of situations begin by telling someone else'], [h.tales, 'stories written'], [h.tales && pc(h.end), 'of stories reach an outcome'], [h.tales && pc(h.others), 'of stories include other people']].map(([v, l]) => `<div><dt>${l}</dt><dd>${v || '–'}</dd></div>`).join('')}</dl>${total ? copyBtn('Copy everything for a strict AI review', askAI('answers across several SSB practice tests. Look for one person behind them, and for contradictions', [`Personal file: ${BANK.PIQ.map(([k, l]) => S.piq[k] && `${l}: ${S.piq[k]}`).filter(Boolean).join('; ') || 'empty'}`, 'Latest self-description:', ...Object.values(of('sdt').at(-1)?.a || {}), 'Word sentences:', ...of('wat').flatMap(t => t.a).filter(x => x[1]).slice(-60).map(x => `${x[0]}: ${x[1]}`), 'Situations:', ...of('srt').flatMap(t => t.a).filter(x => x[1]).slice(-30).map(x => `${x[0]} -> ${x[1]}`), 'Stories:', ...of('tat').flatMap(t => t.a.map(x => x.x)).filter(Boolean).slice(-6), 'Real deeds I noted:', ...of('journal').filter(t => t.deed).slice(-20).map(t => `${t.on}: ${t.deed}`)].join('\n'))) + '<p class="hint">This copies personal answers. Paste them only where you are comfortable sharing them.</p>' : ''}</section>`;
  },

  progress() {
    const cat = catStats(), test = of('oir'), kinds = Object.keys(NAME).map(k => [k, of(k).filter(t => t.pc !== undefined)]).filter(x => x[1].length), hrs = S.sessions.reduce((t, s) => t + (+s.mins || 0), 0) / 60;
    const what = { oir: 'correct answers', def: 'correct answers', ppdt: 'story checks met', tat: 'story checks met', wat: 'words answered', srt: 'situations reached', sdt: 'paragraphs with substance', gd: 'discussion checks met', gpe: 'problems solved in time', pgt: 'crossing, fewer failed ideas', lect: 'of three minutes filled', int: 'answers of 15 seconds or more', ciq: 'parts remembered' };
    return `<section class="band"><h1>${S.sessions.length ? `${plural(S.sessions.length, 'session')}, ${hrs.toFixed(1)} hours` : 'Your progress starts with the first session'}</h1><p>These numbers count what can be counted. They are not a prediction of the result.</p><p><button class="ghost" data-do="print">Print this report</button></p></section>
      <section class="band"><h2>Day by day</h2>${daysTable()}</section>
      <section class="band"><h2>Sections</h2>${secTable()}</section>
      <section class="band"><h2>Reasoning by type</h2>${test.length ? `<div class="bars">${Object.entries(OIR.CATS).map(([g, [l]]) => { const c = cat[g], v = c ? Math.round(c.acc * 100) : 0; return `<div tabindex="0" data-tip="${l}: ${c ? `${v}% of the last ${Math.min(40, c.n)}, ${Math.round(c.secs)} s each` : 'not tried yet'}"><span>${l}</span><i><b style="width:${v}%"></b></i><em>${c ? v + '%' : '–'}</em><small>${c ? Math.round(c.secs) + ' s' : ''}</small></div>`; }).join('')}</div>` : '<p>Take one reasoning test to fill this.</p>'}${test.length > 1 ? `<h3>Correct answers, test by test</h3><div class="trend" id="trend"></div>` : ''}</section>
      <section class="band"><h2>Every test you have tried</h2>${kinds.length ? `<table class="tried"><thead><tr><th>Test</th><th>Times</th><th>First</th><th>Latest</th><th>What is counted</th></tr></thead><tbody>${kinds.map(([k, l]) => `<tr><td><b>${esc(NAME[k])}</b></td><td>${l.length}</td><td>${Number(l[0].pc)}%</td><td>${Number(l.at(-1).pc)}%</td><td>${esc(what[k] || '')}</td></tr>`).join('')}</tbody></table>` : '<p>Nothing yet.</p>'}</section>
      <section class="band two"><div><h2>Mistake notebook</h2><p>${S.wrong.length ? `${plural(S.wrong.length, 'question')} inside, ${S.wrong.filter(w => w.due <= today()).length} due today.` : 'Empty. Wrong answers come here and return after 1, 3 and 7 days.'}</p>${S.wrong.some(w => w.due <= today()) ? '<button class="ghost" data-k="mist" data-o=\'{"n":20}\'>Practise them</button>' : ''}</div><div><h2>What you decided to repair</h2><ul>${of('week').slice(-6).reverse().map(t => `<li>${esc(t.fix)} <small>${nice(t.on)}</small></li>`).join('') || '<li>Your weekly reviews will be listed here.</li>'}</ul></div></section>
      <section class="band"><h2>Everything you did</h2><ul class="log">${S.tries.slice(-60).reverse().map(t => `<li><a href="#log/${esc(t.id)}">${esc(titleOf(t))}</a><small>${nice(t.on)}${t.n ? `, No. ${Number(t.n)}` : ''}</small><span>${t.pc !== undefined ? Number(t.pc) + '%' : ''}</span></li>`).join('') || '<li>Nothing yet.</li>'}</ul></section>`;
  },

  log(id) {
    const list = id.startsWith('n') ? S.tries.filter(t => t.n === +id.slice(1)) : S.tries.filter(t => t.id === id);
    return `<section class="band"><p><a href="#progress">Back to progress</a></p><h1>${id.startsWith('n') && list.length !== 1 ? `Chest No. ${Number(id.slice(1))}` : esc(list[0] ? titleOf(list[0]) : 'Not found')}</h1>${list.map(t => `<article class="entry"><h2>${esc(titleOf(t))} <small>${nice(t.on)}</small></h2>${viewTry(t)}</article>`).join('')}</section>`;
  },

  day(on) {
    const l = S.tries.filter(t => t.on === on), G = [['Screening', ['oir', 'ppdt']], ['After screening in', ST2], ['Written exams', ['exam', 'def']]], rest = l.filter(t => !G.some(g => g[1].includes(t.k)));
    const part = (h, g) => g.length ? `<section class="band"><h2>${h}</h2>${g.map(t => `<article class="entry"><h3>${esc(titleOf(t))}${t.n ? ` <small>session ${Number(t.n)}</small>` : ''}</h3>${viewTry(t)}</article>`).join('')}</section>` : '';
    return `<section class="band"><p><a href="#progress">Back to progress</a></p><h1>${/^\d{4}-\d\d-\d\d$/.test(on) ? nice(on) : 'Not found'}</h1><p>${l.length ? 'Open any question to see it again with your answer, the right answer and why.' : 'Nothing was done on this day.'}</p></section>${G.map(([h, k]) => part(h, l.filter(t => k.includes(t.k)))).join('')}${part('Other', rest)}`;
  },

  mine() {
    const secs = ['ca', 'def', 'gk', 'eng'], count = s => S.mine.filter(x => x.sec === s).length;
    return `<section class="band"><p><a href="#practice">Back to practice</a></p><h1>Your own questions</h1><p>Add questions from today's news, a defence fact or a new word. They join the written tests and the mistake notebook, stay on this device and go into your backup.</p>
      <form id="mine"><h3>Section</h3>${radios('sec', secs.map(s => [s, SEC[s]]), 0)}${field('text', 'Paste the questions', { rows: 12, hint: 'Q: then A) B) C) D) on their own lines, then Ans: B. Why: and Topic: lines are optional. Leave a blank line between questions.' })}<div class="row"><button class="go">Add these questions</button>${copyBtn('Copy a prompt that turns news into questions', MINE_PROMPT('ca'))}</div></form><p class="hint">Paste the prompt into any AI chat, add the news below it, check what comes back, then paste it here.</p></section>
      <section class="band"><h2>${S.mine.length ? plural(S.mine.length, 'question') + ' of your own' : 'None added yet'}</h2>${secs.filter(count).map(s => `<h3>${SEC[s]}, ${count(s)}</h3><ul class="plain">${S.mine.filter(x => x.sec === s).slice(-40).reverse().map(x => `<li><div><b>${esc(x.q)}</b><small>${esc(x.opts[x.ans])}${x.topic ? ' · ' + esc(x.topic) : ''} · added ${nice(x.on)}</small></div><button class="ghost" data-do="mine-del" data-id="${esc(x.id)}">Delete</button></li>`).join('')}</ul>`).join('')}</section>`;
  },

  file() {
    const deeds = of('journal').filter(t => t.deed), inc = of('int').flatMap(t => t.a.filter(x => x[2])), news = of('news');
    return `<section class="band"><h1>My file</h1><p>The interviewer in this app reads this before every session.</p><form id="piq"><div class="grid2">${BANK.PIQ.map(([k, l, h]) => field(k, l, { hint: h, val: S.piq[k] })).join('')}</div><button class="go">Save my file</button></form></section>
      <section class="band two"><div><h2>Real deeds</h2><ul>${deeds.slice(-30).reverse().map(t => `<li>${esc(t.deed)} <small>${nice(t.on)}${t.q ? ', ' + esc(t.q.toLowerCase()) : ''}</small></li>`).join('') || '<li>One a day from your journal will collect here. They become your interview answers.</li>'}</ul></div><div><h2>Incidents behind your answers</h2><ul>${inc.slice(-30).reverse().map(x => `<li><b>${esc(x[0])}</b> ${esc(x[2])}</li>`).join('') || '<li>Added during interview reviews.</li>'}</ul></div></section>
      <section class="band"><h2>News notebook</h2>${news.slice(-20).reverse().map(t => `<article class="qa"><p><b>${esc(t.h)}</b> <small>${nice(t.on)}</small></p><p>${esc(t.w)}</p><p>${esc(t.b)}</p><p>My view: ${esc(t.m)}</p></article>`).join('') || '<p>One item a week, with both sides and your own view. Read them before a discussion or lecturette.</p>'}</section>`;
  },

  settings() {
    return `<section class="band"><h1>Settings</h1><form id="setup">${setupForm()}<button class="go">Save settings</button></form></section>
      <section class="band" id="people"><h2>Who is practising</h2>${people()}</section>
      <section class="band" id="account"><h2>Your account</h2>${acctBand()}</section>
      <section class="band"><h2>Backup</h2><p>Your work is stored in this browser${ACCT() ? ' and in your account' : ' only'}. Clearing the browser's site data deletes it, so keep a backup in this folder once a week. Using two devices? Download a backup on one and choose Restore or combine on the other: Combine keeps the work from both. ${S.saved ? `Last one: ${nice(S.saved)}.` : 'You have not made one yet.'}</p><div class="row"><button class="go" data-do="backup">Download a backup</button><label class="ghost btn">Restore or combine<input type="file" id="restore" accept=".json,application/json" hidden></label></div></section>
      <section class="band"><h2>Your own pictures</h2><p>Put real practice pictures in the <b>pictures</b> folder, named 1.jpg, 2.jpg, 3.jpg and so on. They are mixed with the drawn ones. ${own.length ? `${plural(own.length, 'picture')} found.` : 'None found yet.'}</p></section>
      <section class="band"><h2>Start over</h2><p>Deletes every session, answer and note from this browser.</p><button class="ghost" data-do="wipe">Delete everything</button></section>`;
  }
};

function people() {
  const l = PEOPLE(), me = whoName();
  return `<p>Each person on this device has their own days, answers and notebook. Past papers are shared. ${l.length ? `Now: <b>${esc(me || 'no name yet')}</b>.` : 'Give yourself a name first, then add anyone else who uses this device.'}</p>
    ${l.filter(p => p.k !== KEY).length ? `<ul class="plain">${l.filter(p => p.k !== KEY).map(p => `<li><div><b>${esc(p.n)}</b></div><div class="row"><button class="ghost" data-do="whogo" data-who="${esc(p.k)}">Switch to ${esc(p.n)}</button><button class="ghost" data-do="whodel" data-who="${esc(p.k)}">Remove</button></div></li>`).join('')}</ul>` : ''}
    <form id="who" class="row">${field('name', me ? 'Your name' : 'Your name on this device', { val: me })}<button class="ghost" name="do" value="name">Save name</button>${me ? `<button class="ghost" name="do" value="add">Add a new person</button>` : ''}</form>`;
}
function switchTo(k) { persist(); KEY = k; localStorage.setItem('ssb.who', k); S = load(); toast(`Now practising as ${whoName()}.`); go('today'); route(); }
function roster() {
  const N = S.set.target;
  return `<div class="roster weeks" style="--cols:${N}">${blocks().map(b => { const k = blockN(b) - 1; return `<span class="rl">${BLOCK[b][0]}</span>${Array.from({ length: N }, (_, w) => { const got = Math.max(0, Math.min(7, k - w * 7)); return `<span class="wk ${got > 3 ? 'hi' : ''}" style="--f:${(got / 7).toFixed(2)}" data-tip="${BLOCK[b][0]}, week ${w + 1}: ${got} of 7">${got || ''}</span>`; }).join('')}`; }).join('')}</div><p class="hint">Columns are weeks. A square fills as that week's sessions are finished.</p>`;
}

function pastPapers() {
  const l = [...QB.real.values()].sort((a, b) => b.year - a.year || a.name.localeCompare(b.name)), best = id => { const s = of('exam').filter(t => t.paper === id); return s.length ? `, best ${Math.max(...s.map(t => t.pc))}% of a part` : ''; };
  const G = { cds: 'CDS', afcat: 'AFCAT', nda: 'NDA General Ability' }, grp = p => G[p.id.split('-')[0]] ? p.id.split('-')[0] : 'other';
  return `<li id="pp"><div><b>Real past papers</b><small>${l.length ? `${plural(l.length, 'paper')} on this device, ready without internet.` : 'None on this device yet.'} CDS and NDA question papers are UPSC's, from upsc.gov.in, typed out from the scans for practice: if a question looks wrong, check the official PDF linked under it. Downloading them takes about 260 MB, once.</small></div><div class="row">${l.length ? '<button class="go" data-do="randpaper">A paper I have not tried</button>' : ''}<button class="${l.length ? 'ghost' : 'go'}" data-do="webpapers">Get the CDS and NDA papers</button><label class="ghost btn">Load from files<input type="file" id="pack" accept=".json,application/json" multiple hidden></label></div></li>${['cds', 'afcat', 'nda', 'other'].map(g => [g, l.filter(p => grp(p) === g)]).filter(x => x[1].length).map(([g, ps]) => `<li class="papers"><details><summary><b>${G[g] || 'Other papers'}</b>, ${plural(ps.length, 'paper')}, newest first</summary><ul class="plain">${ps.map(p => { const u = usableQ(p).length, parts = Math.ceil(u / 40); return `<li><div><b>${esc(p.name)}</b><small>${u} of ${p.total} questions with an answer${best(p.id)}${p.src ? ` · <a href="${esc(p.src)}" target="_blank" rel="noopener">${/upsc\.gov\.in/.test(p.src) ? 'official PDF' : 'source'}</a>` : ''}</small></div><div class="row"><button class="ghost" data-k="paper" data-o="${esc(JSON.stringify({ id: p.id }))}">Whole, ${Math.round(p.mins * u / p.total)} min</button>${Array.from({ length: parts }, (_, i) => `<button class="ghost" data-k="paper" data-o="${esc(JSON.stringify({ id: p.id, from: i * 40, n: 40 }))}">Part ${i + 1}</button>`).join('')}</div></li>`; }).join('')}</ul></details></li>`).join('')}`;
}
// every answered question of a test, newest data first; older tests may only have a total
function qaList(t) {
  const rows = rowsOf(t); if (!rows.length) return `<p>${t.pc !== undefined ? Number(t.pc) + '% correct. ' : ''}Tests from before this update kept only the total.</p>`;
  const right = rows.filter(r => r[2]).length, left = rows.filter(r => r[1] === null).length;
  return `<p>${right} of ${rows.length} correct${left ? `, ${left} left` : ''}${t.net !== undefined && t.mark !== 'ssb' ? `. Marks as in the exam: ${Number(t.net)} of ${Number(t.max)}` : ''}. Average ${Math.round(avg(rows.map(r => r[3])))} s a question.</p><label class="only"><input type="checkbox"> Show only wrong and left</label><ol class="qa">${rows.map((r, i) => { const q = QB.get(r[0]), st = r[2] ? 'ok' : r[1] === null ? 'skip' : 'bad'; return `<li class="${st}"><details><summary><b>${r[2] ? '✓' : r[1] === null ? '–' : '✗'}</b><span>${i + 1}. ${esc(r[4] || '')}</span><small>${q && r[1] >= 0 ? `you ${r[1] + 1}, ` : ''}${q ? `answer ${q.ans + 1}, ` : ''}${Number(r[3])} s</small></summary>${q ? qView(q, r[1] === -1 ? q.ans : r[1]) : '<p>This question is not available on this device.</p>'}</details></li>`; }).join('')}</ol>`;
}
const titleOf = t => t.paper ? QB.real.get(t.paper)?.name || 'Past paper' : t.k === 'exam' ? (t.sec === 'mock' ? NAME.mock : SEC[t.sec] || NAME.exam) : t.kind || NAME[t.k] || t.k;

// one row per day: how much was done and how well, to compare days
function daysTable() {
  const m = new Map(); for (const t of S.tries) { if (!m.has(t.on)) m.set(t.on, []); m.get(t.on).push(t); }
  const rows = [...m].sort((a, b) => a[0] < b[0] ? 1 : -1).slice(0, 45).map(([on, l]) => {
    const rs = k => l.filter(t => k.includes(t.k)).flatMap(rowsOf), o = rs(['oir']), e = rs(['exam', 'def']), acc = r => r.length ? Math.round(avg(r.map(x => x[2])) * 100) : null;
    return { on, o: acc(o), oN: o.length, oS: o.length ? Math.round(avg(o.map(x => x[3]))) : 0, e: acc(e), eN: e.length, p: l.filter(t => t.k === 'ppdt').length, st: l.filter(t => ST2.includes(t.k)).length, mins: S.sessions.filter(x => x.on === on).reduce((a, x) => a + (+x.mins || 0), 0) };
  });
  const ch = (i, k) => { const v = rows[i][k], prev = rows.slice(i + 1).find(r => r[k] !== null); if (v === null || !prev) return ''; const d = v - prev[k]; return d ? ` <small class="${d > 0 ? 'up' : 'down'}">${d > 0 ? '▲' : '▼'}${Math.abs(d)}</small>` : ''; };
  return rows.length ? `<table class="days"><thead><tr><th>Day</th><th>Reasoning</th><th>Written exams</th><th>Other tests</th><th>Minutes</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td><a href="#day/${r.on}">${nice(r.on)}</a></td><td>${r.o !== null ? `${r.o}%${ch(i, 'o')}<small>${r.oN} questions, ${r.oS} s each</small>` : '–'}</td><td>${r.e !== null ? `${r.e}%${ch(i, 'e')}<small>${r.eN} questions</small>` : '–'}</td><td>${r.p + r.st || '–'}</td><td>${r.mins || '–'}</td></tr>`).join('')}</tbody></table><p class="hint">Percent of questions answered correctly. The arrows compare with the last day that had the same kind of test. Open a day to see every question.</p>` : '<p>Nothing yet.</p>';
}
// each written section: this week against last week, speed, and the weakest topic
function secTable() {
  const wk = ahead(-7), wk2 = ahead(-14), rows = Object.keys(SEC).map(sec => { const r = of('exam', 'def', 'mist', 'oir').flatMap(t => rowsOf(t).filter(x => secOf(x[0]) === sec).map(x => [...x, t.on])); return [sec, r]; }).filter(x => x[1].length);
  const pc = l => l.length ? Math.round(avg(l.map(x => x[2])) * 100) + '%' : '–';
  return rows.length ? `<table class="days"><thead><tr><th>Section</th><th>Done</th><th>Last 7 days</th><th>Week before</th><th>Secs each</th></tr></thead><tbody>${rows.map(([sec, r]) => { const w = Object.entries(topicStats(sec)).filter(x => x[1].n >= 5).sort((a, b) => a[1].acc - b[1].acc)[0]; return `<tr><td><b>${SEC[sec]}</b>${w ? `<small>Weakest: ${esc(w[0])}, ${Math.round(w[1].acc * 100)}%</small>` : ''}</td><td>${r.length}</td><td>${pc(r.filter(x => x[5] > wk))}</td><td>${pc(r.filter(x => x[5] > wk2 && x[5] <= wk))}</td><td>${Math.round(avg(r.slice(-100).map(x => x[3])))}</td></tr>`; }).join('')}</tbody></table>` : '<p>Take one reasoning or written test to fill this.</p>';
}

function viewTry(t) {
  const tab = (h, r) => `<table class="stack"><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(c => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`, sec = s => mmss(Number(s) || 0), kv = o => `<dl class="facts">${o.filter(x => x[1] !== undefined && x[1] !== '').map(([l, v]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`, p = x => x ? `<p class="written">${esc(x)}</p>` : '';
  switch (t.k) {
    case 'wat': case 'srt': return tab(t.k === 'wat' ? ['Word', 'Sentence', 'Rewritten'] : ['Situation', 'Reaction', 'Rewritten'], t.a.map(x => [esc(x[0]), esc(x[1]) || '<em>blank</em>', esc(x[3])]));
    case 'tat': case 'ppdt': return (t.a || [{ p: t.p, x: t.x }]).map(s => `<article class="story"><div class="shot">${showPic(s.p, t.k === 'ppdt')}</div><div>${p(s.x) || '<em>Nothing written.</em>'}${s.x ? checkList(storyChecks(s.x)) : ''}</div></article>`).join('');
    case 'oir': case 'exam': case 'def': case 'mist': return qaList(t);
    case 'sdt': return BANK.SDT.map(([k, q]) => `<h3>${esc(q)}</h3>${p(t.a[k])}`).join('');
    case 'int': case 'conf': return tab(['Question', 'Spoken', 'Your note'], t.a.map(x => [esc(x[0]), sec(x[1]), esc(x[2])])) + kv([['Most yourself', t.best], ['Went badly', t.worst], ['Next', t.next]]);
    case 'gd': return kv([['Topic', t.topic], ['Turns taken', t.log.length], ['Share of time', t.share + '%'], ['Cut others off', t.cuts]]) + p(t.x);
    case 'gpe': return kv([['Exercise', t.title], ['Solved in time', `${t.best} of 4`], ['Checks used', t.tries], ['Life at risk came first', t.lead ? 'yes' : 'no']]) + p(t.x);
    case 'pgt': return kv([['Crossed', t.ok ? 'yes' : 'no'], ['Moves', `${t.moves}, shortest ${t.best}`], ['Failed ideas', t.bad], ['Time', sec(t.secs)]]) + p(t.x);
    case 'lect': return kv([['Topic', t.topic], ['Spoke for', sec(t.secs)], ['Longest silence', t.v ? t.v.longest + ' s' : '']]) + t.plan.map(p).join('');
    case 'ciq': return kv([['Topic', t.topic], ['Parts answered', `${t.got ?? '–'} of ${t.of ?? '–'}`]]);
    case 'news': return kv([['What happened', t.h], ['Why it matters', t.w], ['Both sides', t.b], ['My view', t.m]]);
    case 'journal': return kv([['Deed', t.deed], ['Quality', t.q], ['Better than before', t.good], ['To change', t.next]]);
    case 'week': return p(t.fix);
    default: return kv([['Result', t.pc !== undefined ? t.pc + '%' : '']]);
  }
}

function drawTrend() {
  const e = $('#trend'); if (!e) return; const v = of('oir').slice(-30).map(t => [Number(t.pc) || 0, t.on]), W = e.clientWidth, H = 190, x = i => 40 + i * (W - 78) / (v.length - 1), y = p => 14 + (100 - p) * (H - 42) / 100;
  e.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Correct answers by test, from ${v[0][0]}% to ${v.at(-1)[0]}%">${[0, 50, 100].map(p => `<path class="grid" d="M40 ${y(p)}H${W - 38}"/><text x="32" y="${y(p) + 5}" text-anchor="end">${p}%</text>`).join('')}<path class="line" d="M${v.map((p, i) => `${x(i).toFixed(1)} ${y(p[0]).toFixed(1)}`).join('L')}"/>${v.map((p, i) => `<g tabindex="0" data-tip="${nice(p[1])}: ${p[0]}%"><circle cx="${x(i)}" cy="${y(p[0])}" r="14" fill="transparent"/><circle class="dot" cx="${x(i)}" cy="${y(p[0])}" r="4.5"/></g>`).join('')}<text x="${W - 30}" y="${y(v.at(-1)[0]) + 5}">${v.at(-1)[0]}%</text></svg>`;
}

/* ---------- wiring ---------- */
function route() {
  if (Room.on) return; const [p, a] = location.hash.slice(1).split('/'), k = PAGE[p] ? p : 'today'; CLIP.clear();
  $('#page').innerHTML = PAGE[k](a || ''); $$('nav.top a').forEach(e => e.toggleAttribute('aria-current', e.hash === '#' + ({ log: 'progress', day: 'progress', mine: 'practice' }[k] || k))); drawTrend(); scrollTo(0, 0); const at = a && document.getElementById(a); if (at) at.scrollIntoView();
  if (k === 'mine' && pendingQ && $('#mine')) { const f = $('#mine'); f.elements.text.value = pendingQ.text; const r = $(`[name=sec][value=${pendingQ.sec}]`, f); pendingQ = null; if (r) r.checked = true; f.elements.text.focus(); }
}
function backup() {
  S.saved = today(); persist(); const u = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
  Object.assign(document.createElement('a'), { href: u, download: `ssb-backup-${whoName() ? whoName().replace(/[^\w-]+/g, '-') + '-' : ''}${today()}.json` }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000); toast('Backup downloaded. Keep it in your SSB folder.');
}
// two devices' records as one: everything from both, nothing twice; this device's settings win
function merge(a, b) {
  const once = (l, k) => { const m = new Map(); for (const x of l) if (!m.has(k(x))) m.set(k(x), x); return [...m.values()]; }, by = (x, y) => x.on < y.on ? -1 : x.on > y.on ? 1 : 0;
  const seen = Object.fromEntries([...new Set([...Object.keys(a.seen), ...Object.keys(b.seen)])].map(k => [k, [...new Set([...(a.seen[k] || []), ...(b.seen[k] || [])])]]));
  return { ...a, tries: once([...a.tries, ...b.tries], t => t.id).sort(by), sessions: once([...a.sessions, ...b.sessions].sort(by), s => s.b + s.n), wrong: once([...a.wrong, ...b.wrong], refOf), gone: [...new Set([...a.gone, ...b.gone])], mine: once([...a.mine, ...b.mine], x => x.id).filter(x => !a.gone.includes(x.id) && !b.gone.includes(x.id)), read: [...new Set([...a.read, ...b.read])], seen, piq: Object.keys(a.piq).length ? a.piq : b.piq };
}
document.addEventListener('click', e => {
  if (Room.on) return; const k = e.target.closest('[data-k]'), d = e.target.closest('[data-do]')?.dataset.do;
  if (k) free(k.dataset.k, JSON.parse(k.dataset.o));
  const j = e.target.closest('[data-jump]')?.dataset.jump; if (j) document.getElementById(j)?.scrollIntoView({ behavior: 'smooth' });
  const b = e.target.closest('[data-block]')?.dataset.block; if (b) runBlock(b);
  if (d === 'backup') backup(); if (d === 'print') print(); if (d === 'webpapers') { toast('Downloading the papers…'); webPapers(); }
  if (d === 'randpaper') { const l = [...QB.real.values()].filter(p => usableQ(p).length && (p.mark !== 'afcat' || S.set.exams.includes('afcat')) && !S.tries.some(t => t.paper === p.id)); if (!l.length) toast('You have tried every paper on this device. Pick one to do again.'); else { const p = l[Math.floor(Math.random() * l.length)]; toast(`${p.name}, the whole paper.`); free('paper', { id: p.id }); } }
  if (d === 'newsread') { const id = e.target.dataset.id, on = !S.read.includes(id); S.read = on ? [...S.read, id].slice(-2000) : S.read.filter(x => x !== id); persist(); e.target.closest('li').classList.toggle('read', on); e.target.textContent = on ? 'Read ✓' : 'Mark read'; }
  if (d === 'newsq') { const x = LIVE?.news.find(n => n.id === e.target.dataset.id); if (x) { pendingQ = { sec: 'ca', text: `Q: \nA) \nB) \nC) \nD) \nAns: \nWhy: ${x.t} (${x.link})\nTopic: Current affairs` }; go('mine'); toast('Write one question about it and four options, then add it.'); } }
  if (d === 'mine-del' && confirm('Delete this question?')) { const id = e.target.closest('[data-id]').dataset.id; S.mine = S.mine.filter(x => x.id !== id); S.gone.push(id); persist(); route(); } // remembered, so another device does not bring it back
  if (d === 'whogo') switchTo(e.target.dataset.who);
  if (d === 'whodel') { const p = PEOPLE().find(x => x.k === e.target.dataset.who); if (p && p.k !== KEY && confirm(`Remove ${p.n} and all of ${p.n}'s progress from this device? Download their backup first if it may be wanted.`)) { localStorage.removeItem(p.k); localStorage.removeItem('ssb.acct:' + p.k); localStorage.setItem('ssb.people', JSON.stringify(PEOPLE().filter(x => x.k !== p.k))); toast(`${p.n} removed.`); route(); } }
  if (d === 'wipe' && confirm('Delete every session, answer and note from this browser? This cannot be undone. Download a backup first if you may want them later.' + (ACCT() ? ' Your account is emptied too, but a device still signed in to it keeps its own copy and brings it back: sign out there first.' : ''))) { S = FRESH(); replaceNext = true; persist(); go('today'); route(); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'who') {
    const name = e.target.elements.name.value.trim().slice(0, 40), l = PEOPLE(), add = e.submitter?.value === 'add';
    if (!name) return toast('Write a name first.', true);
    if (l.some(p => p.n.toLowerCase() === name.toLowerCase() && (add || p.k !== KEY))) return toast(`${name} is already on this device. Switch to them below.`, true);
    if (add) { const k = 'ssb.v1.' + Date.now().toString(36); localStorage.setItem('ssb.people', JSON.stringify([...l, { n: name, k }])); return switchTo(k); }
    localStorage.setItem('ssb.people', JSON.stringify(l.some(p => p.k === KEY) ? l.map(p => p.k === KEY ? { ...p, n: name } : p) : [...l, { n: name, k: KEY }])); toast(`Saved. This is ${name}'s progress.`); route();
  }
  if (e.target.id === 'setup') { const first = !S.ready; readSetup(e.target); first ? route() : toast('Settings saved.'); }
  if (e.target.id === 'mine') { const f = e.target.elements, { out, bad } = parseMine(f.text.value, $('[name="sec"]:checked', e.target).value); S.mine.push(...out); if (persist()) { toast(`${plural(out.length, 'question')} added.${bad.length ? ` ${bad.length} not understood, starting: ${bad[0]}` : ''}`, !!bad.length); if (out.length) route(); } }
  if (e.target.id === 'piq') { BANK.PIQ.forEach(([k]) => S.piq[k] = e.target.elements[k].value.trim()); if (persist()) toast('Your file is saved.'); }
});
async function addPacks(gets, none) { // one file at a time, so only one file's pictures are in memory
  let n = 0, bad = 0, kept = true;
  for (const get of gets) { let o; try { o = JSON.parse(await get()); } catch { } const k = takePack(o); if (!k) { bad++; continue; } n += k; if (n === k) route(); toast(`${plural(n, 'paper')} loaded so far…`); await keepPacks().catch(() => kept = false); }
  if (!n) return toast(none, true);
  toast(kept ? `${plural(n, 'paper')} loaded and kept on this device.${bad ? ` ${plural(bad, 'file')} could not be read.` : ''}` : 'Loaded for now, but this browser would not keep them.', !kept || !!bad); route();
}
const webPapers = () => fetch('papers/index.json').then(r => r.json()).then(l => addPacks(l.map(f => () => fetch('papers/' + f).then(r => r.text())), 'Nothing could be downloaded. Check your internet connection and try again.'), () => toast('Could not reach the website. Check your internet connection and try again.', true));
document.addEventListener('change', async e => {
  if (e.target.id === 'pack' && e.target.files[0]) { const fs = [...e.target.files]; await addPacks(fs.map(f => () => f.text()), `${fs.length > 1 ? 'Those files have' : 'That file has'} no past papers this app can read. Nothing was changed.`); e.target.value = ''; return; }
  if (e.target.id !== 'restore' || !e.target.files[0]) return; let o; try { o = JSON.parse(await e.target.files[0].text()); } catch { }
  if (!usable(o)) toast('That file is not a backup from this app. Nothing was changed.', true);
  else if (confirm(`Combine this backup (${plural(o.sessions.length, 'session')}, ${o.tries.length} entries) with what is on this device (${plural(S.sessions.length, 'session')}, ${S.tries.length} entries)? Everything from both is kept, each only once.\n\nCancel to replace instead.`)) { S = merge(S, fit(o)); persist(); toast('Backup combined with this device.'); route(); }
  else if (confirm(`Replace what is here (${plural(S.sessions.length, 'session')}, ${S.tries.length} entries) with the backup (${plural(o.sessions.length, 'session')}, ${o.tries.length} entries)?`)) { S = fit(o); replaceNext = true; persist(); toast('Backup restored.'); route(); }
  e.target.value = '';
});
const tip = e => { const t = $('#tip'), a = e.target.closest?.('[data-tip]'); if (!a) return t.hidden = true; const r = a.getBoundingClientRect(); t.textContent = a.dataset.tip; t.hidden = false; t.style.left = Math.max(8, Math.min(innerWidth - t.offsetWidth - 8, r.left + r.width / 2 - t.offsetWidth / 2)) + 'px'; t.style.top = (r.top > 50 ? r.top - t.offsetHeight - 6 : r.bottom + 6) + 'px'; };
addEventListener('pointerover', tip); addEventListener('focusin', tip); addEventListener('scroll', () => $('#tip').hidden = true, true);
addEventListener('hashchange', route); addEventListener('resize', drawTrend);
addEventListener('storage', e => { if (e.key === KEY && !Room.on) { S = load(); route(); } }); // another tab saved
document.body.insertAdjacentHTML('afterbegin', OIR.HATCH); route(); loadPapers();
fetch('data/live.json').then(r => r.ok ? r.json() : null).then(j => { if (j && Array.isArray(j.news)) { LIVE = j; if (['', 'today', 'exams', 'news'].includes(location.hash.slice(1).split('/')[0])) route(); } }).catch(() => { }); // the copy kept by the service worker works offline
if (location.protocol !== 'file:') { navigator.serviceWorker?.register('sw.js').catch(() => { }); navigator.storage?.persist?.(); } // on the web: opens offline, and asks the browser not to clear saved work
