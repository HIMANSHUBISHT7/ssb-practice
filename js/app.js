/* ---------- the daily hour ---------- */
const THEME = ['Reasoning', 'Picture stories', 'Words and situations', 'Self and interview', 'Group tasks', 'Speaking', 'Full mock'];
const BOARD = ['Screening day', 'Psychology day', 'Group testing, first day', 'Group testing, second day', 'Interview and conference', 'Weak spots', 'Weak spots'];
const MIN = { brief: () => 2, mist: () => 4, oir: o => o.n * .7, def: o => o.n * .4 + 1, ppdt: () => 10, tat: o => o.n * 5.7, wat: o => o.n / 4 + 4, srt: o => o.n / 2 + 5, sdt: () => 18, piq: () => 10, int: o => o.n * 2.5 + 2, ciq: () => 6, gd: () => 11, gpe: () => 24, pgt: () => 6, lect: () => 8, news: () => 7, conf: () => 8, week: () => 5, journal: () => 4 };
const isBoard = n => n <= totalDays() && n > totalDays() - (S.set.target === 12 ? 14 : 7);
const themeOf = n => (isBoard(n) ? BOARD : THEME)[(n - 1) % 7];

function weakKinds() {
  const all = [['oir', { n: 24, weak: 1 }], ['ppdt'], ['tat', { n: 3 }], ['wat', { n: 40 }], ['srt', { n: 20 }], ['gd'], ['gpe'], ['pgt', { kind: 'Command Task' }], ['lect'], ['int', { n: 5 }], ['ciq']];
  const sc = k => { const l = of(k).filter(t => t.pc !== undefined).slice(-3); return l.length ? avg(l.map(t => t.pc)) : 0; };
  return all.map(x => [x, sc(x[0])]).sort((a, b) => a[1] - b[1]);
}
function plan(n) {
  const w = progWeek(n), lv = Math.min(3, (w <= 2 ? 1 : w <= 6 ? 2 : 3) + S.set.level - 1), by = (a, b, c) => [a, b, c][lv - 1], d = (n - 1) % 7;
  const tell = (...k) => S.set.strict || w > 4 ? [] : k.map(k => ['brief', { k }]), due = S.wrong.some(x => x.due <= today()) ? [['mist', { n: 10 }]] : [];
  const weak = () => { const out = []; let m = 0; for (const [[k, o = {}]] of weakKinds()) { const t = MIN[k](o); if (m + t <= 54) { out.push([k, o]); m += t; } } return out; };
  const p = isBoard(n) ? [
    () => [['oir', { n: 24, kind: 'v' }], ['oir', { n: 24, kind: 'n' }], ['ppdt'], ['ppdt']],
    () => [['tat', { n: 4, blank: 1 }], ['wat', { n: 60 }], ['srt', { n: 20 }]],
    () => [['gd'], ['gd'], ['gpe'], ['lect']],
    () => [['pgt', { kind: 'Progressive Group Task' }], ['pgt', { kind: 'Half Group Task' }], ['lect'], ['pgt', { kind: 'Command Task' }], ['pgt', { kind: 'Final Group Task' }], ['sdt']],
    () => [['ciq'], ['int', { n: 14 }], ['conf', { n: 4 }]],
    weak, () => n === totalDays() ? [['conf', { n: 4 }], ['week'], ...weak().slice(0, 3)] : weak()
  ][d]() : [
    () => [...tell('oir'), ...due, ['oir', { n: 30 }], ['def', { n: 12 }], ['oir', { n: due.length ? 20 : 26, weak: 1 }]],
    () => [...tell('ppdt'), ['ppdt'], ['ppdt'], ...tell('tat'), ['tat', { n: 5 }]],
    () => [...tell('wat'), ['wat', { n: by(50, 60, 60) }], ...tell('srt'), ['srt', { n: by(40, 40, 50) }], ...(lv < 3 ? due : [])],
    () => w === 1 && !S.piq.town ? [['piq'], ...tell('sdt'), ['sdt'], ...tell('int'), ['int', { n: 5 }], ['ciq']] : [['sdt'], ...tell('ciq'), ['ciq'], ...tell('int'), ['int', { n: 10 }]],
    () => [...tell('gd'), ['gd'], ...tell('gpe'), ['gpe'], ...tell('pgt'), ['pgt', { kind: 'Progressive Group Task' }], ['pgt', { kind: lv > 1 ? 'Command Task' : 'Half Group Task' }]],
    () => [...tell('lect'), ['lect'], ['news'], ['lect'], ['def', { n: 15 }], ['gd'], ...(w > 4 ? [['lect']] : [])],
    () => [['oir', { n: 20 }], ['ppdt'], ['wat', { n: 20 }], ['srt', { n: 10 }], ['lect'], ['week']]
  ][d]();
  return [...p, ['journal']].map(([k, o = {}]) => ({ k, o, m: Math.round(MIN[k](o)) }));
}
const labelOf = s => s.k === 'brief' ? 'How it works: ' + NAME[s.o.k] : s.o.kind && s.k === 'pgt' ? s.o.kind : NAME[s.k] + (s.o.n && !['int', 'conf', 'mist'].includes(s.k) ? `, ${s.o.n}` : '') + (s.o.weak ? ' from weak areas' : '');

