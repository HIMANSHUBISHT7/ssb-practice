// Every question is rebuilt from {g, seed, lv}, so the mistake notebook stores only those three values.
function Rng(seed) {
  let a = seed >>> 0;
  const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
  f.pick = a => a[Math.floor(f() * a.length)];
  f.shuffle = arr => { const b = [...arr]; for (let i = b.length - 1; i > 0; i--) { const j = f.int(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  f.sample = (arr, n) => f.shuffle(arr).slice(0, n);
  return f;
}

const OIR = (() => {
  const CATS = {
    series: ['Number series', 'v'], letters: ['Letter series', 'v'], analogy: ['Analogies', 'v'], coding: ['Coding and decoding', 'v'],
    blood: ['Blood relations', 'v'], direction: ['Direction sense', 'v'], oddword: ['Classification', 'v'], arith: ['Basic arithmetic', 'v'],
    figseries: ['Figure series', 'n'], figclass: ['Figure classification', 'n'], mirror: ['Mirror images', 'n'], water: ['Water images', 'n'],
    complete: ['Figure completion', 'n'], spatial: ['Spatial patterns', 'n'], embedded: ['Embedded figures', 'n'], matrix: ['Matrices', 'n']
  };

  // options: pairs of [key, html]; the key decides sameness, so two options can never look alike
  function choose(r, right, wrongs, n = 4) {
    const seen = new Set([right[0]]), out = [];
    for (const w of wrongs) if (out.length < n - 1 && !seen.has(w[0])) { seen.add(w[0]); out.push(w); }
    if (out.length < n - 1) return null;
    const all = r.shuffle([right, ...out]);
    return { opts: all.map(o => o[1]), keys: all.map(o => o[0]), ans: all.indexOf(right) };
  }
  const txt = s => [String(s), String(s)];
  function numOpts(r, a, near = [1, 2, 3, 4, 5, 6, 8, 10]) {
    const w = r.shuffle(near.flatMap(d => [a + d, a - d])).filter(v => v > 0 || a <= 0);
    return choose(r, txt(a), w.map(txt));
  }
  const L = n => String.fromCharCode(65 + ((n % 26) + 26) % 26);
  const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

  const ANALOGY = `Soldier|Army|Sailor|Navy|Ship,Harbour,Anchor|a person and the service they belong to
Pen|Write|Knife|Cut|Sharp,Blade,Kitchen|a tool and what it does
Doctor|Hospital|Teacher|School|Student,Book,Lesson|a person and the place of work
Seed|Tree|Egg|Bird|Nest,Shell,Feather|the start and what it grows into
Thermometer|Temperature|Barometer|Pressure|Weather,Humidity,Wind|an instrument and what it measures
Hunger|Food|Thirst|Water|Glass,Dry,Desert|a need and what satisfies it
Captain|Team|General|Army|War,Medal,Rifle|a leader and the group led
Page|Book|Brick|Wall|Clay,Mason,Cement|a part and the whole
Cow|Calf|Horse|Foal|Mare,Stable,Pony|an animal and its young
Brave|Cowardly|Generous|Miserly|Kind,Wealthy,Helpful|opposites
Glove|Hand|Sock|Foot|Shoe,Leather,Wool|a covering and the part covered
Pilot|Aircraft|Driver|Bus|Road,Ticket,Station|an operator and the vehicle
Drought|Rain|Famine|Food|Flood,Crop,Village|a crisis and what is missing
Author|Novel|Sculptor|Statue|Stone,Chisel,Museum|a maker and the work made
Fish|Gills|Human|Lungs|Heart,Nose,Skin|a living thing and its breathing organ
Rifle|Bullet|Bow|Arrow|Target,String,Archer|a weapon and what it fires
Wheat|Flour|Milk|Curd|Cow,White,Dairy|a raw material and its product
Island|Water|Oasis|Desert|Camel,Palm,Heat|a place and what surrounds it
Whisper|Shout|Stroll|Sprint|Walk,Stop,Path|a mild form and an intense form
Carpenter|Wood|Tailor|Cloth|Shirt,Needle,Fashion|a worker and the material used
Eye|See|Ear|Hear|Sound,Head,Music|an organ and its function
Lion|Den|Bee|Hive|Honey,Flower,Swarm|an animal and its home
January|February|Tuesday|Wednesday|Monday,Thursday,Sunday|one and the next in order
Lock|Key|Problem|Solution|Question,Trouble,Doubt|a thing and what opens it
Battery|Torch|Petrol|Car|Pump,Tank,Smoke|the energy source and what it runs
Seismograph|Earthquake|Radar|Aircraft|Airport,Signal,Screen|a device and what it detects
Judge|Justice|Doctor|Health|Medicine,Patient,Clinic|a professional and the aim of the work
Chef|Kitchen|Scientist|Laboratory|Theory,Microscope,Research|a person and the workplace
Caterpillar|Butterfly|Tadpole|Frog|Pond,Fish,Toad|an early stage and the adult form
Map|Traveller|Blueprint|Builder|House,Paper,Architecture|a guide and who uses it
Ornithologist|Birds|Botanist|Plants|Gardens,Animals,Insects|a specialist and the subject
Peninsula|Three|Island|Four|One,Two,Many|a land form and the sides touched by water
Friction|Heat|Practice|Skill|Game,Coach,Effort|a cause and its effect
Mile|Distance|Kilogram|Weight|Gram,Scale,Heavy|a unit and what it measures
Fleet|Ships|Squadron|Aircraft|Pilots,Runways,Hangars|a group and its units
Helmet|Head|Shield|Body|Sword,Metal,Battle|protection and what it protects`.split('\n').map(l => l.split('|'));

  const ODD = `Rifle,Pistol,Carbine|Helmet|firearms
Major,Colonel,Captain|Commodore|Army ranks; Commodore is a naval rank
Ganga,Yamuna,Godavari|Chilika|rivers; Chilika is a lake
Copper,Iron,Silver|Bronze|elements; bronze is an alloy
Triangle,Square,Pentagon|Cube|flat figures; a cube is solid
Violin,Sitar,Guitar|Flute|string instruments
Mercury,Venus,Mars|Moon|planets
Kolkata,Mumbai,Chennai|Bhopal|coastal metros; Bhopal is inland
Kidney,Liver,Lung|Finger|internal organs
Hockey,Football,Cricket|Chess|field games
Whale,Dolphin,Bat|Shark|mammals; a shark is a fish
Wheat,Rice,Maize|Potato|cereals
Nepal,Bhutan,Bangladesh|Thailand|countries that border India
Dollar,Yen,Rupee|Bank|currencies
Metre,Mile,Furlong|Litre|units of length
Submarine,Frigate,Destroyer|Bomber|naval vessels
Honest,Loyal,Sincere|Clever|qualities of character, not of intellect
Lucknow,Jaipur,Patna|Kanpur|state capitals
Walk,Run,Crawl|Sit|ways of moving
Granite,Marble,Basalt|Coal|rocks used as stone; coal is a fuel
Cumulus,Cirrus,Stratus|Monsoon|types of cloud
Sparrow,Crow,Eagle|Ostrich|birds that fly
Keyboard,Mouse,Scanner|Printer|input devices; a printer gives output
Oxygen,Nitrogen,Hydrogen|Mercury|gases
Aravalli,Vindhya,Satpura|Thar|hill ranges; Thar is a desert
Poem,Novel,Drama|Author|forms of writing
Carrot,Radish,Beetroot|Spinach|roots; spinach is a leaf
Tabla,Mridangam,Dholak|Sarod|percussion instruments
Brahmos,Agni,Prithvi|Tejas|missiles; Tejas is an aircraft
Theft,Fraud,Robbery|Penalty|crimes`.split('\n').map(l => l.split('|'));

  const WORDS = 'CAMP BOAT FLAG DRUM TENT MARCH RIVER GUARD PLANE SCOUT BRAVE TROOP BADGE CADET ROUTE SHIELD PATROL SIGNAL COMBAT RESCUE'.split(' ');
  const BOYS = 'Arjun Kabir Ravi Vikram Sunil Karan Rohan Imran'.split(' '), GIRLS = 'Meera Anita Priya Neha Divya Sara Kavita Asha'.split(' '), NAMES = [...BOYS, ...GIRLS];

  /* ---------- family tree for blood relations ---------- */
  // 0,1 grandparents; 2,3,4 their children; 5,6 spouses of 2,3; 7,8 children of 2; 9,10 children of 3
  const PAR = { 2: [0, 1], 3: [0, 1], 4: [0, 1], 7: [2, 5], 8: [2, 5], 9: [3, 6], 10: [3, 6] };
  const SP = { 0: 1, 1: 0, 2: 5, 5: 2, 3: 6, 6: 3 };
  const sib = (a, b) => a !== b && PAR[a] && PAR[b] && PAR[a][0] === PAR[b][0];
  const isPar = (a, b) => !!PAR[b]?.includes(a);
  function relation(a, b, m) { // what is a to b
    const g = (x, y) => m[a] ? x : y, ps = PAR[b] || [];
    if (isPar(a, b)) return g('father', 'mother');
    if (isPar(b, a)) return g('son', 'daughter');
    if (sib(a, b)) return g('brother', 'sister');
    if (SP[a] === b) return g('husband', 'wife');
    if (ps.some(p => isPar(a, p))) return g('grandfather', 'grandmother');
    if ((PAR[a] || []).some(p => isPar(b, p))) return g('grandson', 'granddaughter');
    if (ps.some(p => sib(a, p) || (SP[a] !== undefined && sib(SP[a], p)))) return g('uncle', 'aunt');
    if ((PAR[a] || []).some(p => sib(b, p) || (SP[b] !== undefined && sib(SP[b], p)))) return g('nephew', 'niece');
    if (ps.some(p => (PAR[a] || []).some(q => sib(p, q)))) return 'cousin';
    if (SP[b] !== undefined && isPar(a, SP[b])) return g('father-in-law', 'mother-in-law');
    if (SP[a] !== undefined && isPar(b, SP[a])) return g('son-in-law', 'daughter-in-law');
    if ((SP[a] !== undefined && sib(SP[a], b)) || (SP[b] !== undefined && sib(a, SP[b]))) return g('brother-in-law', 'sister-in-law');
    return null;
  }

  /* ---------- drawing ---------- */
  const svg = (inner, vb = '0 0 100 100', cls = '') => `<svg class="fig ${cls}" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const pt = (cx, cy, rad, deg) => [cx + rad * Math.sin(deg * Math.PI / 180), cy - rad * Math.cos(deg * Math.PI / 180)].map(v => +v.toFixed(1));
  const poly = (n, cx, cy, rad, extra = '') => `<polygon points="${Array.from({ length: n }, (_, i) => pt(cx, cy, rad, i * 360 / n)).join(' ')}" ${extra}/>`;
  const row = figs => `<div class="figrow">${figs.join('')}</div>`;

  // glyph: unit segments on a 4x4 lattice plus one dot; keys ignore position so shifted copies count as the same shape
  const D4 = [p => p, ([x, y]) => [3 - y, x], ([x, y]) => [3 - x, 3 - y], ([x, y]) => [y, 3 - x], ([x, y]) => [3 - x, y], ([x, y]) => [x, 3 - y], ([x, y]) => [y, x], ([x, y]) => [3 - y, 3 - x]];
  const [ID, R90, R180, R270, FX, FY] = [0, 1, 2, 3, 4, 5];
  const segNorm = s => s.map(([a, b]) => (a[0] - b[0] || a[1] - b[1]) > 0 ? [b, a] : [a, b]);
  function gKey(g) {
    const pts = g.s.flat(), mx = Math.min(...pts.map(p => p[0])), my = Math.min(...pts.map(p => p[1]));
    return segNorm(g.s).map(([a, b]) => [a[0] - mx, a[1] - my, b[0] - mx, b[1] - my].join('')).sort().join('|') + '@' + (g.d ? [g.d[0] - mx, g.d[1] - my] : '');
  }
  const gT = (g, t) => ({ s: g.s.map(e => e.map(D4[t])), d: g.d && D4[t](g.d) });
  function walk(r, n, size = 4) {
    const s = [], used = new Set(); let p = [r.int(0, size - 1), r.int(0, size - 1)], d = p;
    for (let guard = 0; s.length < n && guard < 200; guard++) {
      const q = [p[0] + r.int(-1, 1), p[1] + r.int(-1, 1)];
      if (q[0] < 0 || q[1] < 0 || q[0] >= size || q[1] >= size || (q[0] === p[0] && q[1] === p[1])) continue;
      const k = [p, q].map(String).sort().join('-'); if (used.has(k)) continue;
      used.add(k); s.push([p, q]); p = q;
    }
    return { s, d };
  }
  function glyph(r, n) { for (;;) { const g = walk(r, n); if (g.s.length === n && new Set(D4.map((_, i) => gKey(gT(g, i)))).size === 8) return g; } }
  function gDraw(g, cls = '') {
    const pts = g.s.flat(), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const ox = 50 - (Math.min(...xs) + Math.max(...xs)) * 12, oy = 50 - (Math.min(...ys) + Math.max(...ys)) * 12;
    const P = p => [ox + p[0] * 24, oy + p[1] * 24];
    return svg(g.s.map(([a, b]) => `<path d="M${P(a)}L${P(b)}"/>`).join('') + (g.d ? `<circle cx="${P(g.d)[0]}" cy="${P(g.d)[1]}" r="6" fill="currentColor"/>` : ''), '0 0 100 100', cls);
  }
  const gOpt = g => [gKey(g), gDraw(g)];

  function flipQ(r, lv, water) {
    const line = water ? '<path d="M8 96H92" stroke-dasharray="5 5"/>' : '<path d="M96 8V92" stroke-dasharray="5 5"/>';
    const why = water ? 'Water turns the figure upside down. Left stays left, top becomes bottom.' : 'A mirror at the side swaps left and right. Top stays top.';
    const q = water ? 'Which option is the reflection of this in still water?' : 'Which option is the mirror image when the mirror stands on the right?';
    if (lv > 1 && r() < .5) {
      const s = r.sample([...'FGJLPR2457'], lv + 2).join(''), rev = [...s].reverse().join('');
      const t = (str, sx, sy) => svg(`<text x="0" y="0" transform="translate(100 32) scale(${sx} ${sy})" text-anchor="middle" dominant-baseline="central" font-size="42" font-family="Arial,sans-serif" font-weight="700" fill="currentColor" stroke="none">${str}</text>`, '0 0 200 64', 'wide');
      const o = (str, sx, sy) => [str + sx + sy, t(str, sx, sy)];
      return { q, fig: t(s, 1, 1), why, ...choose(r, water ? o(s, 1, -1) : o(s, -1, 1), r.shuffle([water ? o(s, -1, 1) : o(s, 1, -1), o(s, -1, -1), o(rev, 1, 1), o(rev, water ? 1 : -1, water ? -1 : 1)])) };
    }
    const g = glyph(r, 4 + lv), right = gT(g, water ? FY : FX);
    return { q, fig: gDraw(g).replace('</svg>', line + '</svg>'), why, ...choose(r, gOpt(right), r.shuffle([ID, R90, R180, R270, water ? FX : FY, 6, 7]).map(i => gOpt(gT(g, i)))) };
  }

  const SHAPES = ['circle', 'square', 'triangle', 'diamond', 'hexagon'];
  function shape(s, cx, cy, rad, fill) {
    const f = `fill="${fill === 2 ? 'currentColor' : fill === 1 ? 'url(#hatch)' : 'none'}"`;
    return s === 0 ? `<circle cx="${cx}" cy="${cy}" r="${rad}" ${f}/>` : s === 1 ? `<rect x="${cx - rad * .85}" y="${cy - rad * .85}" width="${rad * 1.7}" height="${rad * 1.7}" ${f}/>`
      : s === 2 ? poly(3, cx, cy + rad * .2, rad * 1.15, f) : s === 3 ? poly(4, cx, cy, rad * 1.15, f) : poly(6, cx, cy, rad, f);
  }
  const HATCH = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="currentColor" stroke-width="2.4"/></pattern></defs></svg>';

  const NETS = [
    [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]],
    [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]
  ];
  // Roll a cube over the net: whichever face is underneath gets printed by that square.
  function opposites(net) {
    const at = new Map(net.map((c, i) => [String(c), i])), face = {}, seen = new Set([0]), q = [[0, { b: 0, t: 1, n: 2, s: 3, e: 4, w: 5 }]];
    const roll = { '1,0': c => ({ b: c.e, e: c.t, t: c.w, w: c.b, n: c.n, s: c.s }), '-1,0': c => ({ b: c.w, w: c.t, t: c.e, e: c.b, n: c.n, s: c.s }), '0,1': c => ({ b: c.s, s: c.t, t: c.n, n: c.b, e: c.e, w: c.w }), '0,-1': c => ({ b: c.n, n: c.t, t: c.s, s: c.b, e: c.e, w: c.w }) };
    while (q.length) {
      const [i, c] = q.shift(); face[c.b] = i;
      for (const d in roll) { const [dx, dy] = d.split(',').map(Number), j = at.get(String([net[i][0] + dx, net[i][1] + dy])); if (j !== undefined && !seen.has(j)) { seen.add(j); q.push([j, roll[d](c)]); } }
    }
    const o = {}; for (const [a, b] of [[0, 1], [2, 3], [4, 5]]) { o[face[a]] = face[b]; o[face[b]] = face[a]; } return o;
  }

  const G = {
    series(r, lv) {
      const k = r.pick([['ap', 'gp', 'alt'], ['sq', 'diff', 'mix'], ['fib', 'cube', 'grow', 'mix', 'diff']].slice(0, lv).flat());
      let s = [], why, a = r.int(2, 12), d = r.int(3, 9);
      if (k === 'ap') { d *= r.pick([1, 1, -1]); if (d < 0) a = r.int(60, 90); s = Array.from({ length: 6 }, (_, i) => a + i * d); why = `Each term changes by ${d > 0 ? '+' : ''}${d}.`; }
      if (k === 'gp') { a = r.int(2, 5); d = r.int(2, 3); s = Array.from({ length: 6 }, (_, i) => a * d ** i); why = `Each term is multiplied by ${d}.`; }
      if (k === 'alt') { const b = r.int(30, 50), e = r.int(2, 5); s = Array.from({ length: 7 }, (_, i) => i % 2 ? b - e * (i - 1) / 2 : a + d * i / 2); why = `Two series are interleaved. The 1st, 3rd, 5th terms go up by ${d}; the others go down by ${e}.`; }
      if (k === 'sq') { const c = r.int(-2, 3), z = r.int(2, 6); s = Array.from({ length: 6 }, (_, i) => (z + i) ** 2 + c); why = `Squares of ${z}, ${z + 1}, ${z + 2}…${c ? `, each ${c > 0 ? 'plus' : 'minus'} ${Math.abs(c)}` : ''}.`; }
      if (k === 'cube') { const c = r.int(-1, 2), z = r.int(1, 3); s = Array.from({ length: 6 }, (_, i) => (z + i) ** 3 + c); why = `Cubes of ${z}, ${z + 1}, ${z + 2}…${c ? `, each ${c > 0 ? 'plus' : 'minus'} ${Math.abs(c)}` : ''}.`; }
      if (k === 'diff') { const e = r.int(2, 4); s = [a]; for (let i = 0; i < 5; i++) s.push(s[i] + d + e * i); why = `The gaps are ${d}, ${d + e}, ${d + 2 * e}… and grow by ${e} each time.`; }
      if (k === 'mix') { const c = r.pick([-2, -1, 1, 2, 3]); a = r.int(3, 7); s = [a]; for (let i = 0; i < 5; i++) s.push(s[i] * 2 + c); why = `Double the term, then ${c > 0 ? 'add' : 'subtract'} ${Math.abs(c)}.`; }
      if (k === 'fib') { s = [r.int(1, 6), r.int(2, 8)]; for (let i = 0; i < 5; i++) s.push(s[i] + s[i + 1]); why = 'Each term is the sum of the two before it.'; }
      if (k === 'grow') { a = r.int(2, 4); s = [a]; for (let i = 1; i < 6; i++) s.push(s[i - 1] * i); s = s.slice(1); why = 'Multiply by 2, then 3, then 4, then 5.'; }
      const ans = s.pop();
      return { q: `What comes next?<b class="seq">${s.join(', ')}, ?</b>`, why: `${why} Next is ${ans}.`, ...numOpts(r, ans, Math.abs(ans) > 60 ? [2, 4, 5, 6, 8, 10, 12, 16] : [1, 2, 3, 4, 5, 6]) };
    },
    letters(r, lv) {
      const k = r.int(1, lv + 1), a = r.int(0, 8), d = r.int(2, 4); let f, why;
      if (k === 1) { f = i => L(a + i * d); why = `Move ${d} letters forward each time.`; }
      if (k === 2) { f = i => L(a + i) + L(25 - a - i); why = 'The first letter moves forward by one, the second is its opposite from the end of the alphabet.'; }
      if (k === 3) { f = i => L(a + i * (i + 1) / 2 + i); why = 'The jump grows by one each time: 2, 3, 4, 5…'; }
      if (k === 4) { f = i => L(a + i * d) + L(a + 1 + i * (d + 1)) + L(a + 20 - i); why = `First letter +${d}, second letter +${d + 1}, third letter −1.`; }
      const s = [0, 1, 2, 3].map(f), ans = f(4), shift = (w, j, n) => [...w].map((c, i) => i === j ? L(c.charCodeAt(0) - 65 + n) : c).join('');
      return { q: `What comes next?<b class="seq">${s.join(', ')}, ?</b>`, why: `${why} Next is ${ans}.`, ...choose(r, txt(ans), r.shuffle([1, -1, 2, -2, 3].flatMap(n => [...ans].map((_, j) => shift(ans, j, n)))).map(txt)) };
    },
    analogy(r) {
      let [a, b, c, d, w, why] = r.pick(ANALOGY);
      return { q: `<b class="seq">${a} : ${b} :: ${c} : ?</b>`, why: `The link is ${why}. ${a} goes with ${b}; ${c} goes with ${d}.`, ...choose(r, txt(d), w.split(',').map(txt)) };
    },
    coding(r, lv) {
      const [a, b] = r.sample(WORDS, 2), k = r.int(1, 3), kind = r.int(1, lv + 1);
      const sh = (w, f) => [...w].map((c, i) => L(c.charCodeAt(0) - 65 + f(i))).join(''), rev = w => [...w].reverse().join('');
      if (kind === 4) {
        const sum = w => [...w].reduce((t, c) => t + c.charCodeAt(0) - 64, 0);
        return { q: `If ${a} is written as ${sum(a)}, what is ${b} written as?`, why: `Add the alphabet positions (A = 1). ${b} = ${[...b].map(c => c.charCodeAt(0) - 64).join(' + ')} = ${sum(b)}.`, ...numOpts(r, sum(b)) };
      }
      const f = kind === 1 ? w => sh(w, () => k) : kind === 2 ? w => rev(sh(w, () => k)) : w => sh(w, i => i % 2 ? -k : k);
      const why = [, `Every letter moves ${k} forward.`, `Move every letter ${k} forward, then write the word backwards.`, `Letters move +${k}, −${k}, +${k}, −${k} in turn.`][kind];
      const w = [sh(b, () => k), rev(sh(b, () => k)), sh(b, () => -k), sh(b, () => k + 1), sh(b, i => i % 2 ? k : -k), sh(b, i => i % 2 ? -k : k), rev(b)];
      return { q: `In a code, ${a} is written as <b>${f(a)}</b>. How is <b>${b}</b> written?`, why: `${why} So ${b} becomes ${f(b)}.`, ...choose(r, txt(f(b)), r.shuffle(w).map(txt)) };
    },
    blood(r, lv) {
      const REL = ['father', 'mother', 'son', 'daughter', 'brother', 'sister', 'uncle', 'aunt', 'nephew', 'niece', 'grandfather', 'grandmother', 'grandson', 'granddaughter', 'father-in-law', 'mother-in-law', 'son-in-law', 'daughter-in-law', 'brother-in-law', 'sister-in-law', 'cousin'];
      for (;;) {
        const m = { 0: 1, 1: 0 }; for (const i of [2, 3, 4, 7, 8, 9, 10]) m[i] = r.int(0, 1); m[5] = 1 - m[2]; m[6] = 1 - m[3];
        const nb = x => Array.from({ length: 11 }, (_, i) => i).filter(y => isPar(x, y) || isPar(y, x) || sib(x, y) || SP[x] === y);
        const path = [r.int(0, 10)];
        while (path.length < Math.min(lv, 2) + 2) { const n = nb(path.at(-1)).filter(y => !path.includes(y)); if (!n.length) break; path.push(r.pick(n)); }
        const a = path[0], z = path.at(-1), ans = path.length > 2 && relation(a, z, m);
        if (!ans || nb(a).includes(z)) continue;
        const boys = r.shuffle(BOYS), girls = r.shuffle(GIRLS), nm = path.map(p => (m[p] ? boys : girls).pop()), P = i => nm[i];
        const facts = path.slice(0, -1).map((p, i) => `${P(i)} is the ${relation(p, path[i + 1], m)} of ${P(i + 1)}.`);
        const male = m[a], pool = REL.filter((x, i) => x === 'cousin' || (i % 2 === 0) === !!male);
        return { q: `${facts.join(' ')} How is ${P(0)} related to ${P(path.length - 1)}?`, why: `Follow the chain one link at a time: ${facts.join(' ')} That makes ${P(0)} the ${ans} of ${P(path.length - 1)}.`, ...choose(r, txt(ans), r.shuffle(pool).map(txt)) };
      }
    },
    direction(r, lv) {
      const D = ['north', 'east', 'south', 'west'], who = r.pick(NAMES), turn = (d, t) => (d + (t ? 1 : 3)) % 4;
      if (lv === 1 && r() < .4) {
        let d = r.int(0, 3); const s = d, t = [r.int(0, 1), r.int(0, 1), r.int(0, 1)]; t.forEach(x => d = turn(d, x));
        return { q: `${who} faces ${D[s]} and turns ${t.map(x => x ? 'right' : 'left').join(', then ')}. Which way does ${who} face now?`, why: `Track one turn at a time from ${D[s]}. The final direction is ${D[d]}.`, ...choose(r, txt(D[d]), D.map(txt)) };
      }
      const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15]]), d0 = r.int(0, 3), t1 = r.int(0, 1), extra = lv > 1 ? r.int(2, 6) : 0;
      const d1 = turn(d0, t1), back = turn(turn(d0, t1), t1), v = [0, 0], go = (d, n) => { v[0] += [0, 1, 0, -1][d] * n; v[1] += [1, 0, -1, 0][d] * n; };
      go(d0, p + extra); go(d1, q); if (extra) go(back, extra);
      const dir = (v[1] > 0 ? 'north' : 'south') + '-' + (v[0] > 0 ? 'east' : 'west'), T = t1 ? 'right' : 'left';
      const story = `${who} walks ${p + extra} km ${D[d0]}, turns ${T} and walks ${q} km${extra ? `, then turns ${T} again and walks ${extra} km` : ''}.`;
      const o = (n, x) => txt(`${n} km ${x}`), all = ['north-east', 'north-west', 'south-east', 'south-west'];
      return { q: `${story} How far is ${who} from the start, and in which direction?`, why: `Net movement is ${p} km ${D[d0]} and ${q} km ${D[d1]}. Distance = √(${p}² + ${q}²) = ${h} km, to the ${dir}.`, ...choose(r, o(h, dir), r.shuffle([...all.map(x => o(h, x)), o(p + q, dir), o(h + 2, dir)])) };
    },
    oddword(r, lv) {
      if (r() < .3) {
        const k = r.int(0, 2), sets = [[[11, 13, 17, 19, 23, 29, 31, 37, 41, 43], [21, 27, 33, 39, 51, 57], 'prime numbers'], [[16, 25, 36, 49, 64, 81, 100, 121], [20, 30, 48, 56, 72, 90], 'perfect squares'], [[21, 28, 35, 42, 56, 63, 77, 84], [27, 33, 44, 52, 65, 79], 'multiples of 7']][k];
        const x = r.pick(sets[1]); return { q: 'Which one does not belong?', why: `The others are ${sets[2]}. ${x} is not.`, ...choose(r, txt(x), r.sample(sets[0], 3).map(txt)) };
      }
      const [m, odd, why] = r.pick(ODD); return { q: 'Which one does not belong?', why: `The others are ${why}. The odd one is ${odd}.`, ...choose(r, txt(odd), m.split(',').map(txt)) };
    },
    arith(r, lv) {
      const k = r.int(0, 3 + lv * 2), who = r.pick(NAMES); let q, a, why, near;
      if (k === 0) { const n = r.int(4, 20) * 20, p = r.pick([5, 10, 15, 20, 25, 30, 40]); a = n * p / 100; q = `What is ${p}% of ${n}?`; why = `${n} × ${p} ÷ 100 = ${a}.`; }
      else if (k === 1) { const s = r.pick([36, 45, 54, 60, 72, 80]), t = r.pick([2, 3, 4, 5]); a = s * t; q = `A convoy moves at ${s} km/h. How many kilometres does it cover in ${t} hours?`; why = `${s} × ${t} = ${a} km.`; near = [6, 9, 10, 12, 18, 20]; }
      else if (k === 2) { const m = r.int(12, 40), n = r.sample([-6, -4, -2, 0, 1, 3, 5, 7], 4), x = [...n, -n.reduce((p, c) => p + c, 0)].map(v => m + v); a = m; q = `Find the average of ${x.join(', ')}.`; why = `The sum is ${m * 5}. Divide by 5 to get ${m}.`; }
      else if (k === 3) { const l = r.int(8, 20), R = r.int(9, 22); a = l + R - 1; q = `In a row, ${who} is ${nth(l)} from the left and ${nth(R)} from the right. How many people are in the row?`; why = `${l} + ${R} − 1 = ${a}, because ${who} is counted twice.`; }
      else if (k === 4) { const x = r.int(2, 5), y = x + r.int(1, 4), u = r.int(4, 12); a = y * u; q = `${(x + y) * u} rations are divided between two posts in the ratio ${x} : ${y}. How many does the larger share have?`; why = `One part = ${(x + y) * u} ÷ ${x + y} = ${u}. The larger share is ${y} × ${u} = ${a}.`; near = [u, 2 * u, 2, 4, 5, 6, 8]; }
      else if (k === 5) { const [x, y, z] = r.pick([[6, 3, 2], [12, 6, 4], [20, 5, 4], [30, 15, 10], [12, 4, 3], [24, 12, 8], [15, 10, 6]]); a = z; q = `One team can dig a trench in ${x} hours, another in ${y} hours. How many hours do they need together?`; why = `1/${x} + 1/${y} = 1/${z}, so ${z} hours.`; near = [1, 2, 3, 4, 5]; }
      else if (k === 6) { const t = r.pick([90, 120, 150, 180, 240]), s = r.pick([36, 54, 72, 90]); a = t / (s * 5 / 18); if (!Number.isInteger(a)) { a = 10; q = 'A train 150 m long runs at 54 km/h. How many seconds does it take to pass a pole?'; why = '54 km/h = 15 m/s. 150 ÷ 15 = 10 seconds.'; } else { q = `A train ${t} m long runs at ${s} km/h. How many seconds does it take to pass a pole?`; why = `${s} km/h = ${s * 5 / 18} m/s. ${t} ÷ ${s * 5 / 18} = ${a} seconds.`; } }
      else if (k === 7) { const n = r.int(8, 16), m = r.int(2, 4); a = n; q = `A father is ${m} times as old as his son. Together they are ${n * (m + 1)} years old. How old is the son?`; why = `Son = ${n * (m + 1)} ÷ ${m + 1} = ${n}.`; }
      else if (k === 8) { const c = r.int(4, 20) * 50, p = r.pick([10, 20, 30, 40]); a = c * (100 + p) / 100; q = `A trader buys a radio for ₹${c} and wants a ${p}% profit. What is the selling price in rupees?`; why = `${c} × ${100 + p}/100 = ${a}.`; near = [10, 20, 25, 30, 40, 50]; }
      else { const men = r.pick([6, 8, 10, 12]), d = r.pick([10, 12, 15, 20]), m2 = men * 2; a = d / 2; if (!Number.isInteger(a)) { q = `${men} men finish a bunker in 20 days. How many days do ${m2} men need?`; a = 10; } else q = `${men} men finish a bunker in ${d} days. How many days do ${m2} men need?`; why = `Twice the men, half the time: ${a} days.`; near = [1, 2, 3, 4, 5]; }
      return { q, why, ...numOpts(r, a, near) };
    },
    figseries(r, lv) {
      const s0 = { a: r.int(0, 7), p: r.int(0, 7), n: r.int(3, 4) }, da = r.pick([1, 2, 3, -1, -2, -3]), dp = lv > 1 ? r.pick([1, 2, 3, -1, -2]) : 0, dn = lv > 2 ? 1 : 0;
      const at = i => ({ a: ((s0.a + da * i) % 8 + 8) % 8, p: ((s0.p + dp * i) % 8 + 8) % 8, n: s0.n + dn * i });
      const draw = s => { const t = pt(50, 50, 24, s.a * 45), w1 = pt(50, 50, 15, s.a * 45 - 26), w2 = pt(50, 50, 15, s.a * 45 + 26), d = pt(50, 50, 40, s.p * 45); return svg((lv > 2 ? poly(s.n, 50, 50, 31) : '<circle cx="50" cy="50" r="31"/>') + `<path d="M50 50L${t}M${w1}L${t}L${w2}"/>` + (lv > 1 ? `<circle cx="${d[0]}" cy="${d[1]}" r="6" fill="currentColor" stroke="none"/>` : '')); };
      const o = s => [`${s.a},${lv > 1 ? s.p : 0},${s.n}`, draw(s)], z = at(4), m = (v, k) => ((v + k) % 8 + 8) % 8;
      const w = [{ ...z, a: m(z.a, 2) }, { ...z, a: m(z.a, -1) }, { ...z, a: m(z.a, 4) }, { ...z, a: m(z.a, 1) }]; if (lv > 1) w.push({ ...z, p: m(z.p, 2) }, { ...z, p: m(z.p, 4) }, { ...z, p: m(z.p, -1) }); if (lv > 2) w.push({ ...z, n: z.n - 1 }, { ...z, n: z.n + 1 });
      const turn = k => `${Math.abs(k) * 45}° ${k > 0 ? 'clockwise' : 'anticlockwise'}`;
      return { q: 'Which figure comes next in the series?', fig: row([0, 1, 2, 3].map(i => draw(at(i)))), why: `The arrow turns ${turn(da)} each step.${dp ? ` The dot moves ${turn(dp)}.` : ''}${dn ? ' The outer shape gains one side.' : ''}`, ...choose(r, o(z), r.shuffle(w).map(o)) };
    },
    figclass(r, lv) {
      if (lv === 1 || r() < .35) {
        const n = r.sample([3, 4, 5, 6, 7], 4), bad = 0, draw = (k, d) => svg(poly(k, 50, 50, 42) + Array.from({ length: d }, (_, i) => { const p = pt(50, 52, 15, i * 360 / d); return `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="currentColor" stroke="none"/>`; }).join(''));
        const o = (k, d) => [k + '-' + d, draw(k, d)], off = r.pick([-1, 1]);
        return { q: 'Which figure does not belong?', why: `In the others the number of dots equals the number of sides. The odd one has ${n[bad]} sides and ${n[bad] + off} dots.`, ...choose(r, o(n[0], n[0] + off), n.slice(1).map(k => o(k, k))) };
      }
      const g = glyph(r, 4 + lv);
      return { q: 'Three of these are the same figure turned around. Which one is different?', why: 'The odd one is a mirror image. No amount of turning makes it match the other three.', ...choose(r, gOpt(gT(g, r.pick([4, 5, 6, 7]))), r.sample([0, 1, 2, 3], 3).map(i => gOpt(gT(g, i)))) };
    },
    mirror: (r, lv) => flipQ(r, lv, false),
    water: (r, lv) => flipQ(r, lv, true),
    complete(r, lv) {
      const n = lv > 1 ? 4 : 3, c = 50 / n;
      const draw = (cells, ox = 0, oy = 0, k = 1) => cells.map(([x, y, t]) => t ? `<circle cx="${ox + (x + .5) * c * k}" cy="${oy + (y + .5) * c * k}" r="${c * k * .34}" stroke-width="2"/>` : `<rect x="${ox + x * c * k}" y="${oy + y * c * k}" width="${c * k}" height="${c * k}" fill="currentColor" stroke="none"/>`).join('');
      const T = [([x, y, t]) => [x, y, t], ([x, y, t]) => [n - 1 - x, y, t], ([x, y, t]) => [x, n - 1 - y, t], ([x, y, t]) => [n - 1 - x, n - 1 - y, t], ([x, y, t]) => [y, x, t], ([x, y, t]) => [n - 1 - y, x, t], ([x, y, t]) => [y, n - 1 - x, t]];
      const key = q => q.map(String).sort().join('|');
      for (;;) {
        const q = []; for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) if (r() < .42) q.push([x, y, r() < .3 ? 1 : 0]);
        if (q.length < 3 || new Set(T.map(t => key(q.map(t)))).size < 7) continue;
        const o = t => { const v = q.map(T[t]); return [key(v), svg('<rect x="1" y="1" width="98" height="98" stroke-width="1.5"/>' + draw(v, 0, 0, 2))]; };
        const full = svg(draw(q) + draw(q.map(T[1]), 50, 0) + draw(q.map(T[2]), 0, 50) + '<rect x="1" y="1" width="98" height="98" stroke-width="1.5"/><rect x="50" y="50" width="49" height="49" stroke-width="1.5" stroke-dasharray="4 4"/><text x="75" y="83" text-anchor="middle" font-size="26" fill="currentColor" stroke="none">?</text>', '0 0 100 100', 'big');
        return { q: 'Which piece completes the pattern?', fig: full, why: 'The pattern is symmetrical about both centre lines. The missing corner is the top-left corner flipped both ways.', ...choose(r, o(3), r.shuffle([0, 1, 2, 4, 5, 6]).map(o)) };
      }
    },
    spatial(r, lv) {
      if (r() < .5) {
        const net = NETS[lv === 1 ? 0 : r.int(0, NETS.length - 1)], op = opposites(net), sy = r.shuffle(['A', 'B', 'C', 'D', 'E', 'F']), i = r.int(0, 5);
        const w = Math.max(...net.map(c => c[0])) + 1, h = Math.max(...net.map(c => c[1])) + 1;
        const fig = svg(net.map(([x, y], j) => `<rect x="${x * 40 + 2}" y="${y * 40 + 2}" width="40" height="40"/><text x="${x * 40 + 22}" y="${y * 40 + 31}" text-anchor="middle" font-size="24" font-weight="700" fill="currentColor" stroke="none">${sy[j]}</text>`).join(''), `0 0 ${w * 40 + 4} ${h * 40 + 4}`, 'big');
        return { q: `This sheet is folded into a cube. Which face is opposite <b>${sy[i]}</b>?`, fig, why: `Faces two squares apart in a straight line end up opposite; fold the rest around them. ${sy[i]} faces ${sy[op[i]]}.`, ...choose(r, txt(sy[op[i]]), r.shuffle(sy.filter((_, j) => j !== i)).map(txt)) };
      }
      for (;;) {
        const two = lv > 1, holes = r.sample([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]], lv > 2 ? 2 : 1), H = 6;
        const P = [[0, 0], [1, 0], [0, 1], [1, 1]], un = (mx, my) => { const s = new Set(); for (const [x, y] of holes) for (const [a, b] of two ? P : P.slice(0, 2)) s.add([a ? (mx ? H - 1 - x : x + 3) : x, b ? (my ? H - 1 - y : y + 3) : y].join()); return [...s].sort(); };
        const yy = two ? 1 : 2, sheet = s => svg('<rect x="4" y="4" width="92" height="92"/>' + s.map(k => { const [x, y] = k.split(',').map(Number); return `<circle cx="${4 + (x + .5) * 92 / 6}" cy="${4 + (y * yy + .5 * yy) * 92 / 6}" r="4.6" fill="currentColor" stroke="none"/>`; }).join('')), o = s => [s.join('|'), sheet(s)];
        const good = un(true, true), half = holes.map(String).sort(), w = [un(false, true), un(true, false), un(false, false), half, good.slice(1), good.slice(0, -1)];
        const c = choose(r, o(good), w.map(o)); if (!c) continue;
        const f1 = svg('<rect x="4" y="4" width="92" height="92"/><path d="M50 4V96" stroke-dasharray="5 5"/><path d="M78 50H30M38 42L30 50L38 58"/>');
        const f2 = svg('<rect x="4" y="4" width="46" height="92"/><path d="M4 50H50" stroke-dasharray="5 5"/><path d="M27 78V30M19 38L27 30L35 38"/>');
        const f3 = svg(`<rect x="4" y="4" width="46" height="${two ? 46 : 92}"/>` + holes.map(([x, y]) => `<circle cx="${4 + (x + .5) * 92 / 6}" cy="${4 + (y * yy + .5 * yy) * 92 / 6}" r="4.6" fill="currentColor" stroke="none"/>`).join(''));
        return { q: 'The sheet is folded as shown and then punched. How does it look when opened?', fig: row(two ? [f1, f2, f3] : [f1, f3]), why: `Each hole is mirrored across every fold line, so ${holes.length} punch${holes.length > 1 ? 'es' : ''} through ${two ? 4 : 2} layers give${holes.length > 1 ? '' : 's'} ${good.length} holes.`, ...c };
      }
    },
    embedded(r, lv) {
      const k = s => segNorm(s).map(e => e.flat().join(''));
      const has = (big, small) => { const B = new Set(k(big)); for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) if (k(small.map(e => e.map(p => [p[0] + x, p[1] + y]))).every(v => B.has(v))) return true; return false; };
      const noise = n => { const g = walk(r, n); return g.s; }, draw = s => gDraw({ s: [...s] }), uniq = s => { const m = new Map(k(s).map((x, i) => [x, s[i]])); return [...m.values()]; };
      for (;;) {
        const t = walk(r, 3 + (lv > 1 ? 1 : 0), 3); if (new Set(t.s.flat().map(p => p[0])).size < 2 || new Set(t.s.flat().map(p => p[1])).size < 2 || t.s.length < 3) continue;
        const dx = r.int(0, 1), dy = r.int(0, 1), n = 6 + lv * 2, good = uniq([...t.s.map(e => e.map(p => [p[0] + dx, p[1] + dy])), ...noise(n - 3)]), bad = [];
        for (let i = 0; i < 60 && bad.length < 3; i++) { const b = noise(good.length); if (b.length === good.length && !has(b, t.s)) bad.push(b); }
        const c = bad.length === 3 && choose(r, [gKey({ s: good }), draw(good)], bad.map(b => [gKey({ s: b }), draw(b)])); if (!c) continue;
        return { q: 'Which option contains this figure, the same size and the same way up?', fig: draw(t.s), why: 'Pick one unusual corner of the small figure and hunt for only that corner in each option.', ...c };
      }
    },
    matrix(r, lv) {
      const sh = r.sample([0, 1, 2, 3, 4], 3), fl = r.shuffle([0, 1, 2]), ct = r.shuffle([1, 2, 3]);
      const rule = lv === 1 ? (y, x) => [sh[y], fl[x], 1] : lv === 2 ? (y, x) => [sh[(x + y) % 3], fl[y], ct[x]] : (y, x) => [sh[(x + y) % 3], fl[(x + 2 * y) % 3], ct[x]];
      const draw = ([s, f, c]) => svg(c === 1 ? shape(s, 50, 50, 30, f) : c === 2 ? shape(s, 28, 50, 18, f) + shape(s, 72, 50, 18, f) : shape(s, 50, 27, 16, f) + shape(s, 26, 70, 16, f) + shape(s, 74, 70, 16, f)), o = v => [v.join(), draw(v)];
      const a = rule(2, 2), w = []; for (const s of sh) for (const f of fl) for (const c of lv === 1 ? [1] : ct) if ([s !== a[0], f !== a[1], c !== a[2]].filter(Boolean).length === 1) w.push([s, f, c]);
      const cells = []; for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) cells.push(x === 2 && y === 2 ? '<b>?</b>' : draw(rule(y, x)));
      return { q: 'Which figure completes the grid?', fig: `<div class="grid3">${cells.map(c => `<i>${c}</i>`).join('')}</div>`, why: lv === 1 ? 'Each row keeps one shape. Each column keeps one shading.' : `Each shape appears once in every row and column. ${lv === 2 ? 'Each row keeps one shading.' : 'Each shading also appears once in every row and column.'} Each column keeps one count.`, ...choose(r, o(a), r.shuffle(w).map(o)) };
    }
  };

  function make({ g, seed, lv }) {
    lv = Math.max(1, Math.min(3, lv));
    for (let s = seed; ; s++) { const q = G[g](Rng(s), lv); if (q.opts) return { g, seed, lv, ...q }; }
  }
  return { CATS, make, HATCH, _: { relation, opposites, NETS } };
})();
