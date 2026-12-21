// Word-level checks. They count what is on the page; they do not judge a personality.
const OLQ = {
  'Effective intelligence': /\b(improvis|solv|idea|solution|alternativ|repair|fix(ed|es)?\b|invent|using (a|the|his|her|my))/i,
  'Reasoning ability': /\b(analy[sz]|reason|assess|compar|studie[ds]|found out|because|observ|check|verif|investigat)/i,
  'Organising ability': /\b(plan|organi[sz]|arrang|schedul|divid|allocat|prepar|priorit|list|coordinat)/i,
  'Power of expression': /\b(explain|convinc|persuad|address|describ|brief|present|discuss|spoke)/i,
  'Social adaptability': /\b(adjust|adapt|mix|friend|welcom|listen|understand|understood)/i,
  'Cooperation': /\b(help|together|team|cooperat|support|assist|join|shar(e|ed|ing)\b|group)/i,
  'Sense of responsibility': /\b(duty|responsib|ensur|complet|promis|hand(ed|s)? over|care|return)/i,
  'Initiative': /\b(start|initiat|volunteer|took charge|step(s|ped)? forward|on (his|her|my) own|began)/i,
  'Self-confidence': /\b(confiden|calm|believ|trust|fac(e|es|ed)\b)/i,
  'Speed of decision': /\b(immediate|quick|at once|decid|prompt|without delay|swift)/i,
  'Ability to influence the group': /\b(led|lead|motivat|inspir|gather|guid|encourag|mobili[sz])/i,
  'Liveliness': /\b(cheer|laugh|smil|joy|energ|enjoy|humou?r|enthusias)/i,
  'Determination': /\b(continu|despite|persist|kept|keep|again|give up|practi[sc]e|determin|till|until)/i,
  'Courage': /\b(risk|brave|courag|rescu|jump|sav(e|es|ed)\b|fought|danger)/i,
  'Stamina': /\b(walk|climb|hours|tired|trek|r[au]n\b|long|night|endur|exercis)/i
};
const QUAL = Object.keys(OLQ);
const NEG = /\b(fail\w*|die[ds]?|dead|death|kill\w*|hat(e|es|ed)|cannot|can't|never|lost|lose[s]?|weak\w*|hopeless|useless|afraid|fear\w*|sad\w*|cry|cried|alone|suicide|worst|problem\w*|bad|difficult\w*)\b/i;
const wordsOf = s => (s || '').toLowerCase().match(/[a-z']+/g) || [];

function watFlags(word, a) {
  if (!a) return ['left blank']; const f = [], w = wordsOf(a);
  if (/\b(should|must|ought|have to)\b/i.test(a)) f.push('advice, not a thought');
  if (w.length < 3) f.push('too short to carry a thought');
  if (/^(an?\s|the\s)?\S+ (is|are) (an?|the|very|not) /i.test(a) && w.length < 8) f.push('definition');
  if (NEG.test(a.replace(new RegExp('\\b' + word + '\\w*', 'gi'), ''))) f.push('negative turn');
  return f;
}
const PASS = /\b(inform|tell|ask|call|report|request|complain|contact)/i, ACT = /\b(give|gave|take|took|arrange|help|go|went|reach|stop|repair|use|carry|lift|check|search|find|found|borrow|share|start|lead|led|shift|move|pull|remove|organi[sz]e|collect|continue|complete|prepare|practi[sc]e|guide|study|work|stay|speak|switch|cover|tie|throw|admit|provide|join|return|pay|treat|apply)/ig;
function srtFlags(a) {
  if (!a) return ['not reached']; const f = [], acts = (a.match(ACT) || []).length;
  if (PASS.test(a) && acts < 1) f.push('only passes it on');
  if (/\b(try|somehow|manage|handle|do the needful|as per situation|depends)\b/i.test(a) && acts < 2) f.push('vague: what exactly?');
  if (/\b(beat|slap|thrash|abuse|shout|fight)\b/i.test(a)) f.push('heat before thought');
  if (wordsOf(a).length > 32) f.push('too long for half a minute');
  if (wordsOf(a).length < 4) f.push('too thin');
  return f;
}
function storyChecks(t) {
  const w = wordsOf(t);
  return [
    ['80 to 150 words in the time given', w.length >= 80 && w.length <= 160, plural(w.length, 'word')],
    ['Names or clearly fixes the main person', /\b[a-z,]+ [A-Z][a-z]{2,}/.test(t) || /\b(\d{1,2})[- ]?(year|yr)/i.test(t) || /^[A-Z][a-z]{2,} (was|is|had|,)/.test(t), ''],
    ['Says what led to the scene', /\b(had|was|were|earlier|before|after|because|since|once|when)\b/i.test(t), ''],
    ['At least four actions', (t.match(ACT) || []).length + (t.match(/\b\w+ed\b/g) || []).length >= 4, ''],
    ['Reaches an outcome', /\b(finally|later|result|thus|success|complet|reached|won|saved|restored|recover|became|in the end|now|solved|opened|finished|thank|safe|crossed|passed|selected|decided)/i.test(t.slice(-Math.max(220, t.length * .35))), ''],
    ['Other people take part', /\b(they|team|friends?|villagers|together|group|people|colleagues|others|helped|we)\b/i.test(t), '']
  ];
}
const checkList = c => `<ul class="checks">${c.map(([t, ok, n]) => `<li class="${ok ? 'yes' : 'no'}">${esc(t)}${n ? ` <small>${esc(n)}</small>` : ''}</li>`).join('')}</ul>`;

/* ---------- reading across every session ---------- */
function thoughts() { // everything written in the psychology tests, one string per answer
  return S.tries.flatMap(t => t.k === 'wat' || t.k === 'srt' ? t.a.map(x => x[1]) : t.k === 'tat' ? t.a.map(x => x.x) : t.k === 'ppdt' ? [t.x] : []).filter(Boolean);
}
function strands() {
  const th = thoughts(), rows = {};
  for (const q of QUAL) rows[q] = { thought: th.filter(x => OLQ[q].test(x)).length, word: 0, deed: 0 };
  for (const t of S.tries) {
    if (['lect', 'gd', 'int', 'ciq', 'conf'].includes(t.k)) for (const q of t.olq || []) if (rows[q]) rows[q].word++;
    if (t.k === 'journal' && t.deed && rows[t.q]) rows[t.q].deed++;
    if (t.k === 'gpe' && t.pc === 100) rows['Organising ability'].deed++;
    if (t.k === 'pgt' && t.ok) rows['Effective intelligence'].deed++;
  }
  return { rows, total: th.length };
}
// "shown" means more than a stray word: at least 4% of answers, or two spoken or real examples
const shown = (r, total) => ({ thought: total >= 20 && r.thought / total >= .04, word: r.word >= 2, deed: r.deed >= 2 });

const STOP = new Set('the a an and or of to in is are was were be been it its he she his her him they them their we our i my me you your for on at with by from as that this will would can has have had not do does did so if but one all more than who what when which'.split(' '));
function habits() {
  const wat = of('wat').flatMap(t => t.a), srt = of('srt').flatMap(t => t.a), tales = [...of('tat').flatMap(t => t.a.map(x => x.x)), ...of('ppdt').map(t => t.x)].filter(Boolean);
  const count = l => { const m = {}; l.forEach(x => m[x] = (m[x] || 0) + 1); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const done = wat.filter(x => x[1]), sd = srt.filter(x => x[1]);
  return {
    starts: count(done.map(x => wordsOf(x[1]).slice(0, 2).join(' ')).filter(Boolean)).filter(x => x[1] > 2).slice(0, 5),
    words: count(thoughts().flatMap(x => [...new Set(wordsOf(x).filter(w => w.length > 3 && !STOP.has(w)))])).filter(x => x[1] > 3).slice(0, 14),
    advice: done.length && done.filter(x => watFlags(x[0], x[1]).includes('advice, not a thought')).length / done.length, watN: done.length,
    pass: sd.length && sd.filter(x => PASS.test(x[1].split(/[,.;]| and /)[0])).length / sd.length, srtN: sd.length,
    stuck: count(wat.filter(x => !x[1] || x[2] > 7).map(x => x[0])).slice(0, 12),
    tales: tales.length, end: tales.length && tales.filter(t => storyChecks(t)[4][1]).length / tales.length, others: tales.length && tales.filter(t => storyChecks(t)[5][1]).length / tales.length
  };
}
function insights() {
  const { rows, total } = strands(), h = habits(), out = [], pc = x => Math.round(x * 100) + '%';
  if (total >= 20) {
    const claim = QUAL.filter(q => { const s = shown(rows[q], total); return s.thought && !s.deed; }), quiet = QUAL.filter(q => { const s = shown(rows[q], total); return s.deed && !s.thought; });
    if (claim.length) out.push(['Written, but not yet lived', `Your answers often mention ${claim.slice(0, 3).join(', ').toLowerCase()}. Your deed log has fewer than two real examples. An interviewer will ask for one.`]);
    if (quiet.length) out.push(['Lived, but not written', `You have real examples of ${quiet.slice(0, 3).join(', ').toLowerCase()}, yet they hardly appear in your tests. Write from your own life more.`]);
  }
  if (h.watN >= 30 && h.advice > .12) out.push(['You advise more than you say', `${pc(h.advice)} of your word sentences use “should” or “must”. They describe other people. Try a fact, a memory or an action.`]);
  if (h.srtN >= 20 && h.pass > .3) out.push(['Your first move is to tell someone', `In ${pc(h.pass)} of situations your first step is to inform, ask or call. Say what your own hands do first.`]);
  if (h.starts[0]?.[1] >= 6) out.push(['A repeated opening', `You began ${h.starts[0][1]} word sentences with “${h.starts[0][0]}”. A psychologist reads all sixty in a row.`]);
  if (h.tales >= 6 && h.end < .6) out.push(['Stories stop before the end', `${h.end ? `Only ${pc(h.end)}` : 'None'} of your stories reach a clear outcome. Keep the last forty seconds for it.`]);
  if (h.tales >= 6 && h.others < .5) out.push(['A lonely hero', `Other people take part in only ${pc(h.others)} of your stories.`]);
  const strong = S.piq.strong, sdt = of('sdt').at(-1); if (sdt && strong && !Object.values(sdt.a).join(' ').toLowerCase().includes(strong.toLowerCase().split(/\s+/)[0])) out.push(['Two versions of you', `Your personal file says your strength is “${strong}”. Your latest self-description does not mention it.`]);
  return out;
}

/* ---------- a strict second opinion, without an API ---------- */
const askAI = (what, data) => `I am practising for the SSB interview. Review my ${what} strictly. Do not flatter me, do not score my personality and do not predict whether I will be recommended.
1. Point out the three weakest answers and say exactly why they are weak (unrealistic, vague, preachy, passive, copied-sounding, or off the topic).
2. Name any pattern that repeats across answers, with quotes.
3. Say what an assessor might ask me next because of these answers.
4. For the weakest three, do not write a model answer. Ask me one question each that would help me find my own.
5. End with one habit to practise tomorrow.

${data}`;