async function runHour() {
  const n = dayNow(); if (S.cur?.n !== n) S.cur = { n, i: 0, used: 0, steps: plan(n) }; persist();
  const ok = await enter(`Chest No. ${n}`, async () => {
    Room.n = n;
    while (S.cur.i < S.cur.steps.length) {
      const s = S.cur.steps[S.cur.i], t0 = Date.now(); Room.title = `Part ${S.cur.i + 1} of ${S.cur.steps.length}`;
      await T[s.k](s.o); S.cur.used += Math.min((Date.now() - t0) / 1000, s.m * 120); S.cur.i++; persist();
    }
    S.sessions.push({ n, on: today(), mins: Math.max(1, Math.round(S.cur.used / 60)) }); S.cur = null; persist(); bell();
  });
  if (ok) toast(`No. ${n} is done.`);
}
const free = (k, o = {}) => enter('Free practice', async () => { if (!S.set.strict && BANK.BRIEF[k] && !of(k).length) await T.brief({ k }); await T[k](o); });

/* ---------- pages ---------- */
const bib = n => { const s = String(n); return `<svg class="bib" viewBox="0 0 320 372" role="img" aria-label="Chest number ${n}"><path d="M66 74L52 334Q174 358 296 332L280 74Z" fill="rgb(0,0,0)" opacity=".22"/><path d="M96 0Q92 34 84 66M224 0Q228 34 236 66" fill="none" stroke="#e9edf3" stroke-width="15"/><path d="M48 60Q160 82 272 60L286 320Q160 346 34 320Z" fill="#fff"/><path d="M272 60L286 320Q252 328 222 331Q238 196 228 67Z" fill="#dde4ee"/><path d="M34 320L48 60Q60 63 72 65Q58 200 64 326Z" fill="#eef2f7"/><path d="M40 208L6 226M280 208L314 222" stroke="#e9edf3" stroke-width="9" stroke-linecap="round"/><path d="M56 74Q160 95 264 74M46 306Q160 330 274 306" fill="none" stroke="#b9c4d4" stroke-width="2" stroke-dasharray="7 6"/><text x="160" y="${s.length > 2 ? 248 : 268}" text-anchor="middle" font-size="${s.length > 2 ? 150 : 205}">${n}</text></svg>`; };
const go = h => location.hash = h;

function streak() { const days = new Set(S.sessions.map(s => s.on)); let k = 0, d = days.has(today()) ? 0 : -1; while (days.has(ahead(d - k))) k++; return k; }
const setupForm = () => `<fieldset class="set"><legend>Where you stand</legend>${radios('level', [[1, 'Starting from zero'], [2, 'I know some tests'], [3, 'I practise already']], S.set.level - 1)}</fieldset><fieldset class="set"><legend>How long is the programme?</legend>${radios('target', [[4, '4 weeks'], [8, '8 weeks'], [12, '12 weeks']], [4, 8, 12].indexOf(S.set.target))}</fieldset><fieldset class="set"><legend>How strict?</legend>${radios('strict', [[0, 'Explain, then test'], [1, 'Board conditions: no explanations, no pause']], +S.set.strict)}</fieldset><fieldset class="set"><legend>How do you write?</legend>${radios('paper', [[0, 'I type'], [1, 'On paper, as at the board']], +S.set.paper)}</fieldset><fieldset class="set"><legend>Sound and voices</legend>${radios('sound', [[1, 'On'], [0, 'Off']], +!S.set.sound)}</fieldset>${field('board', 'Date of your SSB, if you have one', { type: 'date', val: S.set.board })}`;
function readSetup(root) {
  const v = n => $(`[name="${n}"]:checked`, root)?.value; const target = +v('target');
  Object.assign(S.set, { level: +v('level'), target, strict: v('strict') === '1', paper: v('paper') === '1', sound: v('sound') === '1', board: $('[name="board"]', root).value }); S.ready = true;
  if (S.cur && !S.cur.i) S.cur = null; persist();
}

const PAGE = {
  today() {
    const n = dayNow(), N = totalDays(), cur = S.cur?.n === n && S.cur.i ? S.cur : null, steps = cur ? S.cur.steps : plan(n), mins = steps.slice(cur?.i || 0).reduce((t, s) => t + s.m, 0), rest = S.sessions.some(s => s.on === today()) && !cur;
    const left = S.set.board ? Math.round((new Date(S.set.board + 'T00:00') - new Date(today() + 'T00:00')) / 864e5) : -1, th = thoughts().length, sp = of('lect', 'gd', 'int', 'ciq', 'conf').length, dd = of('journal').filter(t => t.deed).length, weak = weakKinds().filter(x => of(x[0][0]).length).slice(0, 3);
    if (!S.ready) return `<section class="hero"><div class="lead"><h1>Your number is ready</h1><p>One hour a day. Every SSB test that can be practised at a desk, in the order you will meet it. Nothing leaves this device.</p><form id="setup">${setupForm()}<button class="go">Pin the number on</button></form></div><div class="flag">${bib(1)}</div></section>`;
    const word = !weak.length ? 'Finish your first tests and the weakest ones will be listed here.' : '';
    return `<section class="hero"><div class="lead"><h1>${rest ? `No. ${n - 1} is done` : esc(themeOf(n))}</h1><p>${rest ? `Today's hour is finished. Tomorrow you wear No. ${n}: ${esc(themeOf(n).toLowerCase())}.` : `Session ${n}${n <= N ? ` of ${N}` : ', beyond the programme'}. ${cur ? `You stopped at part ${cur.i + 1}. About ${mins} minutes are left.` : `About ${mins} minutes.`}`}${left >= 0 ? ` Your board is ${left ? `in ${plural(left, 'day')}` : 'today'}.` : ''}</p>
      <ol class="hour" aria-label="Parts of the hour">${steps.map((s, i) => `<li style="flex-grow:${s.m}" class="${cur && i < cur.i ? 'done' : ''}"><span>${esc(labelOf(s))}</span><b>${s.m}<small> min</small></b></li>`).join('')}</ol>
      <button class="${rest ? 'quiet' : 'go'} big" data-do="hour">${cur ? 'Continue the hour' : rest ? `Wear No. ${n} now` : 'Begin the hour'}</button></div><div class="flag">${bib(rest ? n - 1 : n)}</div></section>
      <section class="band"><h2>${S.sessions.length ? `${S.sessions.length} of ${N} numbers worn` : `${N} numbers to wear`}</h2><p>A missed day skips nothing. The next number waits until you come back${streak() > 1 ? `, and right now you are on ${streak()} days in a row` : ''}.</p>${roster()}</section>
      <section class="strands"><a href="#mirror" class="t"><h2>Thought <span lang="hi">मनसा</span></h2><p>The psychologist reads what you write.</p><b>${th}</b><small>answers written</small></a><a href="#mirror" class="w"><h2>Word <span lang="hi">वाचा</span></h2><p>The interviewing officer hears what you say.</p><b>${sp}</b><small>times you spoke</small></a><a href="#mirror" class="d"><h2>Deed <span lang="hi">कर्मणा</span></h2><p>The GTO watches what you do.</p><b>${dd}</b><small>real deeds noted</small></a></section>
      <section class="band two"><div><h2>Needs work</h2>${word ? `<p>${word}</p>` : `<ul class="plain">${weak.map(([[k, o = {}], v]) => `<li><div><b>${esc(NAME[k])}</b><small>${Math.round(v)}% on what can be counted, last three tries</small></div><button class="ghost" data-k="${k}" data-o="${esc(JSON.stringify(o))}">Practise</button></li>`).join('')}</ul>`}</div><div><h2>What the Mirror says</h2>${insights().slice(0, 2).map(x => `<p><b>${esc(x[0])}.</b> ${esc(x[1])}</p>`).join('') || '<p>It compares what you write, what you say and what you do. It needs about twenty written answers before it can speak.</p>'}<p>${S.tries.length ? `Last backup: ${S.saved ? nice(S.saved) : 'never'}. <button class="link" data-do="backup">Download a backup</button>` : ''}</p></div></section>`;
  },

  practice() {
    const RANGE = [['Day 1: screening', [['oir', [['20 questions', { n: 20 }], ['Weak areas', { n: 20, weak: 1 }], ['Full 50', { n: 50 }]]], ['ppdt', [['One picture', {}]]]]], ['Day 2: psychology', [['tat', [['3 pictures', { n: 3 }], ['Full 12, last one blank', { n: 12, blank: 1 }]]], ['wat', [['20 words', { n: 20 }], ['Full 60', { n: 60 }]]], ['srt', [['15 situations', { n: 15 }], ['Full 60', { n: 60 }]]], ['sdt', [['15 minutes', {}]]]]], ['Days 3 and 4: group testing', [['gd', [['One discussion', {}]]], ['gpe', [['One plan', {}]]], ['pgt', ['Progressive Group Task', 'Half Group Task', 'Command Task', 'Final Group Task'].map(k => [k, { kind: k }])], ['lect', [['One topic', {}]]]]], ['Day 5: interview and conference', [['int', [['5 questions', { n: 5 }], ['12 questions', { n: 12 }]]], ['ciq', [['One chain', {}]]], ['conf', [['4 questions', { n: 4 }]]]]], ['Around the tests', [['def', [['15 questions', { n: 15 }]]], ['news', [['One item', {}]]], ['mist', [[`${S.wrong.filter(w => w.due <= today()).length} due`, { n: 20 }]]], ['journal', [['Write', {}]]]]]];
    return `<section class="band"><h1>Practice any test</h1><p>Free practice counts in your progress but does not use up a chest number. The group obstacle race and the individual obstacles are physical, so they are not here.</p>${RANGE.map(([h, l]) => `<h2>${h}</h2><ul class="plain">${l.map(([k, b]) => `<li><div><b>${esc(NAME[k])}</b><small>${esc(BANK.BRIEF[k]?.[0] || { def: 'Ranks, awards, operations and equipment.', mist: 'Questions you got wrong, returning until you know them.', journal: 'One real deed a day. The interviewer will ask about it.' }[k])}</small></div><div class="row">${b.map(([t, o]) => `<button class="ghost" data-k="${k}" data-o="${esc(JSON.stringify(o))}" ${t === '0 due' ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div></li>`).join('')}</ul>`).join('')}</section>`;
  },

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
    const cat = catStats(), test = of('oir'), kinds = Object.keys(NAME).map(k => [k, of(k).filter(t => t.pc !== undefined)]).filter(x => x[1].length), hrs = S.sessions.reduce((t, s) => t + (s.mins || 0), 0) / 60;
    const what = { oir: 'correct answers', def: 'correct answers', ppdt: 'story checks met', tat: 'story checks met', wat: 'words answered', srt: 'situations reached', sdt: 'paragraphs with substance', gd: 'discussion checks met', gpe: 'problems solved in time', pgt: 'crossing, fewer failed ideas', lect: 'of three minutes filled', int: 'answers of 15 seconds or more', ciq: 'parts remembered' };
    return `<section class="band"><h1>${S.sessions.length ? `${plural(S.sessions.length, 'session')}, ${hrs.toFixed(1)} hours` : 'Your progress starts with the first hour'}</h1><p>These numbers count what can be counted. They are not a prediction of the result.</p><p><button class="ghost" data-do="print">Print this report</button></p></section>
      <section class="band"><h2>Reasoning by type</h2>${test.length ? `<div class="bars">${Object.entries(OIR.CATS).map(([g, [l]]) => { const c = cat[g], v = c ? Math.round(c.acc * 100) : 0; return `<div tabindex="0" data-tip="${l}: ${c ? `${v}% of the last ${Math.min(40, c.n)}, ${Math.round(c.secs)} s each` : 'not tried yet'}"><span>${l}</span><i><b style="width:${v}%"></b></i><em>${c ? v + '%' : '–'}</em><small>${c ? Math.round(c.secs) + ' s' : ''}</small></div>`; }).join('')}</div>` : '<p>Take one reasoning test to fill this.</p>'}${test.length > 1 ? `<h3>Correct answers, test by test</h3><div class="trend" id="trend"></div>` : ''}</section>
      <section class="band"><h2>Every test you have tried</h2>${kinds.length ? `<table class="tried"><thead><tr><th>Test</th><th>Times</th><th>First</th><th>Latest</th><th>What is counted</th></tr></thead><tbody>${kinds.map(([k, l]) => `<tr><td><b>${esc(NAME[k])}</b></td><td>${l.length}</td><td>${Number(l[0].pc)}%</td><td>${Number(l.at(-1).pc)}%</td><td>${esc(what[k] || '')}</td></tr>`).join('')}</tbody></table>` : '<p>Nothing yet.</p>'}</section>
      <section class="band two"><div><h2>Mistake notebook</h2><p>${S.wrong.length ? `${plural(S.wrong.length, 'question')} inside, ${S.wrong.filter(w => w.due <= today()).length} due today.` : 'Empty. Wrong answers come here and return after 1, 3 and 7 days.'}</p>${S.wrong.some(w => w.due <= today()) ? '<button class="ghost" data-k="mist" data-o=\'{"n":20}\'>Practise them</button>' : ''}</div><div><h2>What you decided to repair</h2><ul>${of('week').slice(-6).reverse().map(t => `<li>${esc(t.fix)} <small>${nice(t.on)}</small></li>`).join('') || '<li>Your weekly reviews will be listed here.</li>'}</ul></div></section>
      <section class="band"><h2>Everything you did</h2><ul class="log">${S.tries.slice(-60).reverse().map(t => `<li><a href="#log/${esc(t.id)}">${esc(t.kind || NAME[t.k] || t.k)}</a><small>${nice(t.on)}${t.n ? `, No. ${Number(t.n)}` : ''}</small><span>${t.pc !== undefined ? Number(t.pc) + '%' : ''}</span></li>`).join('') || '<li>Nothing yet.</li>'}</ul></section>`;
  },

  log(id) {
    const list = id.startsWith('n') ? S.tries.filter(t => t.n === +id.slice(1)) : S.tries.filter(t => t.id === id);
    return `<section class="band"><p><a href="#progress">Back to progress</a></p><h1>${id.startsWith('n') && list.length !== 1 ? `Chest No. ${Number(id.slice(1))}` : esc(list[0]?.kind || NAME[list[0]?.k] || 'Not found')}</h1>${list.map(t => `<article class="entry"><h2>${esc(t.kind || NAME[t.k] || t.k)} <small>${nice(t.on)}</small></h2>${viewTry(t)}</article>`).join('')}</section>`;
  },

  file() {
    const deeds = of('journal').filter(t => t.deed), inc = of('int').flatMap(t => t.a.filter(x => x[2])), news = of('news');
    return `<section class="band"><h1>My file</h1><p>The interviewer in this app reads this before every session.</p><form id="piq"><div class="grid2">${BANK.PIQ.map(([k, l, h]) => field(k, l, { hint: h, val: S.piq[k] })).join('')}</div><button class="go">Save my file</button></form></section>
      <section class="band two"><div><h2>Real deeds</h2><ul>${deeds.slice(-30).reverse().map(t => `<li>${esc(t.deed)} <small>${nice(t.on)}${t.q ? ', ' + esc(t.q.toLowerCase()) : ''}</small></li>`).join('') || '<li>One a day from your journal will collect here. They become your interview answers.</li>'}</ul></div><div><h2>Incidents behind your answers</h2><ul>${inc.slice(-30).reverse().map(x => `<li><b>${esc(x[0])}</b> ${esc(x[2])}</li>`).join('') || '<li>Added during interview reviews.</li>'}</ul></div></section>
      <section class="band"><h2>News notebook</h2>${news.slice(-20).reverse().map(t => `<article class="qa"><p><b>${esc(t.h)}</b> <small>${nice(t.on)}</small></p><p>${esc(t.w)}</p><p>${esc(t.b)}</p><p>My view: ${esc(t.m)}</p></article>`).join('') || '<p>One item a week, with both sides and your own view. Read them before a discussion or lecturette.</p>'}</section>`;
  },

  settings() {
    return `<section class="band"><h1>Settings</h1><form id="setup">${setupForm()}<button class="go">Save settings</button></form></section>
      <section class="band"><h2>Backup</h2><p>Your work is stored in this browser only. Clearing the browser's site data deletes it, so keep a backup in this folder once a week. ${S.saved ? `Last one: ${nice(S.saved)}.` : 'You have not made one yet.'}</p><div class="row"><button class="go" data-do="backup">Download a backup</button><label class="ghost btn">Restore from a file<input type="file" id="restore" accept=".json,application/json" hidden></label></div></section>
      <section class="band"><h2>Your own pictures</h2><p>Put real practice pictures in the <b>pictures</b> folder, named 1.jpg, 2.jpg, 3.jpg and so on. They are mixed with the drawn ones. ${own.length ? `${plural(own.length, 'picture')} found.` : 'None found yet.'}</p></section>
      <section class="band"><h2>Start over</h2><p>Deletes every session, answer and note from this browser.</p><button class="ghost" data-do="wipe">Delete everything</button></section>`;
  }
};

function roster() {
  const N = S.set.target, n = dayNow(), done = new Map(S.sessions.map(s => [s.n, s]));
  return `<div class="roster" style="--cols:${N}">${THEME.map((t, d) => `<span class="rl">${t}</span>${Array.from({ length: N }, (_, w) => { const k = w * 7 + d + 1, s = done.get(k); return s ? `<a class="done" href="#log/n${k}" data-tip="No. ${k}, ${nice(s.on)}, ${Number(s.mins)} min">${k}</a>` : `<span class="${k === n ? 'now' : ''} ${isBoard(k) ? 'sim' : ''}" data-tip="No. ${k}: ${esc(themeOf(k))}">${k}</span>`; }).join('')}`).join('')}</div><p class="hint">Columns are weeks. The shaded ${N === 12 ? 'last two weeks repeat' : 'last week repeats'} the five days of the board in order.</p>`;
}

function viewTry(t) {
  const tab = (h, r) => `<table class="stack"><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(c => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`, sec = s => mmss(Number(s) || 0), kv = o => `<dl class="facts">${o.filter(x => x[1] !== undefined && x[1] !== '').map(([l, v]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`, p = x => x ? `<p class="written">${esc(x)}</p>` : '';
  switch (t.k) {
    case 'wat': case 'srt': return tab(t.k === 'wat' ? ['Word', 'Sentence', 'Rewritten'] : ['Situation', 'Reaction', 'Rewritten'], t.a.map(x => [esc(x[0]), esc(x[1]) || '<em>blank</em>', esc(x[3])]));
    case 'tat': case 'ppdt': return (t.a || [{ p: t.p, x: t.x }]).map(s => `<article class="story"><div class="shot">${showPic(s.p, t.k === 'ppdt')}</div><div>${p(s.x) || '<em>Nothing written.</em>'}${s.x ? checkList(storyChecks(s.x)) : ''}</div></article>`).join('');
    case 'oir': { const bad = t.a.filter(x => !x[1] && OIR.CATS[x[0]]); return `<p>${t.a.length - bad.length} of ${t.a.length} correct.</p>${bad.map(([g, , , seed, lv]) => { const q = OIR.make({ g, seed: Number(seed), lv: Number(lv) }); return `<article class="fix"><div class="ask">${q.q}</div>${q.fig || ''}<div class="opts done ${q.opts[0].startsWith('<svg') ? 'figs' : ''}">${q.opts.map((o, j) => `<div class="${j === q.ans ? 'right' : ''}"><b>${j === q.ans ? '✓' : ''}</b><span>${o}</span></div>`).join('')}</div><p>${q.why}</p></article>`; }).join('')}`; }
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
  $('#page').innerHTML = PAGE[k](a || ''); $$('nav.top a').forEach(e => e.toggleAttribute('aria-current', e.hash === '#' + (k === 'log' ? 'progress' : k))); drawTrend(); scrollTo(0, 0);
}
function backup() {
  S.saved = today(); persist(); const u = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
  Object.assign(document.createElement('a'), { href: u, download: `ssb-backup-${today()}.json` }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000); toast('Backup downloaded. Keep it in your SSB folder.');
}
document.addEventListener('click', e => {
  if (Room.on) return; const k = e.target.closest('[data-k]'), d = e.target.closest('[data-do]')?.dataset.do;
  if (k) free(k.dataset.k, JSON.parse(k.dataset.o));
  if (d === 'hour') runHour(); if (d === 'backup') backup(); if (d === 'print') print();
  if (d === 'wipe' && confirm('Delete every session, answer and note from this browser? This cannot be undone. Download a backup first if you may want them later.')) { S = FRESH(); persist(); go('today'); route(); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'setup') { const first = !S.ready; readSetup(e.target); first ? route() : toast('Settings saved.'); }
  if (e.target.id === 'piq') { BANK.PIQ.forEach(([k]) => S.piq[k] = e.target.elements[k].value.trim()); if (persist()) toast('Your file is saved.'); }
});
document.addEventListener('change', async e => {
  if (e.target.id !== 'restore' || !e.target.files[0]) return; let o; try { o = JSON.parse(await e.target.files[0].text()); } catch { }
  if (!usable(o)) toast('That file is not a backup from this app. Nothing was changed.', true);
  else if (confirm(`Replace what is here (${plural(S.sessions.length, 'session')}, ${S.tries.length} entries) with the backup (${plural(o.sessions.length, 'session')}, ${o.tries.length} entries)?`)) { S = { ...FRESH(), ...o, set: { ...FRESH().set, ...o.set } }; persist(); toast('Backup restored.'); route(); }
  e.target.value = '';
});
const tip = e => { const t = $('#tip'), a = e.target.closest?.('[data-tip]'); if (!a) return t.hidden = true; const r = a.getBoundingClientRect(); t.textContent = a.dataset.tip; t.hidden = false; t.style.left = Math.max(8, Math.min(innerWidth - t.offsetWidth - 8, r.left + r.width / 2 - t.offsetWidth / 2)) + 'px'; t.style.top = (r.top > 50 ? r.top - t.offsetHeight - 6 : r.bottom + 6) + 'px'; };
addEventListener('pointerover', tip); addEventListener('focusin', tip); addEventListener('scroll', () => $('#tip').hidden = true, true);
addEventListener('hashchange', route); addEventListener('resize', drawTrend);
addEventListener('storage', e => { if (e.key === KEY && !Room.on) { S = load(); route(); } }); // another tab saved
document.body.insertAdjacentHTML('afterbegin', OIR.HATCH); route();
if (location.protocol !== 'file:') { navigator.serviceWorker?.register('sw.js').catch(() => { }); navigator.storage?.persist?.(); } // on the web: opens offline, and asks the browser not to clear saved work
