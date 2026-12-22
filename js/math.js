// Maths for CDS Elementary Mathematics and AFCAT Numerical Ability, with the same contract as OIR: {g, seed, lv} rebuilds the question.
// lv 1 = AFCAT or easy CDS, lv 2 = typical CDS, lv 3 = multi-step CDS. Every answer is computed from the numbers drawn, never typed in.
const MATH = (() => {
  const { choose, txt } = OIR._;
  const CATS = {
    numsys: ['Number system', 'Arithmetic'], remainder: ['Remainders and unit digits', 'Arithmetic'], hcflcm: ['HCF and LCM', 'Arithmetic'],
    simplify: ['Simplification', 'Arithmetic'], surds: ['Surds and indices', 'Arithmetic'], fraction: ['Fractions and decimals', 'Arithmetic'],
    percent: ['Percentage', 'Arithmetic'], profit: ['Profit, loss and discount', 'Arithmetic'], si: ['Simple interest', 'Arithmetic'],
    ci: ['Compound interest', 'Arithmetic'], ratio: ['Ratio and proportion', 'Arithmetic'], partner: ['Partnership', 'Arithmetic'],
    average: ['Averages', 'Arithmetic'], mixture: ['Mixtures and alligation', 'Arithmetic'], work: ['Time and work', 'Arithmetic'],
    pipes: ['Pipes and cisterns', 'Arithmetic'], speed: ['Time, speed and distance', 'Arithmetic'], trains: ['Trains', 'Arithmetic'],
    boats: ['Boats and streams', 'Arithmetic'], ages: ['Problems on ages', 'Arithmetic'],
    log: ['Logarithms', 'Algebra'], lineq: ['Linear equations', 'Algebra'], quad: ['Quadratic equations', 'Algebra'], poly: ['Polynomials', 'Algebra'],
    identity: ['Algebraic identities', 'Algebra'], ineq: ['Linear inequations', 'Algebra'], sets: ['Sets and Venn diagrams', 'Algebra'],
    suff: ['Data sufficiency', 'Algebra'],
    trigval: ['Trigonometric ratios', 'Trigonometry'], trigid: ['Trigonometric identities', 'Trigonometry'], heights: ['Heights and distances', 'Trigonometry'],
    lines: ['Lines and angles', 'Geometry'], triangle: ['Triangles', 'Geometry'], polygon: ['Quadrilaterals and polygons', 'Geometry'],
    circle: ['Circles', 'Geometry'], linktri: ['Linked items: a triangle', 'Geometry'],
    area: ['Area of plane figures', 'Mensuration'], circarea: ['Circles, sectors and rings', 'Mensuration'], solid: ['Cubes, cuboids and cylinders', 'Mensuration'],
    solid2: ['Cones, spheres and recasting', 'Mensuration'], linksolid: ['Linked items: a solid', 'Mensuration'],
    stats: ['Mean, median and mode', 'Statistics'], datatab: ['Data interpretation', 'Statistics'], linkdata: ['Linked items: a data table', 'Statistics']
  };

  /* ---------- numbers and options ---------- */
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), lcm = (a, b) => a / gcd(a, b) * b;
  const clean = x => Number.isFinite(x) && Math.abs(x * 1e6 - Math.round(x * 1e6)) < 1e-3; // at most 6 decimals, so 1/3 is not clean
  const N = x => String(+(clean(x) ? (+x).toFixed(6) : (+x).toFixed(2)) || 0).replace('-', '−');
  const nice = x => { const p = 10 ** Math.floor(Math.log10(x)); return Math.round(x / p) * p; };
  const rs = v => '₹' + N(v), u = s => v => N(v) + ' ' + (v === 1 && /^[a-z]+s$/.test(s) ? s.slice(0, -1) : s), pc = v => N(v) + '%';
  // the right value, then the results of typical slips; near misses only fill the gaps. {} means "retry with the next seed".
  function num(r, a, wrong = [], f = N, neg = false) {
    if (!clean(a) || (!neg && a < 0)) return {};
    const ok = v => clean(v) && (neg || v > 0), st = Number.isInteger(a) ? Math.max(1, nice(Math.abs(a) / 10 || 1)) : nice(Math.abs(a) / 10 || 1);
    const pad = [1, 2, 3, 4].flatMap(k => [a + k * st, a - k * st]);
    return choose(r, txt(f(a)), [...r.shuffle(wrong), ...r.shuffle(pad)].filter(ok).map(v => txt(f(v)))) || {};
  }
  // exact fractions [n, d], shown as 7, ¾ style or as a mixed number for quantities such as days
  const red = (n, d) => { const g = gcd(n, d) || 1, s = d < 0 ? -1 : 1; return [s * n / g, s * d / g]; };
  const fr = (n, d = 1, mix = false) => {
    [n, d] = red(n, d); if (d === 1) return N(n);
    const s = n < 0 ? '−' : '', a = Math.abs(n), w = Math.floor(a / d), m = mix && w;
    return `${s}${m ? w : ''}<sup>${m ? a % d : a}</sup>&frasl;<sub>${d}</sub>`;
  };
  function rat(r, a, wrong = [], f = (n, d) => fr(n, d), neg = false) {
    const ok = ([n, d]) => d && Number.isInteger(n) && Number.isInteger(d) && (neg || n / d > 0), o = ([n, d]) => { [n, d] = red(n, d); return [n + '/' + d, f(n, d)]; };
    if (!ok(a) && !(a[1] && neg)) return {};
    const [n, d] = red(...a), pad = [[n + d, d], [n - d, d], [2 * n, d], [n, 2 * d], [n + 2 * d, d], [3 * n, d]];
    return choose(r, o(a), [...r.shuffle(wrong), ...r.shuffle(pad)].filter(ok).map(o)) || {};
  }
  const small = (n, d, max = 60) => { const [a, b] = red(n, d); return b <= 9 && a / b <= max; }; // answers like 4⅘ days, not 43 3/11
  const tx = (r, a, wrong) => choose(r, txt(a), wrong.map(txt)) || {};
  const list = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a.at(-1) : String(a[0]);
  const rt = (...v) => { const g = v.reduce(gcd); return v.map(x => x / g).join(' : '); };
  const sp = (b, e) => `${b}<sup>${e}</sup>`, isSq = n => n >= 0 && Number.isInteger(Math.sqrt(n));
  const fz = (ps, es) => ps.map((p, i) => es[i] > 1 ? sp(p, es[i]) : p).filter((_, i) => es[i]).join(' × ');
  const sr = n => { let k = 1, m = n; for (let i = 2; i * i <= m; i++) while (m % (i * i) === 0) { m /= i * i; k *= i; } return m === 1 ? String(k) : (k === 1 ? '' : k) + '√' + m; };
  // "2x<sup>2</sup> − 3x + 5" from [[2, 'x<sup>2</sup>'], [-3, 'x'], [5, '']]
  const expr = ts => ts.filter(t => t[0]).map(([c, v], i) => (c < 0 ? (i ? ' − ' : '−') : i ? ' + ' : '') + (Math.abs(c) === 1 && v ? '' : N(Math.abs(c))) + v).join('') || '0';
  const pw = k => k === 0 ? '' : k === 1 ? 'x' : sp('x', k), poly = cs => expr(cs.map((c, i) => [c, pw(cs.length - 1 - i)])), lin = (c, d, v = 'x') => expr([[c, v], [d, '']]);
  const pmod = (b, e, m) => { let x = 1 % m; b %= m; for (; e > 0; e = Math.floor(e / 2), b = b * b % m) if (e % 2) x = x * b % m; return x; };
  const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const qa = (x, y) => red(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
  // a + b√k with integer a, b, written the way papers do: 5(3 + √3), 10√3, 12
  const surd = (a, b, k = 3) => {
    const t = c => `${Math.abs(c) === 1 ? '' : N(Math.abs(c))}√${k}`;
    if (!b) return N(a);
    if (!a) return (b < 0 ? '−' : '') + t(b);
    const g = Number.isInteger(a) && Number.isInteger(b) ? gcd(a, b) : 1;
    if (g > 1) return `${g}(${surd(a / g, b / g, k)})`;
    return a < 0 && b > 0 ? `${t(b)} − ${N(-a)}` : `${N(a)} ${b < 0 ? '−' : '+'} ${t(b)}`;
  };
  // squares of the standard ratios, exact: sin²30° = 1/4 and so on
  const SQ = { sin: { 0: [0, 1], 30: [1, 4], 45: [1, 2], 60: [3, 4], 90: [1, 1] }, cos: { 0: [1, 1], 30: [3, 4], 45: [1, 2], 60: [1, 4], 90: [0, 1] }, tan: { 0: [0, 1], 30: [1, 3], 45: [1, 1], 60: [3, 1] }, cot: { 30: [3, 1], 45: [1, 1], 60: [1, 3], 90: [0, 1] }, sec: { 0: [1, 1], 30: [4, 3], 45: [2, 1], 60: [4, 1] }, cosec: { 30: [4, 1], 45: [2, 1], 60: [4, 3], 90: [1, 1] } };
  const CO = { sin: 'cos', cos: 'sin', tan: 'cot', cot: 'tan', sec: 'cosec', cosec: 'sec' };
  // [expression, what it simplifies to, three tempting wrong forms]; the first 12 are the easier ones
  const IDS = [
    ['(1 − sin²θ) sec²θ', '1', '0', 'sin²θ', 'tan²θ'], ['(1 + tan²θ) cos²θ', '1', 'sin²θ', 'sec²θ', '0'], ['(sec θ + tan θ)(sec θ − tan θ)', '1', '0', '2 sec θ', 'sec²θ + tan²θ'],
    ['(cosec θ − cot θ)(cosec θ + cot θ)', '1', '−1', '2 cosec θ', '0'], ['sin θ cot θ', 'cos θ', 'sin θ', 'tan θ', '1'], ['cos θ tan θ', 'sin θ', 'cos θ', 'cot θ', '1'],
    ['(1 − cos²θ) cosec²θ', '1', 'sin²θ', 'cot²θ', '0'], ['(1 + cot²θ) sin²θ', '1', 'cos²θ', 'cosec²θ', '0'], ['(sin θ + cos θ)² + (sin θ − cos θ)²', '2', '1', '0', '4 sin θ cos θ'],
    ['tan θ + cot θ', 'sec θ cosec θ', '1', 'sin θ cos θ', 'sec θ + cosec θ'], ['sec²θ + cosec²θ', 'sec²θ cosec²θ', '1', 'tan²θ + cot²θ', '2'], ['sin⁴θ − cos⁴θ', '2 sin²θ − 1', '1', '1 − 2 sin²θ', 'sin²θ − cos²θ + 1'],
    ['√[(1 − cos θ) ÷ (1 + cos θ)], θ acute,', 'cosec θ − cot θ', 'cosec θ + cot θ', 'sec θ − tan θ', 'cot θ − cosec θ'], ['√[(1 + sin θ) ÷ (1 − sin θ)], θ acute,', 'sec θ + tan θ', 'sec θ − tan θ', 'cosec θ + cot θ', 'tan θ − sec θ'],
    ['cos θ ÷ (1 − sin θ) − cos θ ÷ (1 + sin θ)', '2 tan θ', '2 sec θ', '2 cot θ', '0'], ['1 ÷ (1 + sin θ) + 1 ÷ (1 − sin θ)', '2 sec²θ', '2 cosec²θ', '2', '2 cos²θ'],
    ['1 ÷ (1 + cos θ) + 1 ÷ (1 − cos θ)', '2 cosec²θ', '2 sec²θ', '2', '2 sin²θ'], ['tan²θ − sin²θ', 'tan²θ sin²θ', 'tan²θ + sin²θ', 'cos²θ', '1'], ['cot²θ − cos²θ', 'cot²θ cos²θ', 'cot²θ + cos²θ', 'sin²θ', '1'],
    ['sin⁶θ + cos⁶θ + 3 sin²θ cos²θ', '1', '0', '3', '3 sin²θ cos²θ'], ['sec θ (1 − sin θ)(sec θ + tan θ)', '1', '0', 'sec θ', 'cos θ'], ['sin θ ÷ (1 + cos θ) + (1 + cos θ) ÷ sin θ', '2 cosec θ', '2 sec θ', '2', '2 cot θ'],
    ['tan θ ÷ (sec θ − 1) + tan θ ÷ (sec θ + 1)', '2 cosec θ', '2 sec θ', '2 tan θ', '2'], ['(sin θ + cosec θ)² + (cos θ + sec θ)²', '7 + tan²θ + cot²θ', '5 + tan²θ + cot²θ', '7', '9 + tan²θ + cot²θ'],
    ['(1 + tan θ + sec θ)(1 + cot θ − cosec θ)', '2', '1', '0', '2 sec θ']
  ];
  const WHO = 'Ravi Aman Sunil Karan Rohit Vikas Imran Neha Priya Anita Meena Kavya'.split(' ');
  // each template is [lowest level, builder, highest level]; the seed picks one of those allowed at this level
  const T = (r, lv, ts) => { const ok = ts.filter(t => t[0] <= lv && lv <= (t[2] || 3)), hard = ok.filter(t => t[0] > 1); return r.pick(lv === 3 && hard.length ? hard : ok)[1](); }; // level 3 skips the one-step templates
  const TRI = []; for (let c = 5; c <= 65; c++) for (let a = 3; a < c; a++) { const b = Math.sqrt(c * c - a * a); if (Number.isInteger(b) && a < b) TRI.push([a, b, c]); }
  // scalene triangles with whole-number area (HER: [a, b, c, area]) and with a whole-number median to side a (MED: [a, b, c, median])
  const HER = [], MED = [];
  for (let a = 4; a <= 30; a++) for (let b = 4; b <= 30; b++) for (let c = b + 1; c <= 30; c++) {
    if (a === b || a === c || a >= b + c || b >= a + c || c >= a + b) continue;
    const P = (a + b + c) * (b + c - a) * (a + c - b) * (a + b - c), A = Math.sqrt(P) / 4, m = Math.sqrt(2 * b * b + 2 * c * c - a * a) / 2;
    if (Number.isInteger(A) && a > 9) HER.push([a, b, c, A]);
    if (Number.isInteger(m) && c - b < 12) MED.push([a, b, c, m]);
  }
  // cuboids with a whole-number diagonal, cubes with a³ + b³ + c³ = d³, cones (radius a multiple of 7, so π = 22/7 comes out clean)
  const BOX = [], CUBES = [];
  for (let a = 1; a <= 12; a++) for (let b = a; b <= 20; b++) for (let c = b; c <= 20; c++) {
    const d = Math.sqrt(a * a + b * b + c * c), e = Math.round(Math.cbrt(a ** 3 + b ** 3 + c ** 3));
    if (Number.isInteger(d) && d <= 20 && [a, b, c].reduce(gcd) === 1) BOX.push([a, b, c, d]);
    if (a < b && b < c && e ** 3 === a ** 3 + b ** 3 + c ** 3) CUBES.push([a, b, c, e]);
  }
  const CONE = TRI.flatMap(([a, b, c]) => [[a, b, c], [b, a, c]]).filter(t => t[0] % 7 === 0 && t[0] <= 42);
  // swaps one wrong option for "Cannot be determined" where a student may wrongly think the data are not enough
  const cbd = (r, res, p = .5) => { if (res.opts && r() < p) { const i = r.pick([0, 1, 2, 3].filter(j => j !== res.ans)); res.opts[i] = 'Cannot be determined'; if (res.keys) res.keys[i] = 'cbd'; } return res; };
  // data tables shared by datatab and linkdata; rows run down the page so they fit a phone
  const tbl = rows => '<table>' + rows.map((row, i) => '<tr>' + row.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join('') + '</tr>').join('') + '</table>';
  const SERIES = [['Production of rice in a state', 'lakh tonnes'], ['Cars sold by a dealer', 'units'], ['Revenue of a company', '₹ crore'], ['Candidates who appeared in an examination', 'thousands'], ['Exports of tea', 'million kg']];
  function series(r) {
    const [name, unit] = r.pick(SERIES), y0 = r.int(2012, 2019), st = r.pick([5, 10, 20, 25]), vs = [st * r.int(8, 20)]; for (let i = 1; i < 5; i++) vs.push(vs[i - 1] + st * r.int(-3, 5));
    const ys = vs.map((_, i) => y0 + i);
    return { name, unit, ys, vs, t: tbl([['Year', `${name} (${unit})`], ...vs.map((v, i) => [ys[i], v])]) };
  }
  function spend(r) {
    const ks = r.sample(['Food', 'Rent', 'Education', 'Transport', 'Medical', 'Savings', 'Clothing'], 5).concat('Others'), ps = ks.map(() => 5 * r.int(1, 6));
    ps[5] = 100 - ps.slice(0, 5).reduce((a, b) => a + b);
    return ps[5] < 5 || ps[5] > 30 ? null : { ks, ps, t: tbl([['Item', 'Share of expenditure (%)'], ...ks.map((k, i) => [k, ps[i]])]) };
  }
  function trade(r) {
    const y0 = r.int(2012, 2019), A = [10 * r.int(20, 50)]; for (let i = 1; i < 5; i++) A.push(A[i - 1] + 10 * r.int(-4, 8));
    const B = A.map(a => a + 10 * r.int(-12, 12)), ys = A.map((_, i) => y0 + i);
    return { A, B, ys, t: tbl([['Year', 'Exports (₹ crore)', 'Imports (₹ crore)'], ...A.map((a, i) => [ys[i], a, B[i]])]) };
  }

  const G = {
    /* ---------- arithmetic ---------- */
    numsys: (r, lv) => T(r, lv, [
      [1, () => {
        const ps = r.sample([2, 3, 5, 7], lv > 2 ? 3 : 2).sort((a, b) => a - b), es = ps.map(() => r.int(1, lv > 1 ? 4 : 3)), n = ps.reduce((t, p, i) => t * p ** es[i], 1), a = es.reduce((t, e) => t * (e + 1), 1);
        if (n > 50000) return {};
        return { q: `How many factors (divisors) does ${n} have, counting 1 and ${n} itself?`, why: `${n} = ${fz(ps, es)}. Number of factors = ${es.map(e => `(${e} + 1)`).join(' × ')} = ${a}.`, ...num(r, a, [a - 2, es.reduce((t, e) => t * e, 1), es.reduce((t, e) => t + e, 0) + 1, a - 1, a + 2]) };
      }],
      [1, () => {
        const k = r.pick(lv > 1 ? [3, 9, 11, 11, 4, 8] : [3, 9, 11]), len = lv + 4, dig =Array.from({ length: len }, (_, i) => i ? r.int(0, 9) : r.int(1, 9));
        const at = k === 4 ? len - 1 - r.int(0, 1) : k === 8 ? len - 1 - r.int(0, 2) : r.int(1, len - 1), fits = x => { dig[at] = x; return Number(dig.join('')) % k === 0; };
        const good = [...Array(10).keys()].filter(fits), a = good[0]; if (a === undefined) return {};
        dig[at] = '*';
        const rule = { 3: 'the digit sum must be a multiple of 3', 9: 'the digit sum must be a multiple of 9', 11: 'the difference between the sums of alternate digits must be 0 or a multiple of 11', 4: 'the last two digits must form a multiple of 4', 8: 'the last three digits must form a multiple of 8' }[k];
        return { q: `The number ${dig.join('')} is divisible by ${k}. What is the smallest digit that can replace *?`, why: `For ${k}, ${rule}. Trying digits from 0 upwards, the first that works is ${a}.`, ...num(r, a, [...Array(10).keys()].filter(x => !good.includes(x))) };
      }],
      [1, () => {
        const d = r.int(2, 9), len = 5 + lv, at = r.int(0, len - 3), rest = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d);
        const dig = Array.from({ length: len }, (_, i) => i === at ? d : r.pick(i ? rest : rest.filter(Boolean))), pv = d * 10 ** (len - 1 - at), a = pv - d;
        return { q: `What is the difference between the place value and the face value of ${d} in ${dig.join('')}?`, why: `Place value = ${d} × ${10 ** (len - 1 - at)} = ${pv}; face value = ${d}. Difference = ${a}.`, ...num(r, a, [pv, pv + d, pv / 10 - d, pv * 10 - d]) };
      }],
      [1, () => {
        const k = r.int(13, 99 + lv * 100), dg = r.int(3, 3 + lv), big = r() < .5, top = 10 ** dg - 1, low = 10 ** (dg - 1);
        if (k * 3 >= low || low % k === 0) return {};
        const a = big ? top - top % k : low + k - low % k;
        return { q: `What is the ${big ? 'largest' : 'smallest'} ${dg}-digit number exactly divisible by ${k}?`, why: big ? `${top} ÷ ${k} leaves remainder ${top % k}, so take ${top} − ${top % k} = ${a}.` : `${low} ÷ ${k} leaves remainder ${low % k}, so add ${k} − ${low % k}: ${a}.`, ...num(r, a, big ? [a - k, top - (k - top % k), a + 1] : [low - low % k, a + k, low + low % k]) };
      }],
      [2, () => {
        const ps = r.sample([2, 3, 5, 7], 2).sort((a, b) => a - b), es = ps.map(() => r.int(1, 3)), n = ps[0] ** es[0] * ps[1] ** es[1];
        const parts = ps.map((p, i) => Array.from({ length: es[i] + 1 }, (_, j) => p ** j)), s = parts.reduce((t, g) => t * g.reduce((x, y) => x + y), 1);
        return { q: `What is the sum of all the factors of ${n}?`, why: `${n} = ${fz(ps, es)}. Sum of factors = ${parts.map(g => `(${g.join(' + ')})`).join(' × ')} = ${s}.`, ...num(r, s, [s - n, s - 1, s - n - 1, s + n]) };
      }],
      [2, () => {
        const [a, b] = r.sample([3, 4, 5, 6, 7, 8, 9, 11, 12, 15], 2), L = lcm(a, b), n = r.int(10, 50) * 10 * lv, neither = lv > 2 && r() < .5;
        if (L === a || L === b) return {};
        const fa = Math.floor(n / a), fb = Math.floor(n / b), fl = Math.floor(n / L), c = fa + fb - fl, ans = neither ? n - c : c;
        return { q: `How many whole numbers from 1 to ${n} are divisible by ${neither ? `neither ${a} nor ${b}` : `${a} or ${b} (or both)`}?`, why: `Multiples of ${a}: ${fa}; of ${b}: ${fb}; of both (multiples of ${L}): ${fl}. Either one: ${fa} + ${fb} − ${fl} = ${c}.${neither ? ` Neither: ${n} − ${c} = ${ans}.` : ''}`, ...num(r, ans, neither ? [n - fa - fb, c, n - c - fl, n - c + fl] : [fa + fb, c - fl, fa + fb - 2 * fl, c + fl]) };
      }],
      [2, () => {
        const n = r.int(30, 60 + lv * 80); let z = 0; const st = []; for (let p = 5; p <= n; p *= 5) { st.push(Math.floor(n / p)); z += Math.floor(n / p); }
        return { q: `How many zeros are there at the end of ${n}! (factorial ${n})?`, why: `Count the factors 5: ${st.join(' + ')} = ${z}. There are always more 2s than 5s.`, ...num(r, z, [st[0], Math.floor(n / 10), z + 1, st[0] + Math.floor(n / 10)]) };
      }],
      [3, () => {
        const e2 = r.int(1, 4), e3 = r.int(1, 3), e5 = r.int(0, 2), n = 2 ** e2 * 3 ** e3 * 5 ** e5, odd = r() < .4, tot = (e2 + 1) * (e3 + 1) * (e5 + 1), o = (e3 + 1) * (e5 + 1), a = odd ? o : tot - o;
        return { q: `How many ${odd ? 'odd' : 'even'} factors does ${n} have?`, why: `${n} = ${fz([2, 3, 5], [e2, e3, e5])}. Odd factors use no 2: ${e3 + 1} × ${e5 + 1} = ${o}. All factors: ${tot}, so even factors = ${tot - o}.`, ...num(r, a, [tot, odd ? tot - o : o, a + 1, a - 1]) };
      }]
    ]),
    remainder: (r, lv) => T(r, lv, [
      [1, () => {
        const b = r.int(12, 99) + (lv > 2 ? 100 * r.int(1, 9) : 0), ud = b % 10, e = r.int(20, 99 + lv * 300), cyc = [];
        for (let x = ud; !cyc.includes(x); x = x * ud % 10) cyc.push(x);
        if (cyc.length === 1 && lv > 1) return {};
        const a = cyc[(e - 1) % cyc.length];
        return { q: `What is the unit digit of ${sp(b, e)}?`, why: `Only the last digit ${ud} matters. Its powers end in ${cyc.join(', ')}, repeating every ${cyc.length}. ${e} is at place ${(e - 1) % cyc.length + 1} of that cycle, so the unit digit is ${a}.`, ...num(r, a, [...cyc, ud, ud * e % 10, 10 - a].filter(v => v < 10)) };
      }],
      [2, () => {
        const ud = (b, e) => pmod(b, e, 10), b1 = r.pick([2, 3, 7, 8, 13, 17, 23, 27]), b2 = r.pick([2, 3, 4, 7, 8, 9, 12, 19]), e1 = r.int(40, 160), e2 = r.int(20, 120), op = r.pick(['×', '+', '−']);
        if (b1 === b2 || (op === '−' && e1 * Math.log(b1) <= e2 * Math.log(b2) + 1)) return {};
        const x = ud(b1, e1), y = ud(b2, e2), a = op === '×' ? x * y % 10 : op === '+' ? (x + y) % 10 : (x - y + 10) % 10;
        return { q: `What is the unit digit of ${sp(b1, e1)} ${op} ${sp(b2, e2)}?`, why: `${sp(b1, e1)} ends in ${x} and ${sp(b2, e2)} ends in ${y}. ${op === '−' && x < y ? `${x + 10} − ${y}` : `${x} ${op} ${y}`} gives unit digit ${a}.`, ...num(r, a, [x * y % 10, (x + y) % 10, (x - y + 10) % 10, (y - x + 10) % 10, x, y]) };
      }],
      [1, () => {
        const d2 = r.pick([7, 11, 13, 17, 19, 23]), k = r.int(3, 12 + lv * 5), d1 = d2 * k, rem = r.int(d2 + 1, d1 - 1), a = rem % d2;
        return { q: `A number leaves remainder ${rem} when divided by ${d1}. What remainder does it leave when divided by ${d2}?`, why: `${d1} = ${d2} × ${k}, so the multiple of ${d1} leaves nothing; only ${rem} matters. ${rem} ÷ ${d2} leaves ${a}.`, ...num(r, a, [d2 - a, Math.floor(rem / d2), k, a + 1].filter(v => v < d2)) };
      }],
      [2, () => {
        const m = r.pick([6, 7, 8, 9, 11, 12, 13, 17, 19]), plus = r() < .5, b = m * r.int(1, 3) + (plus ? 1 : -1), e = r.int(51, 999), a = plus ? 1 : e % 2 ? m - 1 : 1;
        return { q: `What is the remainder when ${sp(b, e)} is divided by ${m}?`, why: `${b} = ${b - (plus ? 1 : -1)} ${plus ? '+' : '−'} 1, so it leaves ${plus ? '1' : '−1'}. ${plus ? '1 to any power is 1' : `(−1)<sup>${e}</sup> = ${e % 2 ? `−1, that is ${m - 1}` : '1'}`}, so the remainder is ${a}.`, ...num(r, a, [1, m - 1, 0, 2, m - 2]) };
      }],
      [3, () => {
        const m = r.pick([7, 11, 13, 17]), b = r.int(2, 9), e = r.int(30, 300); if (b % m === 0) return {}; let ord = 1; while (pmod(b, ord, m) !== 1) ord++;
        if (ord === 1) return {};
        const a = pmod(b, e, m);
        return { q: `What is the remainder when ${sp(b, e)} is divided by ${m}?`, why: `${sp(b, ord)} leaves remainder 1 when divided by ${m}. ${e} = ${ord} × ${Math.floor(e / ord)} + ${e % ord}, so the remainder equals that of ${sp(b, e % ord)}, which is ${a}.`, ...num(r, a, [pmod(b, e % ord + 1, m), m - a, 1, pmod(b, e, 10)].filter(v => v < m)) };
      }],
      [1, () => {
        const R = r.int(4, 30), m = r.int(2, 6), k = r.int(2, 6), dv = m * R; if (dv % k) return {};
        const qt = dv / k, a = dv * qt + R;
        return { q: `In a division sum, the divisor is ${m} times the remainder and ${k} times the quotient. If the remainder is ${R}, what is the dividend?`, why: `Divisor = ${m} × ${R} = ${dv}; quotient = ${dv} ÷ ${k} = ${qt}. Dividend = ${dv} × ${qt} + ${R} = ${a}.`, ...num(r, a, [dv * qt, dv * qt - R, dv * R + qt, a + dv]) };
      }],
      [3, () => {
        const m = r.pick([7, 9, 11, 12, 13, 15]), x = r.int(100, 9999), xs = r() < .5 ? [x, x + 1, x + 2] : [x, r.int(100, 9999), r.int(100, 9999)], rr = xs.map(v => v % m), a = rr.reduce((t, v) => t * v % m, 1);
        return { q: `What is the remainder when ${xs.join(' × ')} is divided by ${m}?`, why: `Replace each number by its remainder: ${rr.join(' × ')} = ${rr.reduce((t, v) => t * v, 1)}, which leaves ${a} when divided by ${m}.`, ...num(r, a, [rr.reduce((t, v) => t + v, 0) % m, (a + 1) % m, m - a, rr[0]].filter(v => v < m)) };
      }]
    ]),
    hcflcm: (r, lv) => T(r, lv, [
      [1, () => {
        const h = r.int(9, 40 + lv * 20), xs = Array.from({ length: lv > 1 ? 3 : 2 }, () => r.int(5, 60)), rem = xs.map(() => r.int(1, h - 1));
        if (xs.reduce(gcd) !== 1) return {};
        const as = xs.map((x, i) => h * x + rem[i]);
        return { q: `What is the greatest number that divides ${list(as)} leaving remainders ${list(rem)} respectively?`, why: `Take away the remainders: ${list(as.map((a, i) => a - rem[i]))}. Their HCF is ${h}.`, ...num(r, h, [as.reduce(gcd), gcd(as[0] - rem[1], as[1] - rem[0]), 2 * h, h + rem[0]]) };
      }],
      [1, () => {
        const ds = r.sample([4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30], lv > 1 ? 3 : 2), L = ds.reduce(lcm), k = r.int(1, Math.min(...ds) - 1), four = lv > 2, m = Math.ceil((1000 - k) / L);
        if (L > 1500) return {};
        const a = four ? L * m + k : L + k;
        return { q: `What is the least ${four ? 'four-digit ' : ''}number which, when divided by ${list(ds)}, leaves remainder ${k} in each case?`, why: `LCM of ${list(ds)} = ${L}. ${four ? `${L} × ${m} + ${k} = ${a} is the first such number with four digits.` : `Add the remainder: ${L} + ${k} = ${a}.`}`, ...num(r, a, four ? [a - L, a - k, a + L, L * Math.ceil(1000 / L)] : [L, L - k, 2 * L + k, ds.reduce((t, d) => t * d, 1) + k]) };
      }],
      [1, () => {
        const h = r.int(4, 25), m = r.int(2, 12), n = r.int(2, 12); if (m === n || gcd(m, n) !== 1) return {};
        const a = h * m, b = h * n, L = h * m * n;
        return { q: `The HCF and LCM of two numbers are ${h} and ${L}. If one of the numbers is ${a}, what is the other?`, why: `HCF × LCM = product of the two numbers. Other number = ${h} × ${L} ÷ ${a} = ${b}.`, ...num(r, b, [L / h, 2 * b, b + h, L - a]) };
      }],
      [2, () => {
        const ds = r.sample([6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 48], lv > 2 ? 4 : 3), L = ds.reduce(lcm); if (L > 720 || L < 60) return {};
        if (r() < .5) {
          const mins = r.pick([30, 45, 60, 90, 120]), c = Math.floor(mins * 60 / L) + 1;
          return { q: `${ds.length} bells start ringing together and then ring at intervals of ${list(ds)} seconds. How many times do they ring together in ${mins} minutes, counting the start?`, why: `They ring together every LCM = ${L} seconds. ${mins * 60} ÷ ${L} gives ${c - 1} times after the start; add the start: ${c}.`, ...num(r, c, [c - 1, c + 1, c - 2, 2 * c]) };
        }
        const t = s => { const x = 8 * 3600 + s; return `${Math.floor(x / 3600)}:${String(Math.floor(x / 60) % 60).padStart(2, '0')}:${String(x % 60).padStart(2, '0')} a.m.`; };
        return { q: `Traffic lights at ${ds.length} crossings change every ${list(ds)} seconds. They all change together at 8:00:00 a.m. When will they next change together?`, why: `LCM of ${list(ds)} = ${L} seconds = ${Math.floor(L / 60)} min ${L % 60} s after 8 a.m.`, ...tx(r, t(L), [t(lcm(ds[0], ds[1])), t(2 * L), t(L + 60), t(ds.reduce((a, b) => a + b)), t(L - 60)]) };
      }],
      [2, () => {
        const h = r.pick([15, 20, 24, 25, 30, 36, 40, 45, 48, 50, 60]), m = r.int(2, 12), n = r.int(2, 12); if (m >= n || gcd(m, n) !== 1) return {};
        const W = h * m, L = h * n;
        if (r() < .5) return { q: `A hall ${N(L / 100)} m long and ${N(W / 100)} m wide is to be paved with equal square tiles. What is the side of the largest such tile?`, why: `The side must divide ${L} cm and ${W} cm exactly, so it is their HCF: ${h} cm.`, ...num(r, h, [h / 2, 2 * h, h + 5, h * m, 10].filter(Number.isInteger), u('cm')) };
        return { q: `A hall ${N(L / 100)} m by ${N(W / 100)} m is paved with the largest square tiles that fit exactly. How many tiles are needed?`, why: `Tile side = HCF(${L}, ${W}) = ${h} cm. Tiles = (${L} ÷ ${h}) × (${W} ÷ ${h}) = ${n} × ${m} = ${m * n}.`, ...num(r, m * n, [m + n, 2 * (m + n), 2 * m * n, (m + 1) * (n + 1)]) };
      }],
      [2, () => {
        const k = lv > 2 ? 3 : 2, ns = r.sample([2, 3, 4, 5, 6, 8, 9, 10, 12, 15], k), ds = r.sample([3, 5, 7, 9, 11, 13, 14, 25, 27, 35], k);
        if (ns.some((n, i) => gcd(n, ds[i]) !== 1)) return {};
        const hn = ns.reduce(gcd), ln = ns.reduce(lcm), hd = ds.reduce(gcd), ld = ds.reduce(lcm), H = r() < .5;
        return { q: `What is the ${H ? 'HCF' : 'LCM'} of ${list(ns.map((n, i) => fr(n, ds[i])))}?`, why: H ? `HCF of fractions = HCF of numerators ÷ LCM of denominators = ${hn} ÷ ${ld}.` : `LCM of fractions = LCM of numerators ÷ HCF of denominators = ${ln} ÷ ${hd}.`, ...rat(r, H ? [hn, ld] : [ln, hd], [[hn, hd], [ln, ld], H ? [ln, hd] : [hn, ld], [hn * ln, ld * hd]]) };
      }],
      [3, () => {
        const h = r.int(3, 20), m = r.int(2, 8), n = r.int(m + 1, 11); if (gcd(m, n) !== 1) return {};
        const L = h * m * n, k = r.int(0, 2), a = [h * (m + n), h * (n - m), h * n][k];
        return { q: `Two numbers are in the ratio ${m} : ${n} and their LCM is ${L}. What is ${['their sum', 'their difference', 'the larger number'][k]}?`, why: `Let them be ${m}k and ${n}k. Their LCM is ${m * n}k = ${L}, so k = ${h} and the numbers are ${h * m} and ${h * n}.`, ...num(r, a, [h * (m + n), h * (n - m), h * n, h * m, L / (m + n), m + n]) };
      }],
      [3, () => {
        const h = r.int(7, 60), rem = r.int(1, h - 1), xs = r.sample(Array.from({ length: 70 }, (_, i) => i + 5), 3).sort((a, b) => a - b);
        if (gcd(xs[1] - xs[0], xs[2] - xs[1]) !== 1) return {};
        const as = xs.map(x => h * x + rem);
        return { q: `What is the greatest number that divides ${list(as)} leaving the same remainder in each case?`, why: `Such a number divides every difference: ${as[1] - as[0]}, ${as[2] - as[1]} and ${as[2] - as[0]}. Their HCF is ${h}.`, ...num(r, h, [rem, as.reduce(gcd), 2 * h, gcd(as[0], as[1]), h - rem]) };
      }]
    ]),
    simplify: (r, lv) => T(r, lv, [
      [1, () => {
        const c = r.int(2, 9), d = r.int(2, 9), k = r.int(3, 15), b = c * k, a = r.int(10, 99), e = r.int(5, 60), ans = a + k * d - e;
        return { q: `Simplify: ${a} + ${b} ÷ ${c} × ${d} − ${e}`, why: `Division and multiplication first, from left to right: ${b} ÷ ${c} × ${d} = ${k * d}. Then ${a} + ${k * d} − ${e} = ${ans}.`, ...num(r, ans, [(a + b) / c * d - e, a + b / (c * d) - e, a + k * d + e, a + b - c * d - e]) };
      }],
      [1, () => {
        const k = r.int(11, 29), p = r.int(1, 3), x = k * k / 10 ** (2 * p), a = k / 10 ** p;
        if (k % 10 === 0) return {};
        return { q: `What is √${N(x)}?`, why: `${N(x)} has ${2 * p} decimal places, so its square root has ${p}: √${k * k} = ${k}, giving ${N(a)}.`, ...num(r, a, [a * 10, a / 10, k / 10 ** (2 * p), a * 100]) };
      }],
      [1, () => {
        const a = r.int(2, 15), b = r.int(2, 12), m = r.int(2, 20), x = a * m, c = m * b;
        return { q: `Find the missing number: ? ÷ ${a} × ${b} = ${c}`, why: `? = ${c} ÷ ${b} × ${a} = ${x}.`, ...num(r, x, [c * b / a, c / (a * b), c * a * b, c * a]) };
      }],
      [2, () => {
        const a = r.int(60, 99), b = r.int(35, 60), c = r.int(16, 30), d = r.int(5, 15), e = r.int(1, d - 1), ans = a - b + c - d + e;
        return { q: `Simplify: ${a} − [${b} − {${c} − (${d} − ${e})}]`, why: `Work from the innermost bracket: ${d} − ${e} = ${d - e}; ${c} − ${d - e} = ${c - d + e}; ${b} − ${c - d + e} = ${b - c + d - e}; ${a} − ${b - c + d - e} = ${N(ans)}.`, ...num(r, ans, [a - b - c - d - e, a - b + c - d - e, a - b + c + d - e, a + b - c + d - e], N, true) };
      }],
      [2, () => {
        const f = r.int(0, 2), dec = lv > 2, a = dec ? r.int(51, 99) / 100 : r.int(101, 999), b = f === 2 ? (dec ? +(1 - a).toFixed(2) : Math.ceil(a / 100) * 100 - a) : dec ? r.int(1, 49) / 100 : r.int(11, Math.floor(a / 2)), A = N(a), B = N(b);
        if (b <= 0) return {};
        if (f === 0) return { q: `Simplify: (${A} × ${A} − ${B} × ${B}) ÷ (${A} − ${B})`, why: `a² − b² = (a − b)(a + b), so the value is a + b = ${N(a + b)}.`, ...num(r, a + b, [a - b, a * b, (a + b) / 2, a * a - b * b]) };
        if (f === 1) return { q: `Simplify: (${A} × ${A} × ${A} + ${B} × ${B} × ${B}) ÷ (${A} × ${A} − ${A} × ${B} + ${B} × ${B})`, why: `a³ + b³ = (a + b)(a² − ab + b²), so the value is a + b = ${N(a + b)}.`, ...num(r, a + b, [a - b, a * b, a * a + b * b, (a + b) * (a + b)]) };
        return { q: `Simplify: ${A} × ${A} + 2 × ${A} × ${B} + ${B} × ${B}`, why: `This is (a + b)² = (${N(a + b)})² = ${N((a + b) ** 2)}.`, ...num(r, (a + b) ** 2, [a * a + b * b, (a - b) ** 2, 2 * a * b, (a + b) * 2]) };
      }],
      [2, () => {
        const xs = [r.int(1, 3), r.int(1, 4), r.int(2, 4), r.int(2, 5)].slice(0, lv > 2 ? 4 : 3);
        const cf = v => v.slice(0, -1).reduceRight(([p, q], x) => [x * p + q, p], [v.at(-1), 1]), sh = v => v.length === 1 ? v[0] : `${v[0]} + 1/${v.length === 2 ? v[1] : `(${sh(v.slice(1))})`}`;
        const [P, Q] = cf(xs), steps = xs.map((_, i) => fr(...cf(xs.slice(i)))).reverse().slice(1);
        return { q: `Find the value of ${sh(xs)}`, why: `Work from the bottom up: ${steps.join(', then ')}.`, ...rat(r, [P, Q], [cf(xs.slice(0, -1)), [Q, P], cf([...xs.slice(0, -2), xs.at(-1), xs.at(-2)]), cf([...xs.slice(0, -1), xs.at(-1) + 1])]) };
      }],
      [3, () => {
        const x = r.int(3, 9), y = r.int(2, Math.min(x * x - 1, 12)), z = r.int(2, Math.min(y * y - 1, 15)), a = x * x - y, b = y * y - z, c = z * z;
        return { q: `Find the value of √(${a} + √(${b} + √${c}))`, why: `√${c} = ${z}; √(${b} + ${z}) = √${y * y} = ${y}; √(${a} + ${y}) = √${x * x} = ${x}.`, ...num(r, x, [y, x + 1, x - 1, z, x * x]) };
      }]
    ]),
    surds: (r, lv) => T(r, lv, [
      [1, () => {
        const b = r.pick([2, 3, 5]), x = r.int(1, 5), c = r.int(1, 3), d = r.int(-3, 3), p = c * x + d; if (p < 2 || b ** p > 100000) return {};
        return { q: `If ${sp(b, lin(c, d))} = ${b ** p}, what is x?`, why: `${b ** p} = ${sp(b, p)}, so ${lin(c, d)} = ${p} and x = ${x}.`, ...num(r, x, [(p + d) / c, p / c, p - d, x + 1], N, true) };
      }],
      [1, () => {
        const one = neg => { const a = r.pick([2, 3, 4, 5]), n = r.int(2, a === 2 ? 6 : a === 3 ? 4 : 3), m = r.int(1, 3); return { a, n, m, A: a ** n, neg }; };
        const t1 = one(false), two = lv > 1, t2 = two ? one(true) : null;
        if (t1.m === t1.n || (two && (t2.m === t2.n || t2.a === t1.a))) return {};
        const sh = t => `${t.A}<sup>${t.neg ? '−' : ''}${t.m}/${t.n}</sup>`, P = t1.a ** t1.m, Q = two ? t2.a ** t2.m : 1;
        return { q: `Find the value of ${sh(t1)}${two ? ` × ${sh(t2)}` : ''}.`, why: `${t1.A} = ${sp(t1.a, t1.n)}, so ${sh(t1)} = ${sp(t1.a, t1.m)} = ${P}.${two ? ` ${t2.A} = ${sp(t2.a, t2.n)}, so ${sh(t2)} = 1/${sp(t2.a, t2.m)} = 1/${Q}.` : ''}`, ...rat(r, [P, Q], [[P * Q, 1], [Q, P], [t1.A * t1.m, t1.n * Q], [t1.a ** (t1.m + 1), Q], [t1.a ** Math.max(1, t1.m - 1), Q]]) };
      }],
      [2, () => {
        const ks = r.shuffle([2, 3, 4, 6]), xs = ks.map(() => r.int(2, 12)), p = ks.map((k, i) => xs[i] ** (12 / k));
        if (new Set(p).size < 4) return {};
        const big = r() < .5, i = p.indexOf(big ? Math.max(...p) : Math.min(...p)), sh = j => ks[j] === 2 ? `√${xs[j]}` : `<sup>${ks[j]}</sup>√${xs[j]}`;
        return { q: `Which of these is the ${big ? 'greatest' : 'smallest'}?`, why: `Raise each to the power 12: ${ks.map((k, j) => `${sh(j)} gives ${p[j]}`).join(', ')}. The ${big ? 'greatest' : 'smallest'} is ${sh(i)}.`, ...tx(r, sh(i), ks.map((_, j) => sh(j)).filter((_, j) => j !== i)) };
      }],
      [2, () => {
        const x = r.int(2, 9 + lv * 3), y = r.int(1, x - 1), minus = r() < .4, s = minus ? '−' : '+';
        if (isSq(x) && isSq(y)) return {};
        const a = x + y, b = x * y, ans = `${sr(x)} ${s} ${sr(y)}`;
        return { q: `What is the square root of ${a} ${s} ${sr(4 * b)}?`, why: `${sr(4 * b)} = 2√${b}. Find two numbers with sum ${a} and product ${b}: ${x} and ${y}. Then ${a} ${s} 2√${b} = (${ans})², so the root is ${ans}.`, ...tx(r, ans, [`${sr(x)} ${minus ? '+' : '−'} ${sr(y)}`, `${sr(x + 1)} ${s} ${sr(Math.max(1, y - 1))}`, `${sr(a)} ${s} ${sr(b)}`, `${sr(2 * x)} ${s} ${sr(y)}`]) };
      }],
      [2, () => {
        const s = r.int(1, 3), t = r.int(s + 2, s + 9), p = s * s, n = t * t, term = k => `1/(√${k} + √${k + 1})`;
        return { q: `Find the value of ${term(p)} + ${term(p + 1)} + ${term(p + 2)} + … + ${term(n - 1)}`, why: `Each term 1/(√k + √(k + 1)) = √(k + 1) − √k, so the sum telescopes to √${n} − √${p} = ${t} − ${s} = ${t - s}.`, ...num(r, t - s, [t + s, t, n - p, t - s + 1]) };
      }],
      [3, () => {
        const b = r.pick([2, 3, 5]), k = r.int(2, 3), x = r.int(1, 6), p = r.int(1, 4), s = r.int(1, 3), t = r.int(-3, 3), q = k * s * x + k * t - p * x;
        if (p === k * s || p === s) return {};
        return { q: `If ${sp(b, lin(p, q))} = ${sp(b ** k, lin(s, t))}, find x.`, why: `Write ${b ** k} as ${sp(b, k)}: then ${lin(p, q)} = ${k}(${lin(s, t)}) = ${lin(k * s, k * t)}, so x = ${x}.`, ...num(r, x, [(t - q) / (p - s), (k * t + q) / (k * s - p), x + 1, -x], N, true) };
      }],
      [3, () => {
        const a = r.int(4, 12), b = r.int(2, a - 1), sq = r() < .5, S = [2 * (a + b), a - b], ans = sq ? [S[0] * S[0] - 2 * S[1] * S[1], S[1] * S[1]] : S;
        return { q: `If x = (√${a} + √${b}) ÷ (√${a} − √${b}) and y = (√${a} − √${b}) ÷ (√${a} + √${b}), what is ${sq ? 'x² + y²' : 'x + y'}?`, why: `xy = 1, and x + y = [(√${a} + √${b})² + (√${a} − √${b})²] ÷ (${a} − ${b}) = ${fr(...S)}.${sq ? ` So x² + y² = (x + y)² − 2xy = ${fr(...ans)}.` : ''}`, ...rat(r, ans, sq ? [[S[0] * S[0], S[1] * S[1]], [S[0] * S[0] + 2 * S[1] * S[1], S[1] * S[1]], S] : [[a + b, a - b], [2 * (a - b), a + b], [2 * (a + b), a], [4 * a, a - b]]) };
      }]
    ]),
    fraction: (r, lv) => T(r, lv, [
      [1, () => {
        if (lv === 1 || r() < .4) {
          const ab = r.int(10, 98); if (ab % 11 === 0) return {};
          return { q: `Express 0.${ab}${ab}${ab}… (the digits ${ab} repeating) as a fraction.`, why: `Let x = 0.${ab}${ab}…; then 100x = ${ab}.${ab}…. Subtracting, 99x = ${ab}, so x = ${fr(ab, 99)}.`, ...rat(r, [ab, 99], [[ab, 100], [ab, 90], [ab, 999], [ab + 1, 99]]) };
        }
        const w = lv > 2 ? r.int(1, 5) : 0, a = r.int(1, 9), b = r.int(1, 8); if (a === b) return {};
        const n = 9 * a + b + 90 * w;
        return { q: `Express ${w}.${a}${b}${b}${b}… (only the digit ${b} repeating) as a fraction.`, why: `${w}.${a}${b}${b}… = ${w} + (${10 * a + b} − ${a}) ÷ 90 = ${fr(n, 90)}.`, ...rat(r, [n, 90], [[10 * a + b + 90 * w, 90], [9 * a + b + 99 * w, 99], [10 * a + b + 100 * w, 100], [n, 99]]) };
      }],
      [1, () => {
        const fs = []; while (fs.length < 4) { const d = r.int(3, 9 + lv * 4), n = r.int(1, d - 1); if (gcd(n, d) === 1 && !fs.some(([a, b]) => a * d === n * b)) fs.push([n, d]); }
        const big = r() < .5, s = [...fs].sort((p, q) => p[0] * q[1] - q[0] * p[1]), a = big ? s[3] : s[0];
        return { q: `Which of these fractions is the ${big ? 'largest' : 'smallest'}?`, why: `Compare them as decimals (or by cross-multiplying): ${s.map(f => `${fr(...f)} ≈ ${(f[0] / f[1]).toFixed(3)}`).join(', ')}.`, ...tx(r, fr(...a), fs.filter(f => f !== a).map(f => fr(...f))) };
      }],
      [1, () => {
        const ans = r.int(2, 50) / 10 ** r.int(0, 2), dy = r.int(1, 3), y = r.int(2, 9) / 10 ** dy, x = ans * y, three = lv > 1, z = r.pick([0.2, 0.5, 2.5, 1.25, 0.04]), a = three ? ans * z : ans;
        if (!clean(x)) return {};
        return { q: `${N(x)} ÷ ${N(y)}${three ? ` × ${N(z)}` : ''} = ?`, why: `Multiply both numbers by ${10 ** dy} to clear the divisor's decimals: ${N(x * 10 ** dy)} ÷ ${N(y * 10 ** dy)} = ${N(ans)}.${three ? ` Then × ${N(z)} = ${N(a)}.` : ''}`, ...num(r, a, [a * 10, a / 10, a * 100, a / 100]) };
      }],
      [2, () => {
        const F = [[1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [3, 4], [2, 3], [3, 5], [1, 6], [3, 8]], fs = r.sample(F, lv > 2 ? 3 : 2), who = r.pick(WHO);
        const L = fs.reduce(([n, d], [p, q]) => red(n * (q - p), d * q), [1, 1]), S = fs.reduce((t, f) => t * f[1], 1) * r.int(2, 12) * 10, left = S * L[0] / L[1];
        const tot = fs.reduce(([n, d], [p, q]) => red(n * q + p * d, d * q), [0, 1]), f0 = fs[0];
        return { q: `${who} spends ${fr(...f0)} of the monthly salary on food, then ${fr(...fs[1])} of the remainder on rent${fs[2] ? `, and ${fr(...fs[2])} of what is then left on travel` : ''}. ${who} is left with ₹${left}. What is the monthly salary?`, why: `Fraction left = ${fs.map(([p, q]) => fr(q - p, q)).join(' × ')} = ${fr(...L)}. Salary = ${left} ÷ ${fr(...L)} = ₹${S}.`, ...num(r, S, [tot[0] < tot[1] ? left * tot[1] / (tot[1] - tot[0]) : 0, left * f0[1] / (f0[1] - f0[0]), S + left, S - left], rs) };
      }],
      [2, () => {
        const F = [[3, 5], [2, 3], [3, 4], [4, 5], [5, 6], [5, 8], [3, 7], [2, 7], [1, 4], [2, 5], [1, 3]], [f1, f2] = r.sample(F, 2).sort((p, q) => q[0] * p[1] - p[0] * q[1]);
        const D = red(f1[0] * f2[1] - f2[0] * f1[1], f1[1] * f2[1]), S = red(f1[0] * f2[1] + f2[0] * f1[1], f1[1] * f2[1]); if (D[0] <= 0) return {};
        const n = [f1[1], f2[1], D[1]].reduce(lcm) * r.int(1, 6), G = n * D[0] / D[1];
        return { q: `The difference between ${fr(...f1)} of a number and ${fr(...f2)} of the same number is ${G}. What is the number?`, why: `${fr(...f1)} − ${fr(...f2)} = ${fr(...D)}, so ${fr(...D)} of the number is ${G}. Number = ${G} × ${fr(D[1], D[0])} = ${n}.`, ...num(r, n, [G * S[1] / S[0], G * f1[1] / f1[0], G * f2[1] / f2[0], 2 * n, n / 2]) };
      }],
      [1, () => {
        const F = [[2, 3], [3, 4], [4, 5], [3, 5], [5, 6], [2, 5], [5, 7], [3, 8], [7, 8]], fs = r.sample(F, 3), n = fs.reduce((t, f) => t * f[1], 1) * r.int(1, 5);
        const a = fs.reduce((t, f) => t * f[0] / f[1], n), two = fs.slice(0, 2).reduce((t, f) => t * f[0] / f[1], n);
        return { q: `What is ${fs.map(f => fr(...f)).join(' of ')} of ${n}?`, why: `"Of" means multiply: ${fs.map(f => fr(...f)).join(' × ')} × ${n} = ${N(a)}.`, ...num(r, a, [two, a * 2, n - a, a + n / 10]) };
      }]
    ]),
    percent: (r, lv) => T(r, lv, [
      [1, () => {
        const A = r.int(4, 40) * 10 * (lv > 1 ? 3 : 1), p = r.pick([5, 8, 10, 12.5, 15, 16, 20, 24, 25, 30, 35, 37.5, 40, 45, 60, 62.5, 75]), B = A * p / 100;
        if (!Number.isInteger(B)) return {};
        if (r() < .5) return { q: `What percentage of ${A} is ${B}?`, why: `${B} ÷ ${A} × 100 = ${N(p)}%.`, ...num(r, p, [A / B * 100, (A - B) / A * 100, 100 - p, B / A * 10], pc) };
        return { q: `${B} is ${N(p)}% of what number?`, why: `Number = ${B} × 100 ÷ ${N(p)} = ${A}.`, ...num(r, A, [B * p / 100, B * (100 + p) / 100, B * 100 / (100 - p), A / 2]) };
      }],
      [1, () => {
        const a = r.pick([10, 20, 25, 30, 40, 50]), b = r.pick([10, 20, 25, 30, 40, 50]), net = a - b - a * b / 100, ch = v => v > 0 ? `${N(v)}% increase` : v < 0 ? `${N(-v)}% decrease` : 'No change';
        return { q: `The price of an article is first raised by ${a}% and then reduced by ${b}%. What is the net change in its price?`, why: `Net change = ${a} − ${b} − (${a} × ${b})/100 = ${N(net)}%, a ${net >= 0 ? 'rise' : 'fall'}.`, ...tx(r, ch(net), [a - b, a - b + a * b / 100, -a * b / 100, a * b / 100, b - a].map(ch)) };
      }],
      [2, () => {
        const p = r.pick([10, 20, 25, 30, 40, 50, 60]), up = lv < 3 || r() < .5, f = (n, d) => fr(n, d, true) + '%';
        const ans = [100 * p, up ? 100 + p : 100 - p];
        return { q: up ? `The price of sugar rises by ${p}%. By what percent must a family cut its consumption so that its spending on sugar stays the same?` : `The price of rice falls by ${p}%. By what percent can a family increase its consumption without spending more?`, why: `Change in consumption = ${p} ÷ (100 ${up ? '+' : '−'} ${p}) × 100 = ${f(...ans)}.`, ...rat(r, ans, [[p, 1], [100 * p, up ? 100 - p : 100 + p], [p * (100 - p), 100], [p, 2]], f) };
      }],
      [2, () => {
        const inv = lv > 1 ? r.pick([5, 10, 12, 15, 20]) : 0, p = r.pick([52, 55, 56, 58, 60, 62, 64, 65, 70]), V = r.int(2, 40) * 1000, valid = V * (100 - inv) / 100, w = valid * p / 100, k = r.int(0, 2);
        if (!Number.isInteger(w)) return {};
        const ans = [w, valid - w, 2 * w - valid][k], onV = [V * p / 100, V * (100 - p) / 100, V * (2 * p - 100) / 100][k];
        return { q: `In an election between two candidates, ${inv ? `${inv}% of the ${V} votes cast were invalid, and ` : `${V} votes were cast and `}the winner got ${p}% of the valid votes. ${['How many votes did the winner get?', 'How many votes did the loser get?', 'By how many votes did the winner win?'][k]}`, why: `Valid votes = ${valid}. Winner ${w}, loser ${valid - w}, margin ${2 * w - valid}.`, ...num(r, ans, [onV, [valid - w, w, w][k], [w - (valid - w) / 2, 2 * w - valid, valid - w][k], valid * (p - 50) / 100]) };
      }],
      [2, () => {
        const P = r.int(2, 20) * 2000, a = r.pick([5, 10, 20]), b = r.pick([5, 10, 20, 25]), dec = r() < .5, A = P * (100 + a) * (100 + (dec ? -b : b)) / 10000, back = lv > 2 && r() < .5;
        if (back) return { q: `The population of a town is now ${A}. It rose by ${a}% two years ago and ${dec ? 'fell' : 'rose'} by ${b}% last year. What was it two years ago?`, why: `${A} ÷ (${N(1 + a / 100)} × ${N(1 + (dec ? -b : b) / 100)}) = ${P}.`, ...num(r, P, [A * (100 - a + (dec ? b : -b)) / 100, A * (100 - a) / 100, A / (1 + (a + (dec ? -b : b)) / 100)]) };
        return { q: `The population of a town is ${P}. It rises by ${a}% in the first year and ${dec ? 'falls' : 'rises'} by ${b}% in the second year. What is the population after two years?`, why: `${P} × ${N(1 + a / 100)} × ${N(1 + (dec ? -b : b) / 100)} = ${A}.`, ...num(r, A, [P * (100 + a + (dec ? -b : b)) / 100, P * (100 + a) / 100, P * (100 + a) * (100 + (dec ? b : -b)) / 10000]) };
      }],
      [2, () => {
        const p = r.pick([30, 33, 35, 36, 40, 45]), M = r.int(3, 16) * 50, pass = M * p / 100, f = r.int(5, 40), m = pass - f;
        if (!Number.isInteger(pass)) return {};
        return { q: `A candidate needs ${p}% of the maximum marks to pass. She scores ${m} marks and fails by ${f} marks. What are the maximum marks?`, why: `Pass mark = ${m} + ${f} = ${pass}, which is ${p}% of the maximum. Maximum = ${pass} × 100 ÷ ${p} = ${M}.`, ...num(r, M, [(m - f) * 100 / p, m * 100 / p, pass * (100 - p) / 100, M + 100]) };
      }],
      [3, () => {
        const M = r.int(4, 16) * 50, a = r.pick([25, 30, 32, 35]), b = r.pick([40, 42, 45, 48, 50]), P = r.int(M * a / 100 + 5, M * b / 100 - 5), x = P - M * a / 100, y = M * b / 100 - P, askP = r() < .5;
        if (!Number.isInteger(x) || !Number.isInteger(y) || x < 1 || y < 1) return {};
        return { q: `One candidate scores ${a}% marks and fails by ${x} marks. Another scores ${b}% marks and gets ${y} marks more than the pass mark. What ${askP ? 'is the pass mark' : 'are the maximum marks'}?`, why: `${b - a}% of the maximum = ${x} + ${y} = ${x + y}, so the maximum is ${M} and the pass mark is ${a}% of ${M} + ${x} = ${P}.`, ...num(r, askP ? P : M, askP ? [P - x, P + y, M * (a + b) / 200 + 10, M / 2] : [(y - x) * 100 / (b - a), (x + y) * 100 / (a + b), M + 50, M * 2]) };
      }],
      [3, () => {
        const x = r.pick([10, 20, 25, 30, 40, 50, 60, 75]), more = r() < .5, f = (n, d) => fr(n, d, true) + '%', ans = [100 * x, more ? 100 + x : 100 - x];
        return { q: more ? `A's salary is ${x}% more than B's. By what percent is B's salary less than A's?` : `A's salary is ${x}% less than B's. By what percent is B's salary more than A's?`, why: `Take B = 100, so A = ${100 + (more ? x : -x)}. The difference ${x} as a percent of ${100 + (more ? x : -x)} is ${f(...ans)}.`, ...rat(r, ans, [[x, 1], [100 * x, more ? 100 - x : 100 + x], [x, 2], [100 * x, 100]], f) };
      }]
    ]),
    profit: (r, lv) => {
      const gl = v => `${N(Math.abs(v))}% ${v > 0 ? 'gain' : 'loss'}`, glf = (n, d) => `${fr(Math.abs(n), d, true)}% ${n > 0 ? 'gain' : 'loss'}`;
      return T(r, lv, [
        [1, () => {
          const C = r.int(4, 60) * 25, g = r.pick([-25, -20, -15, -12.5, -10, -5, 5, 8, 10, 12.5, 15, 20, 25, 30, 40]), S = C * (100 + g) / 100;
          if (!Number.isInteger(S)) return {};
          return { q: `An article bought for ₹${C} is sold for ₹${S}. What is the gain or loss percent?`, why: `${g > 0 ? 'Gain' : 'Loss'} = ₹${Math.abs(S - C)}, which is ${Math.abs(S - C)} ÷ ${C} × 100 = ${N(Math.abs(g))}% of the cost price.`, ...tx(r, gl(g), [-g, (S - C) / S * 100, -(S - C) / S * 100, 2 * g].filter(clean).map(gl)) };
        }],
        [1, () => {
          const C = r.int(4, 60) * 25, g = r.pick([10, 12.5, 20, 25, -10, -20, 15, -5]), S = C * (100 + g) / 100;
          if (!Number.isInteger(S)) return {};
          return { q: `By selling a watch for ₹${S}, a shopkeeper ${g > 0 ? 'gains' : 'loses'} ${N(Math.abs(g))}%. What is the cost price?`, why: `Selling price = ${N(100 + g)}% of cost, so cost = ${S} × 100 ÷ ${N(100 + g)} = ₹${C}.`, ...num(r, C, [S * (100 - g) / 100, S * (100 + g) / 100, S - Math.abs(g), C + Math.abs(g) * 4], rs) };
        }],
        [1, () => {
          const M = r.int(4, 40) * 100, a = r.pick([10, 15, 20, 25, 30]), b = r.pick([5, 10, 12, 15, 20]), S = M * (100 - a) * (100 - b) / 10000, eq = a + b - a * b / 100;
          if (lv > 1 && r() < .5) return { q: `Two successive discounts of ${a}% and ${b}% are equal to a single discount of what percent?`, why: `${a} + ${b} − (${a} × ${b})/100 = ${N(eq)}%.`, ...num(r, eq, [a + b, a + b + a * b / 100, a * b / 100 + Math.max(a, b), (a + b) / 2], pc) };
          return { q: `The marked price of a jacket is ₹${M}. Two successive discounts of ${a}% and ${b}% are given. What is the selling price?`, why: `${M} × ${N(1 - a / 100)} × ${N(1 - b / 100)} = ₹${N(S)}.`, ...num(r, S, [M * (100 - a - b) / 100, M * (100 - a) / 100, M * (100 - a) * (100 + b) / 10000, M * (100 - a - b - a * b / 100) / 100 + 10], rs) };
        }],
        [2, () => {
          const m = r.pick([20, 25, 30, 40, 50, 60]), d = r.pick([10, 12.5, 15, 20, 25, 30, 40]), g = (100 + m) * (100 - d) / 100 - 100;
          if (!clean(g)) return {};
          return { q: `A shopkeeper marks goods ${m}% above the cost price and allows a discount of ${N(d)}%. What is the gain or loss percent?`, why: `On a cost of 100: marked price ${100 + m}, selling price ${100 + m} × ${N((100 - d) / 100)} = ${N(100 + g)}. So ${gl(g)}.`, ...tx(r, g ? gl(g) : 'No gain, no loss', [m - d, -g, m * d / 100, m - d + m * d / 100].filter(v => v && clean(v)).map(gl)) };
        }],
        [2, () => {
          const y = r.int(10, 30), x = y + r.int(2, 10), loss = lv > 2 && r() < .4;
          if (loss) return { q: `The cost price of ${y} articles equals the selling price of ${x} articles. What is the gain or loss percent?`, why: `Let each article cost ₹1. ${x} articles sell for ₹${y}, so the loss is ${x - y} on ${x}: ${glf(-100 * (x - y), x)}.`, ...tx(r, glf(-100 * (x - y), x), [glf(100 * (x - y), x), glf(-100 * (x - y), y), glf(100 * (x - y), y)]) };
          return { q: `The cost price of ${x} articles equals the selling price of ${y} articles. What is the gain or loss percent?`, why: `Let each article cost ₹1. ${y} articles sell for ₹${x}, so the gain is ${x - y} on ${y}: ${glf(100 * (x - y), y)}.`, ...tx(r, glf(100 * (x - y), y), [glf(100 * (x - y), x), glf(-100 * (x - y), y), glf(-100 * (x - y), x)]) };
        }],
        [2, () => {
          const w = r.pick([800, 840, 850, 875, 900, 920, 950, 960]), f = (n, d) => fr(n, d, true) + '%';
          return { q: `A dishonest dealer claims to sell at cost price but uses a ${w} g weight instead of 1 kg. What is his gain percent?`, why: `He gains ${1000 - w} g on every ${w} g he gives: ${1000 - w} ÷ ${w} × 100 = ${f(100 * (1000 - w), w)}.`, ...rat(r, [100 * (1000 - w), w], [[1000 - w, 10], [100 * (1000 - w), 1000 + w], [100 * (1000 - w), 1000 - w + w / 2]], f) };
        }],
        [3, () => {
          const p = r.pick([10, 20, 25, 50]), base = lcm((100 + p) / gcd(100, 100 + p), (100 - p) / gcd(100, 100 - p)), SP = base * r.int(1, 30 / Math.max(1, Math.floor(base / 50)) + 1);
          const C1 = SP * 100 / (100 + p), C2 = SP * 100 / (100 - p), net = 2 * SP - C1 - C2;
          if (SP < 100 || SP > 50000) return {};
          return { q: `Two scooters are sold for ₹${SP} each, one at a gain of ${p}% and the other at a loss of ${p}%. What is the overall result?`, why: `Cost prices: ${SP} × 100/${100 + p} = ₹${C1} and ${SP} × 100/${100 - p} = ₹${C2}. Total cost ₹${C1 + C2}, total received ₹${2 * SP}: a loss of ₹${-net}.`, ...tx(r, `Loss of ₹${-net}`, ['No gain, no loss', `Gain of ₹${-net}`, `Loss of ₹${2 * SP * p * p / 10000}`, `Loss of ₹${N(SP * p * p / 10000)}`]) };
        }],
        [3, () => {
          const C = r.int(8, 80) * 25, a = r.pick([5, 10, 12, 15, 20]), b = r.pick([5, 10, 15, 20, 25]), S1 = C * (100 - a) / 100, S2 = C * (100 + b) / 100;
          if (!Number.isInteger(S1) || !Number.isInteger(S2)) return {};
          return { q: `A trader loses ${a}% by selling an article for ₹${S1}. At what price should he sell it to gain ${b}%?`, why: `Cost = ${S1} × 100 ÷ ${100 - a} = ₹${C}. For a ${b}% gain: ${C} × ${100 + b}/100 = ₹${S2}.`, ...num(r, S2, [S1 * (100 + a + b) / 100, S1 * (100 + b) / 100, C * (100 + b - a) / 100, S2 + C * a / 100], rs) };
        }],
        [3, () => {
          const d = r.pick([10, 20, 25]), g = r.pick([8, 10, 12, 20, 35]), f = (n, dd) => fr(n, dd, true) + '%';
          return { q: `A shopkeeper allows a discount of ${d}% on the marked price and still gains ${g}%. By what percent above the cost price is the marked price?`, why: `On a cost of 100, selling price = ${100 + g}, which is ${100 - d}% of the marked price. Marked price = ${100 + g} × 100 ÷ ${100 - d}, i.e. ${f(100 * (g + d), 100 - d)} above cost.`, ...rat(r, [100 * (g + d), 100 - d], [[g + d, 1], [100 * (g + d), 100 + d], [100 * (g + d), 100 - g], [100 * g, 100 - d]], f) };
        }]
      ]);
    },
    si: (r, lv) => T(r, lv, [
      [1, () => {
        const P = r.int(4, 80) * 250, R = r.pick([4, 5, 6, 7.5, 8, 9, 10, 12, 12.5]), t = r.int(2, 6), I = P * R * t / 100, amt = r() < .5;
        if (!Number.isInteger(I)) return {};
        return { q: `What is the ${amt ? 'amount' : 'simple interest'} on ₹${P} at ${N(R)}% per annum for ${t} years?`, why: `SI = ${P} × ${N(R)} × ${t} ÷ 100 = ₹${I}.${amt ? ` Amount = ${P} + ${I} = ₹${P + I}.` : ''}`, ...num(r, amt ? P + I : I, amt ? [I, P + P * R / 100, P * (1 + R / 100) ** t] : [P * R / 100, P + I, I * 2, P * ((1 + R / 100) ** t - 1)].map(v => Math.round(v)), rs) };
      }],
      [1, () => {
        const P = r.int(4, 60) * 500, R = r.pick([4, 5, 6, 8, 10, 12]), t1 = r.int(2, 4), t2 = t1 + r.int(1, 4), y = P * R / 100, A1 = P + y * t1, A2 = P + y * t2, askR = lv > 1 && r() < .5;
        return { q: `A sum of money at simple interest amounts to ₹${A1} in ${t1} years and to ₹${A2} in ${t2} years. What is ${askR ? 'the rate of interest per annum' : 'the sum'}?`, why: `Interest for ${t2 - t1} year${t2 - t1 > 1 ? 's' : ''} = ${A2 - A1}, so one year's interest = ${y}. Sum = ${A1} − ${t1} × ${y} = ₹${P}${askR ? `; rate = ${y} × 100 ÷ ${P} = ${R}%` : ''}.`, ...(askR ? num(r, R, [y * 100 / A1, (A2 - A1) * 100 / P, R * 2, R + 1].map(v => Math.round(v * 2) / 2), pc) : num(r, P, [A1 - y, A1 - (A2 - A1), A2 - t1 * y, P - y], rs)) };
      }],
      [2, () => {
        const n = r.pick([4, 5, 8, 10, 16, 20, 25]), k = r.int(3, 6), rate = r() < .4;
        if (rate) return { q: `At what rate percent per annum simple interest will a sum double itself in ${n} years?`, why: `Interest = the sum itself in ${n} years, so rate = 100 ÷ ${n} = ${N(100 / n)}%.`, ...num(r, 100 / n, [200 / n, 100 / (n + 1), n, 50 / n], pc) };
        return { q: `A sum doubles itself in ${n} years at simple interest. In how many years will it become ${k} times itself?`, why: `Doubling means interest = 1 × the sum in ${n} years. To become ${k} times, the interest must be ${k - 1} times the sum: ${n} × ${k - 1} = ${n * (k - 1)} years.`, ...num(r, n * (k - 1), [n * k, n * k / 2, n * (k - 1) + 1, n * 2 ** (k - 2)], u('years')) };
      }],
      [2, () => {
        const R = r.int(2, 12), f = red(R * R, 100);
        return { q: `The simple interest on a sum is ${fr(...f)} of the sum, and the rate percent equals the number of years. What is the rate of interest?`, why: `SI/P = R × T/100 = R²/100 = ${fr(...f)}, so R² = ${R * R} and R = ${R}%.`, ...num(r, R, [R * R, R / 2, R * 2, R + 2], pc) };
      }],
      [3, () => {
        const P = r.int(10, 60) * 1000, [r1, r2] = r.sample([4, 5, 6, 8, 10, 12], 2), x = r.int(1, P / 1000 - 1) * 1000, I = (x * r1 + (P - x) * r2) / 100;
        return { q: `₹${P} is lent in two parts, one at ${r1}% and the other at ${r2}% simple interest per annum. The total yearly interest is ₹${N(I)}. How much is lent at ${r1}%?`, why: `If all were at ${r2}%, the interest would be ₹${N(P * r2 / 100)}. The gap of ₹${N(Math.abs(I - P * r2 / 100))} comes from the ${Math.abs(r1 - r2)}% difference on the first part, so it is ${N(Math.abs(I - P * r2 / 100))} × 100 ÷ ${Math.abs(r1 - r2)} = ₹${x}.`, ...num(r, x, [P - x, P * r2 / (r1 + r2), I * 100 / r1, P / 2], rs) };
      }],
      [3, () => {
        const n = r.int(2, 4), R = r.pick([4, 5, 8, 10, 12.5]), x = r.int(4, 40) * 200, A = x * n + x * R * n * (n - 1) / 200;
        if (!Number.isInteger(A)) return {};
        return { q: `What equal annual instalment will pay off a debt of ₹${A} due in ${n} years at ${N(R)}% simple interest?`, why: `Instalment x paid at the end of each year earns interest for ${list(Array.from({ length: n }, (_, i) => n - 1 - i))} years. So ${n}x + x × ${N(R)} × ${n * (n - 1) / 2}/100 = ${A}, giving x = ₹${x}.`, ...num(r, x, [A / n, A / (n + R * n / 100), x + x * R / 100, A / n - x * R / 100], rs) };
      }]
    ]),
    ci: (r, lv) => T(r, lv, [
      [1, () => {
        const P = r.int(4, 40) * 500, R = r.pick([5, 10, 20, 4, 8, 15]), t = lv > 1 ? r.int(2, 3) : 2, A = P * (1 + R / 100) ** t, I = A - P, amt = r() < .4;
        if (!clean(A)) return {};
        return { q: `What is the ${amt ? 'amount' : 'compound interest'} on ₹${P} at ${R}% per annum for ${t} years, compounded annually?`, why: `Amount = ${P} × (${N(1 + R / 100)})<sup>${t}</sup> = ₹${N(A)}.${amt ? '' : ` CI = ${N(A)} − ${P} = ₹${N(I)}.`}`, ...num(r, amt ? A : I, amt ? [P + P * R * t / 100, I, P * (1 + R / 100) ** (t + 1)] : [P * R * t / 100, A, P * (1 + R / 100) ** (t - 1) * R / 100 * t, I + P * R / 100], rs) };
      }],
      [2, () => {
        const R = r.pick([4, 5, 8, 10, 12, 15, 20]), t = lv > 2 ? r.pick([2, 3]) : 2, P = r.int(2, 40) * (R % 5 ? 2500 : 500), D = t === 2 ? P * (R / 100) ** 2 : P * (R / 100) ** 2 * (3 + R / 100);
        if (!clean(D)) return {};
        return { q: `The difference between the compound interest and the simple interest on a sum for ${t} years at ${R}% per annum is ₹${N(D)}. What is the sum?`, why: t === 2 ? `For 2 years, CI − SI = P(R/100)². So P = ${N(D)} × (100/${R})² = ₹${P}.` : `For 3 years, CI − SI = P(R/100)²(3 + R/100). So P = ₹${P}.`, ...num(r, P, [D * 100 / R, D * (100 / R) ** 2 / (t === 2 ? 2 : 1), t === 3 ? D * (100 / R) ** 2 : D * (100 / R) ** 2 * 3, P * 2], rs) };
      }],
      [2, () => {
        const R = r.pick([8, 10, 12, 16, 20]), P = r.int(2, 40) * 400, hy = lv > 2 ? 3 : 2, A = P * (1 + R / 200) ** hy, I = A - P;
        if (!clean(I)) return {};
        return { q: `What is the compound interest on ₹${P} for ${hy === 2 ? '1 year' : '1½ years'} at ${R}% per annum, compounded half-yearly?`, why: `Half-yearly: rate ${R / 2}% for ${hy} periods. Amount = ${P} × (${N(1 + R / 200)})<sup>${hy}</sup> = ₹${N(A)}, so CI = ₹${N(I)}.`, ...num(r, I, [P * R * hy / 200, P * ((1 + R / 100) ** (hy / 2) - 1), I + P * R / 200, P * ((1 + R / 100) ** Math.ceil(hy / 2) - 1)].filter(clean), rs) };
      }],
      [3, () => {
        const k = r.pick([2, 3]), a = r.int(1, 2), b = a + r.int(1, 3), n = r.int(2, 8);
        return { q: `At compound interest, a sum becomes ${k ** a} times itself in ${n} years. In how many years will it become ${k ** b} times itself at the same rate?`, why: `(1 + R/100)<sup>${n}</sup> = ${sp(k, a)}. Then ${sp(k, b)} = (${sp(k, a)})<sup>${b}/${a}</sup>, which takes ${n} × ${b}/${a} = ${N(n * b / a)} years.`, ...num(r, n * b / a, [n * (k ** b - 1) / (k ** a - 1), n * k ** b / k ** a, n * b, n + b], u('years')) };
      }],
      [3, () => {
        const R = r.pick([5, 10, 20, 25]), P = r.int(2, 30) * (R === 5 ? 8000 : 1000), A2 = P * (1 + R / 100) ** 2, A3 = A2 * (1 + R / 100), askP = r() < .5;
        if (!clean(A2) || !clean(A3)) return {};
        return { q: `A sum at compound interest amounts to ₹${N(A2)} in 2 years and ₹${N(A3)} in 3 years. What is ${askP ? 'the sum' : 'the rate of interest'}?`, why: `The third year's interest ${N(A3 - A2)} is earned on ${N(A2)}, so the rate is ${R}%.${askP ? ` Sum = ${N(A2)} ÷ (${N(1 + R / 100)})² = ₹${P}.` : ''}`, ...(askP ? num(r, P, [A2 - 2 * (A3 - A2), A2 - (A3 - A2), A2 / (1 + R / 100), P - P * R / 100], rs) : num(r, R, [(A3 - A2) / A3 * 100, R / 2, R * 2, (A3 - A2) * 100 / A2 / 2].filter(clean), pc)) };
      }],
      [2, () => {
        const V = r.int(4, 50) * 1000, R = r.pick([5, 10, 20, 25]), t = r.int(2, 3), A = V * (1 - R / 100) ** t;
        if (!clean(A)) return {};
        return { q: `A machine worth ₹${V} loses ${R}% of its value every year. What will it be worth after ${t} years?`, why: `${V} × (${N(1 - R / 100)})<sup>${t}</sup> = ₹${N(A)}.`, ...num(r, A, [V * (1 - R * t / 100), V * (1 - R / 100) ** (t - 1), V - V * (1 - R / 100) ** t, A + V * R / 100], rs) };
      }]
    ]),
    ratio: (r, lv) => T(r, lv, [
      [1, () => {
        const parts = Array.from({ length: lv > 1 ? 3 : 2 }, () => r.int(1, 9)); if (parts.reduce(gcd) !== 1 || new Set(parts).size < parts.length) return {};
        const s = parts.reduce((a, b) => a + b), k = r.int(10, 200) * (lv > 2 ? 5 : 1), i = r.int(0, parts.length - 1), nm = ['A', 'B', 'C'].slice(0, parts.length);
        return { q: `₹${s * k} is divided among ${list(nm)} in the ratio ${parts.join(' : ')}. What is ${nm[i]}'s share?`, why: `Total parts = ${s}; one part = ${s * k} ÷ ${s} = ${k}. ${nm[i]} gets ${parts[i]} × ${k} = ₹${parts[i] * k}.`, ...num(r, parts[i] * k, [...parts.map(p => p * k), s * k / parts.length, s * k * parts[i] / (s + 1)].filter(Number.isInteger), rs) };
      }],
      [1, () => {
        const a1 = r.int(1, 9), b1 = r.int(1, 9), b2 = r.int(1, 9), c2 = r.int(1, 9);
        if (gcd(a1, b1) !== 1 || gcd(b2, c2) !== 1 || a1 === b1 || b2 === c2 || b1 === b2) return {};
        if (lv > 1 && r() < .4) return { q: `If A : B = ${a1} : ${b1} and B : C = ${b2} : ${c2}, what is A : C?`, why: `Make B the same in both: A : B = ${a1 * b2} : ${b1 * b2} and B : C = ${b1 * b2} : ${b1 * c2}. So A : C = ${rt(a1 * b2, b1 * c2)}.`, ...tx(r, rt(a1 * b2, b1 * c2), [rt(a1, c2), rt(a1 * c2, b1 * b2), rt(b1 * c2, a1 * b2), rt(a1 * b1, b2 * c2)]) };
        return { q: `If A : B = ${a1} : ${b1} and B : C = ${b2} : ${c2}, what is A : B : C?`, why: `Make B the same in both by multiplying: A : B = ${a1 * b2} : ${b1 * b2}, B : C = ${b1 * b2} : ${b1 * c2}. So A : B : C = ${rt(a1 * b2, b1 * b2, b1 * c2)}.`, ...tx(r, rt(a1 * b2, b1 * b2, b1 * c2), [rt(a1, b1, c2), rt(a1 * b2, b1 * c2, b1 * b2), rt(a1 * b1, b1 * b2, b2 * c2), rt(a1 * c2, b1 * b2, b1 * c2)]) };
      }],
      [2, () => {
        const k = r.int(0, 2), t = r.int(1, 4), m = r.int(2, 6), n = r.int(m + 1, 9), a = m * m * t, b = k === 0 ? n * n * t : m * n * t, c = r.int(2, 12) * m;
        const v = { 0: Math.sqrt(a * b), 1: b * b / a, 2: b * c / a }, nm = ['the mean proportional between', 'the third proportional to', 'the fourth proportional to'][k];
        return { q: `What is ${nm} ${k === 2 ? list([a, b, c]) : `${a} and ${b}`}?`, why: [`Mean proportional = √(${a} × ${b}) = ${v[0]}.`, `Third proportional x satisfies ${a} : ${b} = ${b} : x, so x = ${b}² ÷ ${a} = ${v[1]}.`, `Fourth proportional x satisfies ${a} : ${b} = ${c} : x, so x = ${b} × ${c} ÷ ${a} = ${v[2]}.`][k], ...num(r, v[k], [Math.sqrt(a * b), b * b / a, a * a / b, a * c / b, (a + b) / 2].filter(x => clean(x) && x !== v[k])) };
      }],
      [2, () => {
        const p = r.int(1, 7), q = r.int(1, 9), f = r.int(2, 4), x = r.int(1, 9), add = r() < .5; if (p === q || (add && x >= Math.min(p, q))) return {};
        const nums = [p, q, p * f, q * f].map(v => add ? v - x : v + x);
        return { q: `What number must be ${add ? 'added to' : 'subtracted from'} each of ${list(nums)} so that the results are in proportion?`, why: `${add ? 'Adding' : 'Subtracting'} ${x} gives ${list([p, q, p * f, q * f])}, and ${p} : ${q} = ${p * f} : ${q * f}. (Solve (a ${add ? '+' : '−'} x)(d ${add ? '+' : '−'} x) = (b ${add ? '+' : '−'} x)(c ${add ? '+' : '−'} x) for x.)`, ...num(r, x, [x + 1, x + 2, 2 * x, x - 1]) };
      }],
      [2, () => {
        const a = r.int(1, 6), b = r.int(1, 6), c = r.int(1, 8), k = r.int(2, 30) * 4, V = k * (4 * a + 2 * b + c) / 4;
        return { q: `A bag has ₹1, 50-paise and 25-paise coins in the ratio ${a} : ${b} : ${c}. The total value is ₹${V}. How many 50-paise coins are there?`, why: `Values are in the ratio ${a} : ${N(b / 2)} : ${N(c / 4)}, so one set of ${a + b + c} coins is worth ₹${N((4 * a + 2 * b + c) / 4)}. Number of sets = ${k}, so 50-paise coins = ${b} × ${k} = ${b * k}.`, ...num(r, b * k, [a * k, c * k, V * b / (a + b + c), b * k / 2, 2 * b * k].filter(Number.isInteger)) };
      }],
      [3, () => {
        const a = r.int(2, 7), b = r.int(a + 1, 11), k = r.int(3, 15), x = r.int(2, 20), big = r() < .5; if (gcd(a, b) !== 1) return {};
        const g = gcd(a * k + x, b * k + x), c = (a * k + x) / g, d = (b * k + x) / g; if (d > 30) return {};
        return { q: `Two numbers are in the ratio ${a} : ${b}. If ${x} is added to each, the ratio becomes ${c} : ${d}. What is the ${big ? 'larger' : 'smaller'} number?`, why: `Let them be ${a}k and ${b}k. (${a}k + ${x}) : (${b}k + ${x}) = ${c} : ${d} gives ${d}(${a}k + ${x}) = ${c}(${b}k + ${x}), so k = ${k}. The numbers are ${a * k} and ${b * k}.`, ...num(r, big ? b * k : a * k, [big ? a * k : b * k, (a + b) * k, (big ? b : a) * k + x, (big ? d : c) * x]) };
      }],
      [3, () => {
        const [a, b, c, d] = [r.int(2, 9), r.int(2, 9), r.int(2, 9), r.int(2, 9)], t = r.int(2, 20) * 100; if (a === b || c === d || (a - b) * (c - d) <= 0 || gcd(a, b) !== 1 || gcd(c, d) !== 1) return {};
        const i = Math.abs(c - d) * t, e = Math.abs(a - b) * t, S = a * i - c * e; if (S <= 0) return {};
        return { q: `The incomes of A and B are in the ratio ${a} : ${b} and their expenses are in the ratio ${c} : ${d}. If each of them saves ₹${S}, what is A's income?`, why: `Let incomes be ${a}x, ${b}x and expenses ${c}y, ${d}y. Then ${a}x − ${c}y = ${b}x − ${d}y = ${S}, giving x = ${i}, y = ${e}. A's income = ₹${a * i}.`, ...num(r, a * i, [b * i, c * e, a * i + S, a * e], rs) };
      }]
    ]),
    partner: (r, lv) => {
      const nm = r.sample(WHO, 3);
      return T(r, lv, [
        [1, () => {
          const n = lv > 1 ? 3 : 2, caps = Array.from({ length: n }, () => r.int(2, 30) * 1000), g = caps.reduce(gcd), rr = caps.map(c => c / g), s = rr.reduce((a, b) => a + b), P = s * r.int(5, 60) * 10, i = r.int(0, n - 1);
          return { q: `${list(nm.slice(0, n))} start a business with ₹${list(caps)} respectively. Out of a year's profit of ₹${P}, what is ${nm[i]}'s share?`, why: `Profit is shared in the ratio of capital, ${rr.join(' : ')}. ${nm[i]} gets ${rr[i]}/${s} of ${P} = ₹${P * rr[i] / s}.`, ...num(r, P * rr[i] / s, [...rr.map(x => P * x / s), P / n], rs) };
        }],
        [1, () => {
          const X = r.int(2, 20) * 1000, Y = r.int(2, 20) * 1000, t1 = r.int(3, 12), t2 = r.int(3, 12), a = X * t1, b = Y * t2, g = gcd(a, b), s = (a + b) / g, P = s * r.int(10, 80) * 50, i = r.int(0, 1);
          if (t1 === t2 || s > 60) return {};
          const sh = [P * a / g / s, P * b / g / s][i];
          return { q: `${nm[0]} invests ₹${X} for ${t1} months and ${nm[1]} invests ₹${Y} for ${t2} months. Out of a profit of ₹${P}, what is ${nm[i]}'s share?`, why: `Shares go by capital × time: ${X} × ${t1} : ${Y} × ${t2} = ${rt(a, b)}. ${nm[i]} gets ₹${sh}.`, ...num(r, sh, [P - sh, P * [X, Y][i] / (X + Y), P * [t1, t2][i] / (t1 + t2), P / 2].filter(clean), rs) };
        }],
        [2, () => {
          const X = r.int(2, 20) * 1000, Y = r.int(2, 20) * 1000, m = r.int(2, 9), a = X * 12, b = Y * (12 - m), g = gcd(a, b), s = (a + b) / g, P = s * r.int(10, 80) * 50, i = r.int(0, 1);
          if (s > 60) return {};
          const sh = [P * a / g / s, P * b / g / s][i];
          return { q: `${nm[0]} starts a business with ₹${X}. After ${m} months ${nm[1]} joins with ₹${Y}. At the end of the year the profit is ₹${P}. What is ${nm[i]}'s share?`, why: `${nm[1]}'s money works for ${12 - m} months. Ratio = ${X} × 12 : ${Y} × ${12 - m} = ${rt(a, b)}, so ${nm[i]} gets ₹${sh}.`, ...num(r, sh, [P - sh, P * [X, Y][i] / (X + Y), P * [12, m][i] / (12 + m)].filter(clean), rs) };
        }],
        [2, () => {
          const X = r.int(2, 12) * 2000, w = X / 2, m = r.int(3, 9), Y = r.int(2, 20) * 1000, a = X * m + (X - w) * (12 - m), b = Y * 12, g = gcd(a, b), s = (a + b) / g, P = s * r.int(10, 80) * 50, i = r.int(0, 1);
          if (s > 80) return {};
          const sh = [P * a / g / s, P * b / g / s][i];
          return { q: `${nm[0]} and ${nm[1]} start a business with ₹${X} and ₹${Y}. After ${m} months ${nm[0]} withdraws half of the capital. Out of a year's profit of ₹${P}, what is ${nm[i]}'s share?`, why: `${nm[0]}: ${X} × ${m} + ${w} × ${12 - m} = ${a}; ${nm[1]}: ${Y} × 12 = ${b}. Ratio ${rt(a, b)}, so ${nm[i]} gets ₹${sh}.`, ...num(r, sh, [P - sh, P * [X, Y][i] / (X + Y), P * [X * 12, b][i] / (X * 12 + b)].filter(clean), rs) };
        }],
        [3, () => {
          const X = r.int(2, 20) * 1000, Y = r.int(2, 20) * 1000, s = r.pick([10, 12, 15, 20]), g = gcd(X, Y), k = (X + Y) / g, P = k * 100 * r.int(2, 30);
          const rest = P * (100 - s) / 100, a = P * s / 100 + rest * X / (X + Y);
          if (!Number.isInteger(rest) || !clean(a) || !Number.isInteger(rest * X / (X + Y))) return {};
          return { q: `${nm[0]} and ${nm[1]} invest ₹${X} and ₹${Y}. ${nm[0]} runs the business and takes ${s}% of the profit for it; the rest is shared in the ratio of capital. Out of a profit of ₹${P}, how much does ${nm[0]} get in all?`, why: `Management share = ₹${P * s / 100}. Rest ₹${rest} in the ratio ${rt(X, Y)} gives ${nm[0]} ₹${rest * X / (X + Y)}. Total ₹${a}.`, ...num(r, a, [rest * X / (X + Y), P * X / (X + Y), P * s / 100 + P * X / (X + Y), P - a], rs) };
        }],
        [3, () => {
          const p = r.int(1, 9), q = r.int(1, 9), t1 = r.int(2, 12), t2 = r.int(2, 12); if (p === q || t1 === t2 || gcd(p, q) !== 1) return {};
          return { q: `${nm[0]} and ${nm[1]} share profits in the ratio ${p} : ${q}. Their money was invested for ${t1} and ${t2} months respectively. What is the ratio of their capitals?`, why: `Capital × time ∝ profit, so capitals are ${p}/${t1} : ${q}/${t2} = ${rt(p * t2, q * t1)}.`, ...tx(r, rt(p * t2, q * t1), [rt(p * t1, q * t2), rt(p, q), rt(t2, t1), rt(q * t1, p * t2)]) };
        }]
      ]);
    },
    average: (r, lv) => T(r, lv, [
      [1, () => {
        const n = r.int(8, 40 * lv), k = r.int(0, 2), m = r.int(3, 9), v = [n, n + 1, m * (n + 1) / 2][k];
        return { q: `What is the average of the first ${n} ${['odd numbers', 'even numbers', `multiples of ${m}`][k]}?`, why: [`The first n odd numbers add up to n², so the average is n = ${n}.`, `The first n even numbers add up to n(n + 1), so the average is n + 1 = ${n + 1}.`, `${m}(1 + 2 + … + ${n}) ÷ ${n} = ${m} × ${n + 1}/2 = ${N(v)}.`][k], ...num(r, v, [n, n + 1, n / 2, m * n / 2, n - 1, m * (n + 1)]) };
      }],
      [1, () => {
        const n = r.int(5, 20), d = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), w = r.int(45, 80), up = r() < .6, a = w + (up ? 1 : -1) * n * d;
        return { q: `The average weight of ${n} soldiers ${up ? 'increases' : 'decreases'} by ${N(d)} kg when one of them, weighing ${w} kg, is replaced by a new soldier. What is the weight of the new soldier?`, why: `The total changes by ${n} × ${N(d)} = ${N(n * d)} kg, so the new soldier weighs ${w} ${up ? '+' : '−'} ${N(n * d)} = ${N(a)} kg.`, ...num(r, a, [w + (up ? 1 : -1) * d, w - (up ? 1 : -1) * n * d, w + (up ? 1 : -1) * (n + 1) * d, w + (up ? 1 : -1) * (n - 1) * d], u('kg')) };
      }],
      [2, () => {
        const A = r.int(20, 50), k = r.int(9, 25), d = r.int(2, 5), s = A + (k + 1) * d;
        return { q: `A batsman scores ${s} runs in his ${nth(k + 1)} innings and this raises his average by ${d}. What is his average after the ${nth(k + 1)} innings?`, why: `Let the old average be x: ${k}x + ${s} = ${k + 1}(x + ${d}), so x = ${s} − ${(k + 1) * d} = ${A}. New average = ${A + d}.`, ...num(r, A + d, [A, A + 2 * d, s - k * d, s / (k + 1)].filter(clean)) };
      }],
      [2, () => {
        const c = r.pick([5, 7, 9]), kind = r.int(0, 2), step = kind ? 2 : 1, m = kind ? 2 * r.int(10, 40) + (kind === 1 ? 1 : 0) : r.int(15, 80), big = r() < .5, h = step * (c - 1) / 2, a = big ? m + h : m - h;
        return { q: `The average of ${c} consecutive ${['whole numbers', 'odd numbers', 'even numbers'][kind]} is ${m}. What is the ${big ? 'largest' : 'smallest'} of them?`, why: `The average is the middle number. There are ${(c - 1) / 2} numbers on each side, ${step} apart, so the ${big ? 'largest' : 'smallest'} is ${m} ${big ? '+' : '−'} ${h} = ${a}.`, ...num(r, a, [m + (big ? 1 : -1) * (c - 1) / 2 * (3 - step), m + (big ? 1 : -1) * step * c / 2, m + (big ? 1 : -1) * (c - 1) * step, big ? m + h - step : m - h + step].filter(Number.isInteger)) };
      }],
      [2, () => {
        const n1 = r.int(2, 8) * 5, n2 = r.int(2, 8) * 5, a1 = r.int(40, 80), a2 = r.int(40, 80), v = (n1 * a1 + n2 * a2) / (n1 + n2);
        if (a1 === a2 || !clean(v)) return {};
        return { q: `Section A has ${n1} cadets with an average score of ${a1}, and section B has ${n2} cadets with an average of ${a2}. What is the average score of all the cadets?`, why: `Total = ${n1} × ${a1} + ${n2} × ${a2} = ${n1 * a1 + n2 * a2}; divide by ${n1 + n2}: ${N(v)}.`, ...num(r, v, [(a1 + a2) / 2, (n1 * a2 + n2 * a1) / (n1 + n2), v + 1, v - 1].filter(clean)) };
      }],
      [3, () => {
        const m = r.int(4, 7), B = r.int(30, 70), C = r.int(30, 70); let x = r.int(20, 90); x += (m * (B + C) - x) % (2 * m - 1);
        const tot = m * B + m * C - x; if (tot % (2 * m - 1)) return {};
        const A = tot / (2 * m - 1);
        return { q: `The average of ${2 * m - 1} results is ${A}. The average of the first ${m} is ${B} and that of the last ${m} is ${C}. What is the ${nth(m)} result?`, why: `The ${nth(m)} result is counted in both groups: ${m} × ${B} + ${m} × ${C} − ${2 * m - 1} × ${A} = ${x}.`, ...num(r, x, [B + C - A, m * B + m * C - 2 * m * A, (B + C) / 2, x + A].filter(v => clean(v) && v > 0)) };
      }],
      [3, () => {
        const a = r.int(20, 40), b = r.int(20, 40), c = r.int(20, 40); if ((a + b) % 2 || (b + c) % 2 || (a + b + c) % 3) return {};
        const M = (a + b + c) / 3, M1 = (a + b) / 2, M2 = (b + c) / 2;
        return { q: `The average temperature of Monday, Tuesday and Wednesday was ${M}°C. The average of Monday and Tuesday was ${M1}°C and that of Tuesday and Wednesday was ${M2}°C. What was the temperature on Tuesday?`, why: `Mon + Tue = ${2 * M1}, Tue + Wed = ${2 * M2}, all three = ${3 * M}. Tuesday = ${2 * M1} + ${2 * M2} − ${3 * M} = ${b}°C.`, ...num(r, b, [M1 + M2 - M, 2 * (M1 + M2) - M, (M1 + M2) / 2, a, c].filter(Number.isInteger), v => N(v) + '°C') };
      }]
    ]),
    mixture: (r, lv) => T(r, lv, [
      [1, () => {
        const a = r.int(20, 60), b = a + r.int(6, 40), m = r.int(a + 2, b - 2), g = gcd(b - m, m - a); if (b - m === m - a || Math.max(b - m, m - a) / g > 12) return {};
        return { q: `In what ratio must rice at ₹${a} per kg be mixed with rice at ₹${b} per kg so that the mixture is worth ₹${m} per kg?`, why: `Alligation: cheaper : dearer = (${b} − ${m}) : (${m} − ${a}) = ${rt(b - m, m - a)}.`, ...tx(r, rt(b - m, m - a), [rt(m - a, b - m), rt(b - a, m - a), rt(m - a, b - a), rt(a, b)]) };
      }],
      [1, () => {
        const x = r.int(2, 30), y = r.int(2, 30), p = r.int(20, 80), q = r.int(20, 80), v = (x * p + y * q) / (x + y);
        if (p === q || x === y || !clean(v)) return {};
        return { q: `${x} kg of tea at ₹${p} per kg is mixed with ${y} kg of tea at ₹${q} per kg. What is the cost of the mixture per kg?`, why: `Total cost = ${x * p} + ${y * q} = ${x * p + y * q} for ${x + y} kg, so ₹${N(v)} per kg.`, ...num(r, v, [(p + q) / 2, (x * q + y * p) / (x + y), (x * p + y * q) / Math.max(x, y)], rs) };
      }],
      [2, () => {
        const a = r.int(2, 9), b = r.int(1, 6), c = r.int(1, 6), d = r.int(1, 9), k = r.int(2, 12); if (gcd(a, b) !== 1 || gcd(c, d) !== 1 || d * a <= b * c) return {};
        const milk = a * k, water = b * k, add = milk * d / c - water; if (!Number.isInteger(add)) return {};
        return { q: `A ${milk + water}-litre mixture contains milk and water in the ratio ${a} : ${b}. How much water must be added to make the ratio ${c} : ${d}?`, why: `Milk = ${milk} L and water = ${water} L. The milk does not change, so the water must become ${milk} × ${d}/${c} = ${milk * d / c} L. Add ${add} L.`, ...num(r, add, [(milk + water) * d / (c + d) - water, milk * d / c, add + water / 2, (d - b) * k], u('litres')) };
      }],
      [2, () => {
        const V = r.pick([20, 40, 50, 60, 80, 100]), f = r.pick([10, 5, 4]), x = V / f, n = lv > 2 ? 3 : 2, left = V * (1 - 1 / f) ** n;
        if (!clean(left)) return {};
        return { q: `A container holds ${V} litres of pure milk. ${x} litres are taken out and replaced with water. This is done ${n === 2 ? 'once more' : 'twice more'}. How much milk is now in the container?`, why: `Each time ${N(1 - 1 / f)} of the milk stays. Milk left = ${V} × (${N(1 - 1 / f)})<sup>${n}</sup> = ${N(left)} litres.`, ...num(r, left, [V - n * x, V * (1 - 1 / f) ** (n - 1), V * (1 - 1 / f) ** (n + 1), V - x * (n + 1) / 2], u('litres')) };
      }],
      [3, () => {
        const a = r.int(2, 8), b = r.int(2, 8), p = r.int(20, 60), q = p + r.int(5, 30), C = a * p + b * q, s = Math.ceil(C / (a + b)) + r.int(2, 12), S = s * (a + b), f = (n, d) => fr(n, d, true) + '%';
        if (a === b) return {};
        return { q: `A grocer mixes ${a} kg of pulses at ₹${p} per kg with ${b} kg at ₹${q} per kg and sells the mixture at ₹${s} per kg. What is his gain percent?`, why: `Cost = ${a} × ${p} + ${b} × ${q} = ₹${C}; sale = ${a + b} × ${s} = ₹${S}. Gain = ${S - C} on ${C} = ${f(100 * (S - C), C)}.`, ...rat(r, [100 * (S - C), C], [[100 * (S - C), S], [100 * (2 * s - p - q), p + q], [S - C, a + b], [100 * (S - C), C + S]], f) };
      }],
      [3, () => {
        const p = r.pick([10, 20, 25, 30, 40]), q = r.pick([50, 60, 70, 75, 80, 90]), m = r.int(p + 5, q - 5), x = r.int(2, 30) * 2, y = x * (m - p) / (q - m);
        if (!clean(y)) return {};
        return { q: `How many litres of a ${q}% acid solution must be added to ${x} litres of a ${p}% acid solution to get a ${m}% solution?`, why: `Acid balance: ${x} × ${p} + y × ${q} = (${x} + y) × ${m}, so y = ${x} × (${m} − ${p}) ÷ (${q} − ${m}) = ${N(y)} litres.`, ...num(r, y, [x * (q - m) / (m - p), x * (m - p) / q, x * m / q, y + x / 2], u('litres')) };
      }]
    ]),
    work: (r, lv) => {
      const D = (n, d) => fr(n, d, true) + (n === d ? ' day' : ' days'), [A, B, C] = r.sample(WHO, 3);
      return T(r, lv, [
        [1, () => {
          const a = r.int(4, 30), b = r.int(4, 30); if (a === b || !small(a * b, a + b)) return {};
          return { q: `${A} can finish a piece of work in ${a} days and ${B} in ${b} days. In how many days will they finish it working together?`, why: `In one day they do 1/${a} + 1/${b} = ${fr(a + b, a * b)} of the work, so they need ${D(a * b, a + b)}.`, ...rat(r, [a * b, a + b], [[a + b, 2], [a + b, 1], [Math.abs(a - b), 1], [a * b, 2 * (a + b)]], D) };
        }],
        [1, () => {
          const M1 = r.int(4, 30), D1 = r.int(6, 40), M2 = r.int(4, 40), hrs = lv > 1, H1 = hrs ? r.int(6, 10) : 1, H2 = hrs ? r.int(5, 10) : 1, W = lv > 2 ? [r.int(2, 6) * 10, r.int(2, 9) * 10] : [1, 1];
          const D2 = M1 * D1 * H1 * W[1] / (M2 * H2 * W[0]); if (!Number.isInteger(D2) || M1 === M2 || W[0] === W[1] && lv > 2) return {};
          const job = w => lv > 2 ? `dig a trench ${w} m long` : 'build a wall', h = x => hrs ? `${x} hours a day ` : '';
          return { q: `${M1} soldiers working ${h(H1)}can ${job(W[0])} in ${D1} days. In how many days can ${M2} soldiers working ${h(H2)}${lv > 2 ? job(W[1]) : 'build the same wall'}?`, why: `Men × days${hrs ? ' × hours' : ''}${lv > 2 ? ' ÷ length' : ''} stays the same: ${M1} × ${D1}${hrs ? ` × ${H1}` : ''}${lv > 2 ? ` ÷ ${W[0]}` : ''} = ${M2} × D${hrs ? ` × ${H2}` : ''}${lv > 2 ? ` ÷ ${W[1]}` : ''}, so D = ${D2}.`, ...num(r, D2, [M2 * D1 / M1, M1 * D1 / M2, M1 * D1 * H2 / (M2 * H1), D1 + M1 - M2, M1 * D1 * H1 * W[0] / (M2 * H2 * W[1])].filter(Number.isInteger), u('days')) };
        }],
        [2, () => {
          const a = r.int(6, 40), x = r.int(3, a - 2), b = [a * x, a - x]; if (!small(...b)) return {};
          return { q: `${A} and ${B} together can do a job in ${x} days. ${A} alone can do it in ${a} days. In how many days can ${B} alone do it?`, why: `${B}'s one-day work = 1/${x} − 1/${a} = ${fr(a - x, a * x)}, so ${B} needs ${D(...b)}.`, ...rat(r, b, [[a - x, 1], [a + x, 1], [a * x, a + x], [a * x, 2 * (a - x)]], D) };
        }],
        [2, () => {
          const a = r.int(8, 30), b = r.int(8, 30), k = r.int(2, 6), more = [a * b - k * (a + b), a]; if (a === b || more[0] <= 0 || !small(...more)) return {};
          return { q: `${A} can do a work in ${a} days and ${B} in ${b} days. They work together for ${k} days and then ${A} leaves. In how many more days will ${B} finish the work?`, why: `Together they finish ${k} × ${fr(a + b, a * b)} = ${fr(k * (a + b), a * b)}. The rest, ${fr(a * b - k * (a + b), a * b)}, takes ${B} ${fr(a * b - k * (a + b), a * b)} × ${b} = ${D(...more)}.`, ...rat(r, more, [[b - k, 1], [k * a + more[0], a], [a * b - k * b, a + b], [more[0], b]], D) };
        }],
        [3, () => {
          const ra = r.int(1, 6), rb = r.int(1, 6), rc = r.int(1, 6), W = [ra + rb, rb + rc, rc + ra].reduce(lcm), x = W / (ra + rb), y = W / (rb + rc), z = W / (rc + ra), all = r() < .5, s = ra + rb + rc;
          if (new Set([x, y, z]).size < 3 || Math.max(x, y, z) > 60 || !small(W, all ? s : ra)) return {};
          return { q: `${A} and ${B} can do a job in ${x} days, ${B} and ${C} in ${y} days, and ${C} and ${A} in ${z} days. In how many days can ${all ? 'all three working together' : `${A} alone`} do it?`, why: `Adding, 2(${A} + ${B} + ${C}) do 1/${x} + 1/${y} + 1/${z} a day, so all three do ${fr(s, W)} a day${all ? '' : `; take away ${B} + ${C} (1/${y}) to leave ${A}'s ${fr(ra, W)}`}. Time = ${D(W, all ? s : ra)}.`, ...rat(r, [W, all ? s : ra], all ? [[x + y + z, 3], [W, 2 * s], [2 * W, s], [W, s + 1]] : [[W, s], [W, 2 * ra], [2 * W, ra], [x + z - y, 1]], D) };
        }],
        [3, () => {
          const k = r.pick([2, 3, 4, 1.5]), d = r.int(4, 30), [n, m] = k === 1.5 ? [3, 2] : [k, 1], askA = r() < .5, ans = [d * (n + m), askA ? n : m];
          return { q: `${A} is ${k === 1.5 ? 'one and a half times' : k === 2 ? 'twice' : k + ' times'} as efficient as ${B}. Together they finish a job in ${d} days. How long would ${askA ? A : B} take alone?`, why: `Their rates are ${n} : ${m}. The job is ${d} × ${n + m} = ${d * (n + m)} units, and ${askA ? A : B} does ${askA ? n : m} a day, so ${D(...ans)}.`, ...rat(r, ans, [[d * (n + m), askA ? m : n], [2 * d, 1], [d * (n + m), n + m + 1], [d * n, m]], D) };
        }],
        [2, () => {
          const a = r.int(6, 20), b = r.int(6, 20), c = r.int(2, Math.floor(a * b / (a + b))), fC = [a * b - c * (a + b), a * b], W = a * b / gcd(a * b, fC[0]) * r.int(1, 9) * 10, share = W * fC[0] / fC[1];
          if (a === b || fC[0] <= 0) return {};
          return { q: `${A} can do a job in ${a} days and ${B} in ${b} days. With ${C}'s help they finish it in ${c} days and are paid ₹${W} in all. What is ${C}'s share?`, why: `In ${c} days ${A} does ${fr(c, a)} and ${B} does ${fr(c, b)} of the job, leaving ${fr(...fC)} for ${C}. Pay follows work done: ${fr(...fC)} × ${W} = ₹${share}.`, ...num(r, share, [W * c / a, W * c / b, W / 3, W - share].filter(Number.isInteger), rs) };
        }]
      ]);
    },
    pipes: (r, lv) => {
      const H = (n, d) => fr(n, d, true) + (n === d ? ' hour' : ' hours');
      return T(r, lv, [
        [1, () => {
          const a = r.int(3, 30), b = r.int(3, 30); if (a === b || !small(a * b, a + b)) return {};
          return { q: `Two pipes can fill a tank in ${a} hours and ${b} hours respectively. If both are opened together, how long will the tank take to fill?`, why: `Together they fill 1/${a} + 1/${b} = ${fr(a + b, a * b)} of the tank an hour, so ${H(a * b, a + b)}.`, ...rat(r, [a * b, a + b], [[a + b, 2], [a * b, Math.abs(a - b)], [Math.abs(a - b), 1], [a + b, 1]], H) };
        }],
        [1, () => {
          const a = r.int(3, 20), b = a + r.int(1, 20); if (!small(a * b, b - a)) return {};
          return { q: `A pipe can fill a tank in ${a} hours and another can empty the full tank in ${b} hours. If both are opened when the tank is empty, how long will it take to fill?`, why: `Net filling per hour = 1/${a} − 1/${b} = ${fr(b - a, a * b)}, so ${H(a * b, b - a)}.`, ...rat(r, [a * b, b - a], [[a * b, a + b], [b - a, 1], [a + b, 2], [a * b, 2 * (b - a)]], H) };
        }],
        [2, () => {
          const a = r.int(3, 15), b = r.int(3, 15), c = r.int(4, 30), den = b * c + a * c - a * b; if (a === b || den <= 0 || !small(a * b * c, den)) return {};
          return { q: `Pipes A and B can fill a tank in ${a} and ${b} hours, and pipe C can empty it in ${c} hours. If all three are opened together on an empty tank, how long will it take to fill?`, why: `Per hour: 1/${a} + 1/${b} − 1/${c} = ${fr(den, a * b * c)} of the tank, so ${H(a * b * c, den)}.`, ...rat(r, [a * b * c, den], [[a * b * c, b * c + a * c + a * b], [a * b, a + b], [a + b + c, 3], [a * b * c, den + 2 * a * b]], H) };
        }],
        [2, () => {
          const a = r.int(2, 12), h = r.pick([1, 2, 3, 0.5]), b = a + h, L = [a * b * 2, h * 2]; if (!small(...L, 100)) return {};
          return { q: `A pipe can fill a tank in ${a} hours. Because of a leak at the bottom it takes ${N(b)} hours. How long would the leak take to empty the full tank?`, why: `Leak per hour = 1/${a} − 1/${N(b)} = ${fr(L[1], L[0])}, so the leak empties it in ${H(...L)}.`, ...rat(r, L, [[2 * h, 2], [2 * (a + b), 2], [a * b * 2, (a + b) * 2], [a * b * 4, h * 2]], H) };
        }],
        [3, () => {
          const a = r.int(4, 20), b = r.int(4, 20), k = r.int(1, 5); if (a === b || k * (a + b) >= a * b || !small(a * (b - k), b)) return {};
          return { q: `Pipes A and B can fill a tank in ${a} and ${b} hours. Both are opened together, and after ${k} hour${k > 1 ? 's' : ''} pipe B is closed. How long does it take to fill the tank in all?`, why: `In ${k} h both fill ${fr(k * (a + b), a * b)}. A fills the rest in ${H(a * b - k * (a + b), b)}, so the total is ${H(a * (b - k), b)}.`, ...rat(r, [a * (b - k), b], [[a * b - k * (a + b), b], [a * b, a + b], [a - k, 1], [a * (b - k), b + k]], H) };
        }],
        [3, () => {
          const L = r.int(3, 12), T2 = L + r.int(1, 6), f = r.int(2, 12), C = 60 * f * L * T2 / (T2 - L);
          if (!Number.isInteger(C)) return {};
          return { q: `A leak can empty a full tank in ${L} hours. An inlet pipe fills water at ${f} litres a minute. When the tank is full, the inlet is opened and, because of the leak, the tank is empty in ${T2} hours. What is the capacity of the tank?`, why: `Leak rate − inlet rate = capacity ÷ ${T2}: C/${L} − ${60 * f} = C/${T2}, so C = ${60 * f} × ${L} × ${T2} ÷ ${T2 - L} = ${C} litres.`, ...num(r, C, [f * L * T2 / (T2 - L), 60 * f * L, 60 * f * T2, 60 * f * L * T2 / (T2 + L)].filter(Number.isInteger), u('litres')) };
        }]
      ]);
    },
    speed: (r, lv) => {
      const K = (n, d) => fr(n, d, true) + ' km/h';
      return T(r, lv, [
        [1, () => {
          const x = r.int(20, 80), y = r.int(20, 80), z = r.int(20, 80), three = lv > 2 && r() < .5; if (x === y || (three && (z === x || z === y || !small(3 * x * y * z, x * y + y * z + z * x, 100))) || !small(2 * x * y, x + y, 100)) return {};
          if (three) return { q: `A man covers three equal distances at ${x}, ${y} and ${z} km/h. What is his average speed?`, why: `For equal distances, average = 3xyz ÷ (xy + yz + zx) = ${K(3 * x * y * z, x * y + y * z + z * x)}.`, ...rat(r, [3 * x * y * z, x * y + y * z + z * x], [[x + y + z, 3], [x * y * z, x * y + y * z + z * x], [2 * x * y, x + y]], K) };
          return { q: `A vehicle goes from A to B at ${x} km/h and returns at ${y} km/h. What is its average speed for the whole journey?`, why: `For equal distances, average = 2xy ÷ (x + y) = 2 × ${x} × ${y} ÷ ${x + y} = ${K(2 * x * y, x + y)}. It is not the simple average.`, ...rat(r, [2 * x * y, x + y], [[x + y, 2], [x * y, x + y], [2 * x * y, x + y + 10], [Math.abs(x - y), 1]], K) };
        }],
        [1, () => {
          if (r() < .5) { const x = 18 * r.int(1, 8); return { q: `What is ${x} km/h in metres per second?`, why: `Multiply by 5/18: ${x} × 5/18 = ${x * 5 / 18} m/s.`, ...num(r, x * 5 / 18, [x * 18 / 5, x / 3.6 * 2, x / 60, x * 5 / 36].filter(clean), u('m/s')) }; }
          const t = r.int(2, 30), v = r.pick([5, 10, 15, 20, 25]), d = v * t;
          return { q: `A cyclist covers ${d} metres in ${t} seconds. What is the speed in km/h?`, why: `${d} ÷ ${t} = ${v} m/s, and ${v} × 18/5 = ${v * 18 / 5} km/h.`, ...num(r, v * 18 / 5, [v, v * 5 / 18, v * 36 / 10 / 2, v * 18 / 50].filter(clean), u('km/h')) };
        }],
        [2, () => {
          const s1 = r.int(3, 8), s2 = s1 + r.int(1, 4), d = r.int(2, 20), Tm = d * 60 * (s2 - s1) / (s1 * s2); if (!Number.isInteger(Tm) || Tm < 4) return {};
          const t1 = r.int(1, Tm - 1), t2 = Tm - t1;
          return { q: `Walking at ${s1} km/h, a cadet reaches the camp ${t1} minutes late. Walking at ${s2} km/h, he reaches ${t2} minutes early. How far is the camp?`, why: `The two times differ by ${t1} + ${t2} = ${Tm} minutes: d/${s1} − d/${s2} = ${Tm}/60, so d = ${d} km.`, ...num(r, d, [Math.abs(t1 - t2) * s1 * s2 / (60 * (s2 - s1)), d * 2, Tm * (s1 + s2) / 120, d + 1].filter(clean), u('km')) };
        }],
        [2, () => {
          const s1 = r.int(20, 70), s2 = r.int(20, 70), t = r.int(1, 5), d = (s1 + s2) * t, where = r() < .5;
          if (s1 === s2) return {};
          return { q: `Two towns are ${d} km apart. Two buses start from them at the same time towards each other at ${s1} km/h and ${s2} km/h. ${where ? 'How far from the first town do they meet?' : 'After how many hours do they meet?'}`, why: `They close the gap at ${s1} + ${s2} = ${s1 + s2} km/h, so they meet after ${d} ÷ ${s1 + s2} = ${t} h${where ? `, ${s1} × ${t} = ${s1 * t} km from the first town` : ''}.`, ...(where ? num(r, s1 * t, [s2 * t, d / 2, d * s1 / Math.abs(s1 - s2), s1 * t + 10].filter(clean), u('km')) : num(r, t, [d / Math.abs(s1 - s2), t + 1, d / s1, 2 * t].filter(clean), u('hours'))) };
        }],
        [2, () => {
          const s1 = r.int(5, 10), s2 = s1 + r.int(1, 5), x = r.int(1, 6) * 50 * (s2 - s1), run = x * s2 / (s2 - s1);
          return { q: `A thief is spotted by a policeman ${x} m away. The thief runs at ${s1} km/h and the policeman chases at ${s2} km/h. How far does the policeman run before catching the thief?`, why: `The gap closes at ${s2 - s1} km/h, so the chase lasts as long as the thief takes to run ${x} × ${s1}/${s2 - s1} = ${x * s1 / (s2 - s1)} m. The policeman runs ${x} + ${x * s1 / (s2 - s1)} = ${run} m.`, ...num(r, run, [x * s1 / (s2 - s1), x * s2 / (s1 + s2), x * 2, run + x].filter(clean), u('m')) };
        }],
        [3, () => {
          const s = r.int(20, 60), x = r.pick([5, 10, 15, 20]), k = r.pick([1, 2, 0.5]), d = s * (s + x) * k / x; if (!Number.isInteger(d)) return {};
          return { q: `A car covers ${d} km. Had its speed been ${x} km/h more, it would have taken ${k === 0.5 ? 'half an hour' : k + (k > 1 ? ' hours' : ' hour')} less. What is its usual speed?`, why: `${d}/s − ${d}/(s + ${x}) = ${N(k)}, so s(s + ${x}) = ${d * x / k}, giving s = ${s} km/h.`, ...num(r, s, [s + x, s - x, d / (d / s + k), Math.round(Math.sqrt(d * x / k))].filter(v => clean(v) && Number.isInteger(v)), u('km/h')) };
        }],
        [3, () => {
          const t1 = r.int(1, 4), s1 = r.int(30, 70), s2 = r.int(30, 70), h2 = r.int(1, 4), d2 = s2 * h2; if (s1 === s2 || !small(s1 * t1 + d2, t1 + h2, 100)) return {};
          return { q: `A car travels for ${t1} hour${t1 > 1 ? 's' : ''} at ${s1} km/h and then covers the next ${d2} km at ${s2} km/h. What is its average speed for the whole journey?`, why: `Total distance = ${s1 * t1} + ${d2} = ${s1 * t1 + d2} km; total time = ${t1} + ${h2} = ${t1 + h2} h. Average = ${K(s1 * t1 + d2, t1 + h2)}.`, ...rat(r, [s1 * t1 + d2, t1 + h2], [[s1 + s2, 2], [2 * s1 * s2, s1 + s2], [s1 * t1 + d2, t1 + h2 + 1]], K) };
        }]
      ]);
    },
    trains: (r, lv) => {
      const SP = [36, 45, 54, 72, 90, 108, 63, 81], ms = s => s * 5 / 18, sec = u('seconds');
      return T(r, lv, [
        [1, () => {
          const L = r.int(5, 40) * 10, s = r.pick(SP), t = L / ms(s); if (!clean(t)) return {};
          return { q: `A train ${L} m long is running at ${s} km/h. How long does it take to pass a telegraph pole?`, why: `${s} km/h = ${N(ms(s))} m/s. It must cover its own length: ${L} ÷ ${N(ms(s))} = ${N(t)} seconds.`, ...num(r, t, [L / s, L * 5 / (18 * s) * 10, 2 * t, t + 4], sec) };
        }],
        [1, () => {
          const L = r.int(10, 40) * 10, P = r.int(10, 50) * 10, s = r.pick(SP), t = (L + P) / ms(s), askP = lv > 1 && r() < .5; if (!clean(t)) return {};
          if (askP) return { q: `A train ${L} m long running at ${s} km/h crosses a platform in ${N(t)} seconds. How long is the platform?`, why: `Distance covered = ${N(ms(s))} × ${N(t)} = ${L + P} m, which is train + platform, so the platform is ${P} m.`, ...num(r, P, [L + P, P + L / 2, ms(s) * t / 2, Math.abs(P - L) || 50], u('m')) };
          return { q: `A train ${L} m long running at ${s} km/h crosses a platform ${P} m long. How long does it take?`, why: `It covers train + platform = ${L + P} m at ${N(ms(s))} m/s: ${N(t)} seconds.`, ...num(r, t, [P / ms(s), L / ms(s), (L + P) / s, t * 2], sec) };
        }],
        [2, () => {
          const L1 = r.int(10, 30) * 10, L2 = r.int(10, 30) * 10, s1 = r.int(4, 12) * 9, s2 = r.int(4, 12) * 9, opp = r() < .5, rel = opp ? s1 + s2 : Math.abs(s1 - s2), t = (L1 + L2) / ms(rel);
          if (s1 === s2 || !clean(t)) return {};
          return { q: `Two trains ${L1} m and ${L2} m long run on parallel tracks at ${s1} km/h and ${s2} km/h in ${opp ? 'opposite directions' : 'the same direction'}. How long do they take to cross each other${opp ? '' : ' (the faster one overtaking)'}?`, why: `Relative speed = ${opp ? `${s1} + ${s2}` : `${Math.max(s1, s2)} − ${Math.min(s1, s2)}`} = ${rel} km/h = ${N(ms(rel))} m/s. Distance = ${L1} + ${L2} = ${L1 + L2} m, so ${N(t)} seconds.`, ...num(r, t, [(L1 + L2) / ms(opp ? Math.abs(s1 - s2) : s1 + s2), Math.max(L1, L2) / ms(rel), (L1 + L2) / rel, 2 * t].filter(clean), sec) };
        }],
        [2, () => {
          const s = r.int(5, 12) * 9, w = r.pick([3, 4, 5, 6, 9]), same = r() < .5, t = r.int(6, 30), L = ms(same ? s - w : s + w) * t;
          if (!clean(L)) return {};
          return { q: `A train running at ${s} km/h passes a man walking at ${w} km/h ${same ? 'in the same direction' : 'towards it'} in ${t} seconds. How long is the train?`, why: `Relative speed = ${s} ${same ? '−' : '+'} ${w} = ${same ? s - w : s + w} km/h. Length = ${same ? s - w : s + w} × 5/18 × ${t} = ${N(L)} m.`, ...num(r, L, [ms(same ? s + w : s - w) * t, ms(s) * t, (same ? s - w : s + w) * t, L * 2].filter(clean), u('m')) };
        }],
        [3, () => {
          const v = r.int(10, 30), t1 = r.int(6, 20), t2 = t1 + r.int(5, 20), L = v * t1, P = v * (t2 - t1), askL = r() < .5;
          return { q: `A train passes a pole in ${t1} seconds and a ${P} m long platform in ${t2} seconds. ${askL ? 'How long is the train?' : 'What is its speed in km/h?'}`, why: `The extra ${t2 - t1} s is spent on the platform: speed = ${P} ÷ ${t2 - t1} = ${v} m/s = ${N(v * 3.6)} km/h. Length = ${v} × ${t1} = ${L} m.`, ...(askL ? num(r, L, [P * t1 / t2, v * t2, P, L + P / 2].filter(clean), u('m')) : num(r, v * 3.6, [v, P / t2 * 3.6, v * 5 / 18, v * 3.6 + 18].filter(clean), u('km/h'))) };
        }],
        [3, () => {
          const s1 = r.int(6, 14) * 9, s2 = r.int(4, 12) * 9, t = r.int(10, 60), L = ms(s1 - s2) * t / 2; if (s1 <= s2 || !clean(L)) return {};
          return { q: `Two trains of equal length run on parallel lines in the same direction at ${s1} km/h and ${s2} km/h. The faster train passes the slower one in ${t} seconds. What is the length of each train?`, why: `Relative speed = ${s1 - s2} km/h = ${N(ms(s1 - s2))} m/s. In ${t} s it covers both lengths: ${N(ms(s1 - s2) * t)} m, so each train is ${N(L)} m.`, ...num(r, L, [ms(s1 - s2) * t, ms(s1 + s2) * t / 2, (s1 - s2) * t / 2, L / 2].filter(clean), u('m')) };
        }]
      ]);
    },
    boats: (r, lv) => {
      const sp = u('km/h');
      return T(r, lv, [
        [1, () => {
          const b = r.int(5, 20), s = r.int(1, b - 2), t1 = r.int(1, 5), t2 = r.int(1, 5), askS = r() < .5;
          return { q: `A boat goes ${(b + s) * t1} km downstream in ${t1} hour${t1 > 1 ? 's' : ''} and ${(b - s) * t2} km upstream in ${t2} hour${t2 > 1 ? 's' : ''}. What is the speed of ${askS ? 'the stream' : 'the boat in still water'}?`, why: `Downstream speed = ${b + s} km/h, upstream speed = ${b - s} km/h. Boat = half their sum = ${b}; stream = half their difference = ${s}.`, ...num(r, askS ? s : b, [askS ? b : s, 2 * s, b + s, b - s], sp) };
        }],
        [1, () => {
          const b = r.int(6, 20), s = r.int(1, b - 2), down = r() < .5, t = r.int(2, 6), d = (down ? b + s : b - s) * t;
          return { q: `A boat's speed in still water is ${b} km/h and the stream flows at ${s} km/h. How long will it take to go ${d} km ${down ? 'downstream' : 'upstream'}?`, why: `${down ? 'Downstream' : 'Upstream'} speed = ${b} ${down ? '+' : '−'} ${s} = ${down ? b + s : b - s} km/h, so ${d} ÷ ${down ? b + s : b - s} = ${t} hours.`, ...num(r, t, [d / (down ? b - s : b + s), d / b, t + 1, d / s].filter(clean), u('hours')) };
        }],
        [2, () => {
          const b = r.int(6, 20), s = r.int(1, b - 2), d = lcm(b + s, b - s) * r.int(1, 3), T2 = d / (b + s) + d / (b - s); if (d > 200) return {};
          return { q: `A boat goes ${d} km downstream and comes back. Its speed in still water is ${b} km/h and the stream flows at ${s} km/h. How long does the round trip take?`, why: `${d} ÷ ${b + s} + ${d} ÷ ${b - s} = ${d / (b + s)} + ${d / (b - s)} = ${T2} hours.`, ...num(r, T2, [2 * d / b, 2 * d / (b + s), 2 * d / (b - s), T2 + 1].filter(clean), u('hours')) };
        }],
        [2, () => {
          const k = r.int(2, 5);
          return { q: `A man takes ${k === 2 ? 'twice' : k + ' times'} as long to row a distance upstream as to row it downstream. What is the ratio of his speed in still water to the speed of the stream?`, why: `(b + s) = ${k}(b − s), so ${k - 1}b = ${k + 1}s and b : s = ${rt(k + 1, k - 1)}.`, ...tx(r, rt(k + 1, k - 1), [rt(k, 1), rt(k - 1, k + 1), rt(k, k - 1), rt(k + 1, k)]) };
        }],
        [3, () => {
          const b = r.int(6, 20), s = r.int(1, b - 2), d = lcm(b + s, b - s) * r.int(1, 2), T2 = d / (b + s) + d / (b - s); if (d > 240) return {};
          return { q: `A man rows to a place ${d} km away and back in ${T2} hours. The stream flows at ${s} km/h. What is his speed in still water?`, why: `Try b = ${b}: ${d} ÷ ${b + s} + ${d} ÷ ${b - s} = ${d / (b + s)} + ${d / (b - s)} = ${T2}. ✔ So ${b} km/h.`, ...num(r, b, [2 * d / T2, 2 * d / T2 + s, b + s, b - 1], sp) };
        }],
        [3, () => {
          const k = r.pick([2, 3, 4, 5]), s0 = r.int(1, 6), b = s0 * (k + 1) / (k - 1); if (!Number.isInteger(b)) return {};
          return { q: `A man can row at ${b} km/h in still water. It takes him ${k === 2 ? 'twice' : k + ' times'} as long to row upstream as downstream. What is the speed of the stream?`, why: `${b} + s = ${k}(${b} − s) gives s = ${b} × ${k - 1}/${k + 1} = ${s0} km/h.`, ...num(r, s0, [b / k, b * (k + 1) / (k - 1), b - s0, s0 + 1].filter(clean), sp) };
        }]
      ]);
    },
    ages: (r, lv) => T(r, lv, [
      [1, () => {
        const a = r.int(2, 7), b = r.int(a + 1, 11), k = r.int(2, 10), n = r.int(2, 12); if (gcd(a, b) !== 1) return {};
        const c = (a * k + n) / gcd(a * k + n, b * k + n), d = (b * k + n) / gcd(a * k + n, b * k + n); if (d > 40) return {};
        return { q: `The present ages of A and B are in the ratio ${a} : ${b}. After ${n} years the ratio will be ${c} : ${d}. What is A's present age?`, why: `Let the ages be ${a}x and ${b}x. (${a}x + ${n}) : (${b}x + ${n}) = ${c} : ${d} gives x = ${k}, so A is ${a * k} years old.`, ...num(r, a * k, [b * k, a * k + n, c, a * k - n].filter(v => v > 0), u('years')) };
      }],
      [1, () => {
        const x = r.int(3, 12), k = r.int(3, 6), n = r.int(2, 8), S = (k + 1) * x + 2 * n;
        return { q: `The sum of the present ages of a father and his son is ${S} years. ${n} years ago the father was ${k} times as old as the son. What is the son's present age?`, why: `${n} years ago the sum was ${S} − ${2 * n} = ${S - 2 * n}, split ${k} : 1, so the son was ${x}. Now he is ${x + n}.`, ...num(r, x + n, [x, S / (k + 1), k * x + n, x + 2 * n].filter(clean), u('years')) };
      }],
      [2, () => {
        const a = r.int(2, 7), b = r.int(a + 1, 11), k = r.int(3, 12), n = r.int(2, 10); if (gcd(a, b) !== 1 || a * k <= n) return {};
        const g = gcd(a * k - n, b * k - n), c = (a * k - n) / g, d = (b * k - n) / g; if (d > 40) return {};
        return { q: `${n} years ago the ages of A and B were in the ratio ${c} : ${d}. Their present ages are in the ratio ${a} : ${b}. What is the sum of their present ages?`, why: `Let them be ${a}x and ${b}x now: (${a}x − ${n}) : (${b}x − ${n}) = ${c} : ${d} gives x = ${k}, so the ages are ${a * k} and ${b * k}; sum ${(a + b) * k}.`, ...num(r, (a + b) * k, [(a + b) * k - 2 * n, (c + d) * k, (a + b) * (k + 1), (a + b) * k + n], u('years')) };
      }],
      [2, () => {
        const a = r.int(2, 6), b = r.int(a + 1, 9), k = r.int(2, 9), n = r.int(3, 15); if (gcd(a, b) !== 1) return {};
        return { q: `The ages of two brothers are in the ratio ${a} : ${b} and differ by ${(b - a) * k} years. How old will the elder be after ${n} years?`, why: `The difference ${b - a} parts = ${(b - a) * k} years, so one part = ${k}. Elder = ${b * k} now, ${b * k + n} after ${n} years.`, ...num(r, b * k + n, [b * k, a * k + n, b * (b - a) * k + n, b * k + 2 * n], u('years')) };
      }],
      [3, () => {
        const S = r.int(6, 20), p = r.int(2, 4), q = r.int(1, 6), F = p * S + q, n = r.int(2, 6), w = r.int(2, 3), v = F + n - w * (S + n); if (v <= 0) return {};
        return { q: `A father's age is ${q} years more than ${p} times his son's age. After ${n} years, the father's age will be ${v} years more than ${w} times the son's age. What is the father's present age?`, why: `F = ${p}S + ${q} and F + ${n} = ${w}(S + ${n}) + ${v}. Solving: S = ${S}, F = ${F}.`, ...num(r, F, [S, F + n, p * S, F - q + v].filter(x => x !== F), u('years')) };
      }],
      [3, () => {
        const n = r.int(4, 7), y = r.int(2, 8), A = r.int(18, 32), at = n * (A - y) / (n - 1);
        if (!clean(at)) return {};
        return { q: `The average age of a family of ${n} members is ${A} years. If the youngest member is ${y} years old, what was the average age of the family at the time of the youngest member's birth?`, why: `Total now = ${n * A}. ${y} years ago the other ${n - 1} were ${y} years younger each and the youngest was not born: ${n * A} − ${n} × ${y} = ${n * (A - y)}, over ${n - 1} people = ${N(at)} years.`, ...num(r, at, [A - y, (n * A - y) / (n - 1), n * (A - y) / n, (n * A - y * (n - 1)) / n].filter(clean), u('years')) };
      }]
    ]),
    /* ---------- algebra ---------- */
    log: (r, lv) => T(r, lv, [
      [1, () => {
        const c = r.pick([2, 3, 5]), m = r.int(1, 3), n = r.int(-4, 6), b = c ** m; if (n === 0 || n === m || c ** Math.abs(n) > 1e5) return {};
        const X = n > 0 ? String(c ** n) : `1/${c ** -n}`;
        return { q: `What is the value of log<sub>${b}</sub> ${X}?`, why: `${b} = ${sp(c, m)} and ${X} = ${sp(c, N(n))}. So the log is ${N(n)} ÷ ${m} = ${fr(n, m)}.`, ...rat(r, [n, m], [[m, n], [-n, m], [n * m, 1], [n, m + 1]], undefined, true) };
      }],
      [1, () => {
        const a = r.int(0, 4), b = r.int(0, 3), e = lv > 2 ? r.int(-2, 1) : lv > 1 ? r.int(0, 1) : 0; if (a + b < 2 || (a && !b && lv > 1)) return {};
        const X = 2 ** a * 3 ** b * 10 ** e, L = +(a * 0.301 + b * 0.4771 + e).toFixed(4), f = v => (+v.toFixed(4)).toFixed(4).replace('-', '−');
        return { q: `Given log 2 = 0.3010 and log 3 = 0.4771, what is log ${N(X)}?`, why: `${N(X)} = ${fz([2, 3], [a, b])}${e ? ` × ${sp(10, N(e))}` : ''}. So log = ${a} × 0.3010 + ${b} × 0.4771${e ? ` ${e > 0 ? '+' : '−'} ${Math.abs(e)}` : ''} = ${f(L)}.`, ...num(r, L, [b * 0.301 + a * 0.4771 + e, 0.301 + 0.4771 + e, L + 1, L - 1, a * 0.301 * b * 0.4771 + e].map(v => +v.toFixed(4)), f, true) };
      }],
      [2, () => {
        const k = r.pick([2, 3, 10]), x = r.int(3, 12), a = r.int(1, x - 1), b = x * (x - a);
        return { q: `If log<sub>${k}</sub> x + log<sub>${k}</sub> (x − ${a}) = log<sub>${k}</sub> ${b}, what is x?`, why: `Combine: x(x − ${a}) = ${b}, so x² − ${a}x − ${b} = 0, giving x = ${x} or x = ${N(a - x)}. A logarithm needs a positive argument, so x = ${x}.`, ...num(r, x, [a - x, x - a, x + a, b / 2], N, true) };
      }],
      [2, () => {
        const s = r.int(2, 5), k = r.int(2, 4), e = s ** k; if (e > 130) return {};
        return { q: `What is the value of log<sub>${s}</sub> ${s + 1} × log<sub>${s + 1}</sub> ${s + 2} × log<sub>${s + 2}</sub> ${s + 3} × … × log<sub>${e - 1}</sub> ${e}?`, why: `By change of base each factor is log ${'(n + 1)'} ÷ log n, so the product telescopes to log<sub>${s}</sub> ${e} = ${k}.`, ...num(r, k, [e - s, k + 1, e / s, k - 1].filter(Number.isInteger)) };
      }],
      [2, () => {
        const k = r.int(1, 3), a = r.pick([2, 4, 5, 8, 16, 25, 125]), c = r.pick([2, 3, 4, 5, 8]), b = 10 ** k * c / a; if (!Number.isInteger(b) || b === a || b === c) return {};
        return { q: `Find the value of log ${a} + log ${b} − log ${c} (logarithms to base 10).`, why: `log ${a} + log ${b} − log ${c} = log (${a} × ${b} ÷ ${c}) = log ${10 ** k} = ${k}.`, ...num(r, k, [k + 1, k - 1, 2 * k, k + 2]) };
      }],
      [3, () => {
        const b = r.pick([2, 3]), n = r.int(20, 150), lg = b === 2 ? 0.3010 : 0.4771, d = Math.floor(n * Math.log10(b)) + 1;
        if (Math.floor(n * lg) + 1 !== d) return {};
        return { q: `Given log ${b} = ${lg.toFixed(4)}, how many digits does ${sp(b, n)} have?`, why: `log ${sp(b, n)} = ${n} × ${lg.toFixed(4)} = ${(n * lg).toFixed(4)}. The characteristic is ${d - 1}, so the number has ${d} digits.`, ...num(r, d, [d - 1, d + 1, Math.round(n * lg) === d ? d + 2 : Math.round(n * lg), n]) };
      }],
      [3, () => {
        const p = r.int(2, 9), q = r.int(2, 9); if (p === q) return {};
        return { q: `If log<sub>a</sub> x = ${p} and log<sub>b</sub> x = ${q}, what is log<sub>ab</sub> x?`, why: `1 ÷ log<sub>ab</sub> x = log<sub>x</sub> ab = log<sub>x</sub> a + log<sub>x</sub> b = 1/${p} + 1/${q} = ${fr(p + q, p * q)}. So log<sub>ab</sub> x = ${fr(p * q, p + q)}.`, ...rat(r, [p * q, p + q], [[p + q, 1], [p * q, 1], [p + q, p * q], [p + q, 2]]) };
      }]
    ]),
    lineq: (r, lv) => T(r, lv, [
      [1, () => {
        const x = r.int(-10, 20), b = r.int(2, 6), d = r.int(2, 6), k1 = r.int(-5, 8), k2 = r.int(-5, 8), a = x - b * k1, c = d * k2 - x; if (b === d) return {};
        return { q: `Solve for x: (${lin(1, -a)}) ÷ ${b} + (${lin(1, c)}) ÷ ${d} = ${N(k1 + k2)}`, why: `Multiply by ${lcm(b, d)} and collect terms: x = ${N(x)}. Check: (${N(x)} ${a < 0 ? '+' : '−'} ${Math.abs(a)}) ÷ ${b} = ${N(k1)} and (${N(x)} ${c < 0 ? '−' : '+'} ${Math.abs(c)}) ÷ ${d} = ${N(k2)}, which add to ${N(k1 + k2)}.`, ...num(r, x, [x + 1, -x, 2 * x, x - 2, (b * d * (k1 + k2) + a - c) / (b + d)].filter(Number.isInteger), N, true) };
      }],
      [1, () => {
        const x = r.int(-6, 9), y = r.int(-6, 9), [a1, b1, a2, b2] = Array.from({ length: 4 }, () => r.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7])), k = r.int(0, lv > 1 ? 4 : 2);
        if (a1 * b2 === a2 * b1 || x === y) return {};
        const v = [x, y, x + y, x - y, x * y], nm = ['x', 'y', 'x + y', 'x − y', 'xy'];
        return { q: `If ${expr([[a1, 'x'], [b1, 'y']])} = ${N(a1 * x + b1 * y)} and ${expr([[a2, 'x'], [b2, 'y']])} = ${N(a2 * x + b2 * y)}, what is ${nm[k]}?`, why: `Eliminate one variable (multiply and subtract): x = ${N(x)}, y = ${N(y)}. So ${nm[k]} = ${N(v[k])}.`, ...num(r, v[k], [...v, y - x, -v[k]], N, true) };
      }],
      [2, () => {
        const n = r.int(2, 12), d = r.int(n + 2, 21), a = r.int(1, 6), b = r.int(1, 6); if (gcd(n, d) !== 1 || d - b <= n) return {};
        const f1 = red(n + a, d), f2 = red(n, d - b); if (f1[0] * f2[1] === f2[0] * f1[1]) return {};
        return { q: `A fraction becomes ${fr(...f1)} when ${a} is added to its numerator, and ${fr(...f2)} when ${b} is subtracted from its denominator. What is the fraction?`, why: `Let it be x/y: (x + ${a})/y = ${fr(...f1)} and x/(y − ${b}) = ${fr(...f2)}. Solving these two linear equations gives x = ${n}, y = ${d}.`, ...choose(r, [n + '/' + d, `<sup>${n}</sup>&frasl;<sub>${d}</sub>`], [[n + a, d], [n, d - b], [n + 1, d], [n, d + 1], [n - 1, d], [d - n, d]].filter(([p, q]) => p > 0 && p < q && gcd(p, q) === 1).map(([p, q]) => [p + '/' + q, `<sup>${p}</sup>&frasl;<sub>${q}</sub>`])) || {} };
      }],
      [2, () => {
        const t = r.int(1, 9), uu = r.int(1, 9); if (t === uu) return {};
        const more = uu > t, n = 10 * t + uu;
        return { q: `The sum of the digits of a two-digit number is ${t + uu}. The number formed by reversing the digits is ${9 * Math.abs(t - uu)} ${more ? 'more' : 'less'} than the original number. What is the number?`, why: `Reversing changes a number by 9 × (difference of digits), so the digits differ by ${Math.abs(t - uu)} and add to ${t + uu}: they are ${Math.max(t, uu)} and ${Math.min(t, uu)}. The ${more ? 'units' : 'tens'} digit is larger, so the number is ${n}.`, ...num(r, n, [10 * uu + t, n + 9, 10 * (t + 1) + uu - 1, n - 9].filter(v => v > 9 && v < 100)) };
      }],
      [2, () => {
        const a1 = r.int(1, 6), a2 = r.int(2, 8), b2 = r.pick([-9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 7, 9]), c1 = r.int(1, 15), c2 = r.int(1, 15); if (a1 === a2 || c1 * a2 === c2 * a1) return {};
        return { q: `For what value of k does the pair of equations ${a1 === 1 ? '' : a1}x + ky = ${c1} and ${expr([[a2, 'x'], [b2, 'y']])} = ${c2} have no solution?`, why: `No solution when the lines are parallel: ${a1}/${a2} = k/${b2 < 0 ? `(${N(b2)})` : b2}, with the constants not in the same ratio. So k = ${fr(a1 * b2, a2)}.`, ...rat(r, [a1 * b2, a2], [[a2 * b2, a1], [-a1 * b2, a2], [a1, a2 * b2], [b2, 1]], undefined, true) };
      }],
      [2, () => {
        const a = r.int(1, 6), b = r.int(1, 7), m = r.int(2, 4), k = r.int(-4, 8), c = r.int(1, 9), s = r.int(1, 3); if (a === b) return {};
        const p = m * a - k, q = m * b - k, t = m * c - s * k;
        return { q: `For what value of k do the equations ${expr([[a, 'x'], [b, 'y']])} = ${c} and (${lin(1, p, 'k')})x + (${lin(1, q, 'k')})y = ${lin(s, t, 'k')} have infinitely many solutions?`, why: `The second equation must be a multiple of the first: (k ${p < 0 ? '−' : '+'} ${Math.abs(p)})/${a} = (k ${q < 0 ? '−' : '+'} ${Math.abs(q)})/${b}, so k = ${N(k)}; then every ratio equals ${m}.`, ...num(r, k, [k + 1, -k, k - 2, m, k + 3].filter(v => v !== k), N, true) };
      }],
      [3, () => {
        const p = r.int(5, 40) * 5, n = r.int(5, 40) * 5, a = r.int(2, 6), b = r.int(1, a - 1), k = r.int(0, 2); if (p === n) return {};
        const X = a * p + b * n, Y = b * p + a * n, v = [p + n, p, n][k];
        return { q: `${a} pens and ${b} notebook${b > 1 ? 's' : ''} cost ₹${X}, while ${b} pen${b > 1 ? 's' : ''} and ${a} notebooks cost ₹${Y}. What is the cost of ${['one pen and one notebook', 'one pen', 'one notebook'][k]}?`, why: `Adding: ${a + b}(pen + notebook) = ${X + Y}, so pen + notebook = ₹${p + n}. Subtracting: ${a - b === 1 ? '' : a - b}(pen − notebook) = ${N(X - Y)}, so pen − notebook = ${N(p - n)}. Pen = ₹${p}, notebook = ₹${n}.`, ...num(r, v, [p + n, p, n, (X + Y) / (2 * a), Math.abs(X - Y), p - n].filter(x => clean(x) && x !== v), rs) };
      }],
      [3, () => {
        const F = r.int(5, 40) * 100, v = r.int(10, 60) * 10, d1 = r.int(10, 25), d2 = d1 + r.int(3, 12), askF = r() < .5;
        return { q: `A hostel charges a fixed amount plus a fixed rate per day for food. A student who stays ${d1} days pays ₹${F + v * d1}, and one who stays ${d2} days pays ₹${F + v * d2}. What is ${askF ? 'the fixed charge' : 'the charge per day'}?`, why: `The extra ${d2 - d1} days cost ₹${v * (d2 - d1)}, so the daily charge is ₹${v} and the fixed charge is ${F + v * d1} − ${d1} × ${v} = ₹${F}.`, ...num(r, askF ? F : v, askF ? [F + v, F - v, F + v * (d2 - d1)] : [(F + v * d1) / d1, (F + v * d2) / d2, v * 2, v + 10].filter(clean), rs) };
      }]
    ]),
    quad: (r, lv) => {
      const norm = cs => cs[0] < 0 ? cs.map(c => -c) : cs, E = cs => poly(norm(cs)) + ' = 0';
      return T(r, lv, [
        [1, () => {
          const q1 = lv > 1 ? r.int(1, 3) : 1, q2 = lv > 1 ? r.int(1, 2) : 1, p1 = r.int(-9, 9), p2 = r.int(-9, 9);
          if (!p1 || !p2 || p1 * q2 === p2 * q1 || gcd(p1, q1) !== 1 || gcd(p2, q2) !== 1) return {};
          const show = (u, v) => { const s = [u, v].sort((m, n) => m[0] / m[1] - n[0] / n[1]); return `${fr(...s[0])} and ${fr(...s[1])}`; };
          return { q: `What are the roots of ${E([q1 * q2, -(p1 * q2 + p2 * q1), p1 * p2])}?`, why: `It factorises as (${lin(q1, -p1)})(${lin(q2, -p2)}) = 0, so x = ${fr(p1, q1)} or x = ${fr(p2, q2)}.`, ...tx(r, show([p1, q1], [p2, q2]), [show([-p1, q1], [-p2, q2]), show([q1, p1], [q2, p2]), show([p1, q1], [-p2, q2]), show([-p1, q1], [p2, q2])]) };
        }],
        [1, () => {
          const a = lv > 1 ? r.int(1, 3) : 1, b = r.int(-9, 9), c = r.int(-9, 9), k = r.int(0, lv > 2 ? 4 : 3); if (!b || !c) return {};
          const nm = ['α² + β²', '1/α + 1/β', 'α/β + β/α', '(α − β)²', 'α³ + β³'][k], how = ['(α + β)² − 2αβ', '(α + β) ÷ αβ', '(α² + β²) ÷ αβ', '(α + β)² − 4αβ', '(α + β)³ − 3αβ(α + β)'][k];
          const val = [[b * b - 2 * a * c, a * a], [-b, c], [b * b - 2 * a * c, a * c], [b * b - 4 * a * c, a * a], [3 * a * b * c - b ** 3, a ** 3]][k];
          const wr = [[[b * b + 2 * a * c, a * a], [b * b - a * c, a * a], [b * b, a * a]], [[b, c], [c, b], [-c, b]], [[b * b + 2 * a * c, a * c], [b * b - 2 * a * c, a * a], [b * b, a * c]], [[b * b + 4 * a * c, a * a], [b * b - 2 * a * c, a * a], [4 * a * c - b * b, a * a]], [[-3 * a * b * c - b ** 3, a ** 3], [-(b ** 3), a ** 3], [b ** 3 - 3 * a * b * c, a ** 3]]][k];
          return { q: `If α and β are the roots of ${E([a, b, c])}, what is the value of ${nm}?`, why: `α + β = ${fr(-b, a)} and αβ = ${fr(c, a)}. ${nm} = ${how} = ${fr(...val)}.`, ...rat(r, val, wr, undefined, true) };
        }],
        [2, () => {
          if (r() < .5) {
            const m = r.int(1, 6), n = r.int(1, 6), v = 2 * m * n;
            return { q: `For what values of k does ${expr([[m * m, 'x<sup>2</sup>'], [1, 'kx'], [n * n, '']])} = 0 have equal roots?`, why: `Equal roots need b² = 4ac: k² = 4 × ${m * m} × ${n * n} = ${v * v}, so k = ±${v}.`, ...tx(r, `±${v}`, [`${v} only`, `±${2 * v}`, `±${m * m + n * n}`, `−${v} only`, `±${m * n}`]) };
          }
          const b = r.int(2, 12), c = r.int(1, 9);
          return { q: `For what value of k does kx² − ${b}x + ${c} = 0 have equal roots?`, why: `b² = 4ac: ${b * b} = 4 × k × ${c}, so k = ${fr(b * b, 4 * c)}.`, ...rat(r, [b * b, 4 * c], [[b * b, 2 * c], [4 * c, b * b], [b, 2 * c], [b * b, c]]) };
        }],
        [2, () => {
          const p = r.int(-5, 6), q = r.int(2, 13); if (isSq(q) || p === 0) return {};
          return { q: `Which quadratic equation has the roots ${N(p)} + √${q} and ${N(p)} − √${q}?`, why: `Sum of roots = ${N(2 * p)}, product = ${p * p} − ${q} = ${N(p * p - q)}. So x² − (sum)x + product = 0: ${E([1, -2 * p, p * p - q])}.`, ...tx(r, E([1, -2 * p, p * p - q]), [E([1, 2 * p, p * p - q]), E([1, -2 * p, p * p + q]), E([1, -p, p * p - q]), E([1, 2 * p, q - p * p])]) };
        }],
        [2, () => {
          const a = r.int(1, 4), sq = r() < .25, m = r.int(-5, 5), b0 = r.int(-9, 9), c0 = r.int(-9, 9), [b, c] = sq ? [-2 * a * m, a * m * m] : [b0, c0], D = b * b - 4 * a * c;
          const hard = lv > 2, cls = hard ? (D < 0 ? 3 : D === 0 ? 2 : isSq(D) ? 0 : 1) : (D < 0 ? 2 : D === 0 ? 1 : 0);
          const O = hard ? ['Real, rational and unequal', 'Real, irrational and unequal', 'Real and equal', 'Not real'] : ['Real and unequal', 'Real and equal', 'Not real', 'Cannot be determined'];
          if (!c && !sq) return {};
          return { q: `What is the nature of the roots of ${E([a, b, c])}?`, why: `Discriminant b² − 4ac = ${b * b} ${4 * a * c < 0 ? '+' : '−'} ${Math.abs(4 * a * c)} = ${N(D)}. ${D > 0 ? `Positive${hard ? (isSq(D) ? ' and a perfect square' : ' but not a perfect square') : ''}` : D === 0 ? 'Zero' : 'Negative'}, so the roots are ${O[cls].toLowerCase()}.`, ...tx(r, O[cls], O.filter((_, i) => i !== cls)) };
        }],
        [2, () => {
          const a = r.int(1, 4), m = r.int(-5, 5), k = r.int(-10, 15), mx = lv > 2 && r() < .5, s = mx ? -1 : 1, cs = [s * a, -2 * s * a * m, s * a * m * m + k], atX = r() < .3;
          if (!m) return {};
          return { q: atX ? `For what value of x does ${poly(cs)} take its ${mx ? 'greatest' : 'least'} value?` : `What is the ${mx ? 'maximum' : 'minimum'} value of ${poly(cs)}?`, why: `${poly(cs)} = ${mx ? '−' : ''}${a === 1 ? '' : a}(${lin(1, -m)})² ${k < 0 ? '−' : '+'} ${Math.abs(k)}. The square is least at x = ${N(m)}, so the ${mx ? 'maximum' : 'minimum'} value is ${N(k)}.`, ...num(r, atX ? m : k, atX ? [-m, 2 * m, k, m + 1] : [cs[2], -k, k + a, m, k - m * m], N, true) };
        }],
        [3, () => {
          const m = r.int(2, 4), al = r.int(1, 6), c = m * al * al, k = (m + 1) * al;
          return { q: `The roots of x² − kx + ${c} = 0 are positive and one root is ${m} times the other. What is k?`, why: `Let the roots be a and ${m}a: ${m}a² = ${c}, so a = ${al}. Then k = a + ${m}a = ${k}.`, ...num(r, k, [m * al, al, c / (m + 1), 2 * k, k + 1].filter(Number.isInteger)) };
        }],
        [3, () => {
          const a = r.int(-7, 8), b = r.int(-9, 9), sq = r() < .5; if (!a || !b) return {};
          if (sq) return { q: `If α and β are the roots of ${E([1, -a, b])}, which equation has the roots α² and β²?`, why: `α² + β² = (α + β)² − 2αβ = ${a * a} ${b < 0 ? '+' : '−'} ${Math.abs(2 * b)} = ${N(a * a - 2 * b)} and α²β² = ${b * b}. So ${E([1, -(a * a - 2 * b), b * b])}.`, ...tx(r, E([1, -(a * a - 2 * b), b * b]), [E([1, -(a * a + 2 * b), b * b]), E([1, -a * a, b * b]), E([1, a * a - 2 * b, b * b]), E([1, -(a * a - 2 * b), 2 * b])]) };
          return { q: `If α and β are the roots of ${E([1, -a, b])}, which equation has the roots 1/α and 1/β?`, why: `Sum 1/α + 1/β = ${fr(a, b)} and product 1/(αβ) = ${fr(1, b)}; multiplying through by ${N(b)}: ${E([b, -a, 1])}.`, ...tx(r, E([b, -a, 1]), [E([b, a, 1]), E([1, -b, a]), E([b, -1, a]), E([a, -b, 1])]) };
        }]
      ]);
    },
    poly: (r, lv) => T(r, lv, [
      [1, () => {
        const cs = [r.int(1, 2), r.int(-6, 6), r.int(-9, 9), r.int(-12, 12)], a = r.pick([-3, -2, -1, 1, 2, 3]), P = x => cs.reduce((t, c) => t * x + c, 0);
        return { q: `What is the remainder when ${poly(cs)} is divided by ${lin(1, -a)}?`, why: `By the remainder theorem it is p(${N(a)}) = ${N(P(a))}.`, ...num(r, P(a), [P(-a), P(1), cs[3], P(a) + a, -P(a)], N, true) };
      }],
      [1, () => {
        const a = r.pick([-3, -2, -1, 1, 2, 3]), b = r.int(-6, 6), c = r.int(-9, 9), d = r.int(-12, 12), at = r.int(0, 1);
        const k = at ? -(a ** 3 + b * a * a + c * a) : -(a ** 3 + b * a * a + d) / a; if (!Number.isInteger(k)) return {};
        const show = expr([[1, 'x<sup>3</sup>'], [b, 'x<sup>2</sup>'], ...(at ? [[c, 'x'], [1, 'k']] : [[1, 'kx'], [d, '']])]);
        const kk = s => at ? -(s ** 3 + b * s * s + c * s) : -(s ** 3 + b * s * s + d) / s;
        return { q: `If ${lin(1, -a)} is a factor of ${show}, what is the value of k?`, why: `Put x = ${N(a)} and set the result to zero: ${at ? `${N(a ** 3 + b * a * a + c * a)} + k = 0` : `${N(a ** 3 + b * a * a + d)} + ${N(a)}k = 0`}, so k = ${N(k)}.`, ...num(r, k, [kk(-a), -k, k + a, k - 1].filter(Number.isInteger), N, true) };
      }],
      [2, () => {
        const u = r.pick([-2, -1, 1, 2, 3]), v = r.pick([-3, -2, -1, 1, 2]), A = r.int(-6, 6), B = r.int(-9, 9); if (u === v) return {};
        const C = -(u ** 3 + A * u * u + B * u), R = v ** 3 + A * v * v + B * v + C, askA = r() < .5;
        return { q: `${lin(1, -u)} is a factor of x³ + ax² + bx ${C < 0 ? '−' : '+'} ${Math.abs(C)}, and the remainder on dividing it by ${lin(1, -v)} is ${N(R)}. What is the value of ${askA ? 'a' : 'b'}?`, why: `p(${N(u)}) = 0 and p(${N(v)}) = ${N(R)} give two linear equations in a and b. Solving: a = ${N(A)}, b = ${N(B)}.`, ...num(r, askA ? A : B, [askA ? B : A, -(askA ? A : B), A + B, A - B, (askA ? A : B) + 1], N, true) };
      }],
      [2, () => {
        const [a, b, c] = r.sample([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6], 3), H = r() < .5, p1 = poly([1, -(a + b), a * b]), p2 = poly([1, -(a + c), a * c]), f = x => `(${lin(1, -x)})`;
        return { q: `What is the ${H ? 'HCF' : 'LCM'} of ${p1} and ${p2}?`, why: `${p1} = ${f(a)}${f(b)} and ${p2} = ${f(a)}${f(c)}. ${H ? `The common factor is ${lin(1, -a)}.` : `LCM = ${f(a)}${f(b)}${f(c)}.`}`, ...(H ? tx(r, lin(1, -a), [lin(1, a), lin(1, -b), lin(1, -c), `${f(b)}${f(c)}`]) : tx(r, f(a) + f(b) + f(c), [f(a) + f(b), f(-a) + f(b) + f(c), f(a) + f(a) + f(b) + f(c), f(a) + f(-b) + f(-c)])) };
      }],
      [2, () => {
        const rs3 = r.sample([-4, -3, -2, -1, 1, 2, 3, 4, 5], 3), [p, q, s] = rs3, e1 = p + q + s, e2 = p * q + q * s + s * p, e3 = p * q * s, k = r.int(0, lv > 2 ? 3 : 2);
        const cs = [1, -e1, e2, -e3], nm = ['α + β + γ', 'αβ + βγ + γα', 'αβγ', '1/α + 1/β + 1/γ'][k], val = [[e1, 1], [e2, 1], [e3, 1], [e2, e3]][k];
        return { q: `If α, β and γ are the zeroes of ${poly(cs)}, what is ${nm}?`, why: `For x³ + bx² + cx + d: α + β + γ = −b = ${N(e1)}, αβ + βγ + γα = c = ${N(e2)}, αβγ = −d = ${N(e3)}.${k === 3 ? ` So 1/α + 1/β + 1/γ = ${N(e2)}/${N(e3)} = ${fr(e2, e3)}.` : ''}`, ...rat(r, val, [[-val[0], val[1]], [e1, 1], [e2, 1], [e3, 1], [-e2, e3], [e3, e2]].filter(w => w[0] * val[1] !== w[1] * val[0]), undefined, true) };
      }],
      [3, () => {
        const cs = [1, r.int(-5, 5), r.int(-9, 9), r.int(-9, 9)], [u, v] = r.sample([-2, -1, 1, 2, 3], 2), P = x => cs.reduce((t, c) => t * x + c, 0);
        const m = (P(u) - P(v)) / (u - v), c = P(u) - m * u; if (!Number.isInteger(m) || !m) return {};
        return { q: `What is the remainder when ${poly(cs)} is divided by (${lin(1, -u)})(${lin(1, -v)})?`, why: `The remainder is linear, mx + c, with p(${N(u)}) = ${N(P(u))} and p(${N(v)}) = ${N(P(v))}. So ${N(u)}m + c = ${N(P(u))} and ${N(v)}m + c = ${N(P(v))}, giving ${lin(m, c)}.`, ...tx(r, lin(m, c), [lin(c, m), lin(-m, c), lin(m, -c), lin(m, c + m), String(N(P(u)))].filter(x => x !== lin(m, c))) };
      }]
    ]),
    identity: (r, lv) => T(r, lv, [
      [1, () => {
        const a = r.int(2, 7), k = r.int(0, lv), minus = r() < .3;
        if (minus) { const v = [a * a + 2, a ** 4 + 4 * a * a + 2, a ** 3 + 3 * a, a * a + 2][k]; return { q: `If x − 1/x = ${a}, what is ${['x² + 1/x²', 'x⁴ + 1/x⁴', 'x³ − 1/x³', 'x² + 1/x²'][k]}?`, why: ['x² + 1/x² = (x − 1/x)² + 2', 'x² + 1/x² = a² + 2, then x⁴ + 1/x⁴ = (x² + 1/x²)² − 2', 'x³ − 1/x³ = (x − 1/x)³ + 3(x − 1/x)', 'x² + 1/x² = (x − 1/x)² + 2'][k] + ` = ${v}.`, ...num(r, v, [a * a - 2, a * a, a ** 3 - 3 * a, (a * a + 2) ** 2, a ** 3, v - 4]) }; }
        const v = [a * a - 2, a ** 3 - 3 * a, (a * a - 2) ** 2 - 2, a * a - 2][k];
        return { q: `If x + 1/x = ${a}, what is ${['x² + 1/x²', 'x³ + 1/x³', 'x⁴ + 1/x⁴', 'x² + 1/x²'][k]}?`, why: ['x² + 1/x² = (x + 1/x)² − 2', 'x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x)', 'x² + 1/x² = a² − 2, then x⁴ + 1/x⁴ = (x² + 1/x²)² − 2', 'x² + 1/x² = (x + 1/x)² − 2'][k] + ` = ${v}.`, ...num(r, v, [a * a, a * a + 2, a ** 3, a ** 3 - a, (a * a - 2) ** 2, a ** 3 + 3 * a]) };
      }],
      [1, () => {
        const s = r.int(3, 15), p = r.int(1, 30), k = r.int(0, lv > 1 ? 3 : 1);
        const nm = ['a² + b²', '(a − b)²', 'a³ + b³', 'a² + b² + ab'][k], v = [s * s - 2 * p, s * s - 4 * p, s ** 3 - 3 * p * s, s * s - p][k];
        return { q: `If a + b = ${s} and ab = ${p}, what is ${nm}?`, why: `${nm} = ${['(a + b)² − 2ab', '(a + b)² − 4ab', '(a + b)³ − 3ab(a + b)', '(a + b)² − ab'][k]} = ${N(v)}.`, ...num(r, v, [s * s + 2 * p, s * s - 2 * p, s * s - 4 * p, s ** 3 - p * s, s ** 3, s * s - p].filter(x => x !== v), N, true) };
      }],
      [2, () => {
        const y = r.int(3, 30), z = r.int(3, 30), x = y + z, v = 3 * x * y * z;
        return { q: `What is the value of ${x}³ − ${y}³ − ${z}³?`, why: `${x} − ${y} − ${z} = 0, and when a + b + c = 0, a³ + b³ + c³ = 3abc. So the value is 3 × ${x} × ${y} × ${z} = ${v}.`, ...num(r, v, [x * y * z, 0, 3 * (x - y - z) + v / 3, v / 3 * 2, x ** 3 - y ** 3]) };
      }],
      [2, () => {
        const s = r.int(4, 20), q = r.int(5, 60), sq = s * s - 2 * q; if (sq <= 0) return {};
        if (r() < .5) return { q: `If a + b + c = ${s} and ab + bc + ca = ${q}, what is a² + b² + c²?`, why: `(a + b + c)² = a² + b² + c² + 2(ab + bc + ca), so a² + b² + c² = ${s * s} − ${2 * q} = ${sq}.`, ...num(r, sq, [s * s - q, s * s + 2 * q, s * s, sq / 2]) };
        return { q: `If a + b + c = ${s} and a² + b² + c² = ${sq}, what is ab + bc + ca?`, why: `ab + bc + ca = [(a + b + c)² − (a² + b² + c²)] ÷ 2 = (${s * s} − ${sq}) ÷ 2 = ${q}.`, ...num(r, q, [s * s - sq, (s * s + sq) / 2, q / 2, sq - s * s].filter(Number.isInteger), N, true) };
      }],
      [2, () => {
        const a = r.int(2, 6), b = a * a - 1, k = r.int(0, lv > 2 ? 2 : 1), t = 2 * a, v = [t, t * t - 2, t ** 3 - 3 * t][k];
        return { q: `If x = ${a} + ${sr(b)}, what is the value of ${['x + 1/x', 'x² + 1/x²', 'x³ + 1/x³'][k]}?`, why: `(${a} + ${sr(b)})(${a} − ${sr(b)}) = ${a * a} − ${b} = 1, so 1/x = ${a} − ${sr(b)} and x + 1/x = ${t}.${k ? ` Then ${['', 'x² + 1/x² = t² − 2', 'x³ + 1/x³ = t³ − 3t'][k]} = ${v}.` : ''}`, ...num(r, v, [t, t * t - 2, t ** 3 - 3 * t, t * t, 2 * b, t * t + 2].filter(x => x !== v)) };
      }],
      [3, () => {
        const s = r.int(3, 6), s2 = s * s - 2, s3 = s ** 3 - 3 * s, k = r.int(0, 1), v = k ? s2 * s3 - s : s2 * s2 - 2;
        return { q: `If x² − ${s}x + 1 = 0, what is ${k ? 'x⁵ + 1/x⁵' : 'x⁴ + 1/x⁴'}?`, why: `Divide by x: x + 1/x = ${s}. Then x² + 1/x² = ${s2}, x³ + 1/x³ = ${s3}${k ? `, and x⁵ + 1/x⁵ = (x² + 1/x²)(x³ + 1/x³) − (x + 1/x) = ${v}` : `, and x⁴ + 1/x⁴ = (x² + 1/x²)² − 2 = ${v}`}.`, ...num(r, v, [s2 * s3, s2 * s2, s ** k + 3, v + s, s2 * s3 + s].filter(x => x !== v)) };
      }],
      [3, () => {
        const m = r.int(1, 9), n = r.int(1, 9), v = (m * m + n * n + (m + n) ** 2) / 2;
        return { q: `If a − b = ${m} and b − c = ${n}, what is a² + b² + c² − ab − bc − ca?`, why: `It equals ½[(a − b)² + (b − c)² + (c − a)²] = ½[${m * m} + ${n * n} + ${(m + n) ** 2}] = ${v}.`, ...num(r, v, [m * m + n * n, (m * m + n * n) / 2, m * m + n * n + (m + n) ** 2, m * n + m * m + n * n + 1].filter(x => clean(x) && x !== v)) };
      }],
      [2, () => {
        const a = r.int(60, 160), b = r.int(40, 140), c = r.int(20, 120); if (a === b || b === c || a === c) return {};
        return { q: `What is the value of (${a}³ + ${b}³ + ${c}³ − 3 × ${a} × ${b} × ${c}) ÷ (${a}² + ${b}² + ${c}² − ${a} × ${b} − ${b} × ${c} − ${c} × ${a})?`, why: `a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca), so the value is a + b + c = ${a + b + c}.`, ...num(r, a + b + c, [a + b - c, a * b * c / 1000, 3 * (a + b + c), (a + b + c) / 3].filter(clean)) };
      }]
    ]),
    ineq: (r, lv) => {
      const S = (op, k) => `x ${op} ${N(k)}`;
      return T(r, lv, [
        [1, () => {
          const k = r.int(-6, 9), a = r.int(2, 9), c = r.int(1, 9), flip = lv > 1 && r() < .5, A = flip ? c : a, C = flip ? a : c, b = r.int(-15, 15), d = (A - C) * k + b, op = r.pick(['<', '>', '≤', '≥']);
          if (A === C) return {};
          const rev = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }, ans = A > C ? op : rev[op];
          return { q: `Solve: ${lin(A, b)} ${op} ${lin(C, d)}`, why: `Collect x on the left: ${lin(A - C, 0)} ${op} ${N(d - b)}. ${A > C ? `Divide by ${A - C}` : `Divide by ${N(A - C)}, which reverses the sign`}: ${S(ans, k)}.`, ...tx(r, S(ans, k), [S(rev[ans], k), S(ans, -k), S(rev[ans], -k), S(ans === '<' ? '≤' : ans === '>' ? '≥' : ans === '≤' ? '<' : '>', k)].filter(x => x !== S(ans, k))) };
        }],
        [2, () => {
          const p = r.int(2, 5), q = r.int(-8, 8), lo = r.int(-20, 5), hi = lo + r.int(8, 30), incl = r() < .5;
          const xs = []; for (let x = -100; x <= 100; x++) { const v = p * x + q; if (v >= lo && (incl ? v <= hi : v < hi)) xs.push(x); }
          if (!xs.length) return {};
          return { q: `How many integers x satisfy ${N(lo)} ≤ ${lin(p, q)} ${incl ? '≤' : '<'} ${N(hi)}?`, why: `${q ? `${q > 0 ? 'Subtract' : 'Add'} ${Math.abs(q)} and divide` : 'Divide'} by ${p}: ${fr(lo - q, p)} ≤ x ${incl ? '≤' : '<'} ${fr(hi - q, p)}. The integers are ${N(xs[0])} to ${N(xs.at(-1))}: ${xs.length} of them.`, ...num(r, xs.length, [xs.length + 1, xs.length - 1, hi - lo, Math.floor((hi - lo) / p)]) };
        }],
        [2, () => {
          const a = r.int(-6, 2), b = a + r.int(2, 9), p = r.int(2, 5), q = r.int(-9, 9), s = r.int(2, 4), t = r.int(-9, 9), ia = r() < .5, ib = r() < .5;
          const show = (x, y, i, j) => `${N(x)} ${i ? '≤' : '<'} x ${j ? '≤' : '<'} ${N(y)}`;
          return { q: `What is the solution of ${lin(p, q)} ${ia ? '≥' : '>'} ${N(p * a + q)} and ${lin(s, t)} ${ib ? '≤' : '<'} ${N(s * b + t)}?`, why: `The first gives x ${ia ? '≥' : '>'} ${N(a)}; the second gives x ${ib ? '≤' : '<'} ${N(b)}. Both together: ${show(a, b, ia, ib)}.`, ...tx(r, show(a, b, ia, ib), [show(a, b, !ia, !ib), show(a, b, ia, !ib), show(a, b, !ia, ib), `x ${ia ? '≤' : '<'} ${N(a)} or x ${ib ? '≥' : '>'} ${N(b)}`, show(-b, -a, ia, ib)]) };
        }],
        [2, () => {
          const a = r.int(-5, 6), b = r.int(2, 9), c = r.int(1, 2), strict = r() < .5, count = r() < .5;
          const lo = (a * 1 - b) / c, hi = (a + b) / c; // |c·x − a| vs b
          const xs = []; for (let x = -60; x <= 60; x++) { const v = Math.abs(c * x - a); if (strict ? v < b : v <= b) xs.push(x); }
          if (count) return { q: `How many integers x satisfy |${lin(c, -a)}| ${strict ? '<' : '≤'} ${b}?`, why: `−${b} ${strict ? '<' : '≤'} ${lin(c, -a)} ${strict ? '<' : '≤'} ${b} gives ${fr(a - b, c)} ${strict ? '<' : '≤'} x ${strict ? '<' : '≤'} ${fr(a + b, c)}: integers ${N(xs[0])} to ${N(xs.at(-1))}, ${xs.length} of them.`, ...num(r, xs.length, [xs.length + 1, xs.length - 1, 2 * b, xs.length + 2]) };
          const sh = (x, y, op) => `${fr(Math.round(x * c), c)} ${op} x ${op} ${fr(Math.round(y * c), c)}`;
          const ans = sh(lo, hi, strict ? '<' : '≤');
          return { q: `What is the solution of |${lin(c, -a)}| ${strict ? '<' : '≤'} ${b}?`, why: `|y| ${strict ? '<' : '≤'} ${b} means −${b} ${strict ? '<' : '≤'} y ${strict ? '<' : '≤'} ${b}. So ${N(a - b)} ${strict ? '<' : '≤'} ${lin(c, 0)} ${strict ? '<' : '≤'} ${N(a + b)}, i.e. ${ans}.`, ...tx(r, ans, [sh(lo, hi, strict ? '≤' : '<'), sh(-hi, -lo, strict ? '<' : '≤'), `x ${strict ? '<' : '≤'} ${fr(a - b, c)} or x ${strict ? '>' : '≥'} ${fr(a + b, c)}`, sh(lo + 1 / c, hi + 1 / c, strict ? '<' : '≤')]) };
        }],
        [3, () => {
          const n = r.int(4, 6), m = r.int(55, 80), sc = Array.from({ length: n - 1 }, () => r.int(40, 95)), need = n * m - sc.reduce((a, b) => a + b, 0);
          if (need < 1 || need > 100) return {};
          return { q: `To qualify, a cadet needs an average of at least ${m} marks in ${n} tests. In the first ${n - 1} tests he scored ${list(sc)}. What is the least he must score in the last test?`, why: `Total needed ≥ ${n} × ${m} = ${n * m}. He has ${n * m - need}, so the last score must be at least ${need}.`, ...num(r, need, [m, need + 1, need - 1, Math.round((n - 1) * m - sc.reduce((a, b) => a + b, 0) + m)].filter(v => v !== need)) };
        }],
        [3, () => {
          const a = r.int(-6, 6), b = r.int(2, 5), c = r.int(-6, 6), d = r.int(2, 7), less = r() < .5; if (b === d) return {};
          // (x − a)/b > (x + c)/d  ⇔  (d − b)x > a d + b c
          const k = (a * d + b * c) / (d - b), up = (d - b > 0) !== less, lst = up ? (Number.isInteger(k) ? k + 1 : Math.floor(k) + 1) : null;
          if (!up) return {};
          return { q: `What is the least integer x that satisfies (${lin(1, -a)})/${b} ${less ? '<' : '>'} (${lin(1, c)})/${d}?`, why: `Multiply by ${b * d}: ${d}(${lin(1, -a)}) ${less ? '<' : '>'} ${b}(${lin(1, c)}), so ${lin(d - b, 0)} ${less ? '<' : '>'} ${N(a * d + b * c)}, which gives x > ${fr(a * d + b * c, d - b)}. The least integer is ${N(lst)}.`, ...num(r, lst, [lst - 1, lst + 1, Math.round(k), -lst].filter(v => v !== lst), N, true) };
        }]
      ]);
    },
    sets: (r, lv) => T(r, lv, [
      [1, () => {
        const ab = r.int(5, 40), a = ab + r.int(5, 60), b = ab + r.int(5, 60), u = a + b - ab, k = r.int(0, 2);
        const ask = [['n(A ∪ B)', u, `n(A) = ${a}, n(B) = ${b} and n(A ∩ B) = ${ab}`], ['n(A ∩ B)', ab, `n(A) = ${a}, n(B) = ${b} and n(A ∪ B) = ${u}`], ['n(B)', b, `n(A) = ${a}, n(A ∪ B) = ${u} and n(A ∩ B) = ${ab}`]][k];
        return { q: `If ${ask[2]}, what is ${ask[0]}?`, why: `n(A ∪ B) = n(A) + n(B) − n(A ∩ B): ${u} = ${a} + ${b} − ${ab}. So ${ask[0]} = ${ask[1]}.`, ...num(r, ask[1], [a + b + ab, a + b, u - ab, a - ab, b + ab].filter(v => v !== ask[1])) };
      }],
      [1, () => {
        const both = r.int(5, 30), t = both + r.int(10, 50), c = both + r.int(10, 50), none = r.int(3, 30), N0 = t + c - both + none, only = lv > 1 && r() < .5;
        if (only) return { q: `In a group of ${N0} cadets, ${t} like tea, ${c} like coffee and ${both} like both. How many like exactly one of the two?`, why: `Tea only = ${t - both}, coffee only = ${c - both}; together ${t + c - 2 * both}.`, ...num(r, t + c - 2 * both, [t + c - both, N0 - none, t + c, N0 - t - c + both]) };
        return { q: `In a group of ${N0} cadets, ${t} like tea, ${c} like coffee and ${both} like both. How many like neither?`, why: `Tea or coffee = ${t} + ${c} − ${both} = ${t + c - both}. Neither = ${N0} − ${t + c - both} = ${none}.`, ...num(r, none, [N0 - t - c, N0 - t - c + 2 * both, both, none + both].filter(v => v > 0 && v !== none)) };
      }],
      [2, () => {
        const g = Array.from({ length: 7 }, () => r.int(2, 25)), none = r.int(0, 20), [a, b, c, ab, bc, ca, abc] = g;
        const A = a + ab + ca + abc, B = b + ab + bc + abc, C = c + bc + ca + abc, AB = ab + abc, BC = bc + abc, CA = ca + abc, tot = a + b + c + ab + bc + ca + abc + none, k = r.int(0, 2);
        const facts = `${A} passed in Maths, ${B} in Physics and ${C} in Chemistry; ${AB} passed in Maths and Physics, ${BC} in Physics and Chemistry, ${CA} in Chemistry and Maths`;
        if (k === 0) return { q: `Of ${tot} students, ${facts}, and ${none} failed in all three. How many passed in all three?`, why: `Passed in at least one = ${tot - none} = ${A} + ${B} + ${C} − ${AB} − ${BC} − ${CA} + x, so x = ${abc}.`, ...num(r, abc, [abc + none, tot - none - (A + B + C - AB - BC - CA), A + B + C - AB - BC - CA - tot, abc * 2].filter(v => v > 0 && v !== abc)) };
        const atl = A + B + C - AB - BC - CA + abc;
        if (k === 1) return { q: `Of ${tot} students, ${facts}, and ${abc} passed in all three. How many failed in all three?`, why: `At least one subject = ${A} + ${B} + ${C} − ${AB} − ${BC} − ${CA} + ${abc} = ${atl}. Failed in all = ${tot} − ${atl} = ${none}.`, ...num(r, none, [tot - (A + B + C - AB - BC - CA), tot - atl + abc, tot - A - B - C + AB + BC + CA - 2 * abc, none + abc].filter(v => v >= 0 && v !== none)) };
        return { q: `In a class, ${facts}, and ${abc} passed in all three. How many passed in exactly two subjects?`, why: `Exactly two = (${AB} + ${BC} + ${CA}) − 3 × ${abc} = ${ab + bc + ca}.`, ...num(r, ab + bc + ca, [AB + BC + CA, AB + BC + CA - 2 * abc, AB + BC + CA - abc, ab + bc + ca + abc]) };
      }],
      [2, () => {
        const n = r.int(3, 9), k = r.int(0, 2);
        const v = [2 ** n, 2 ** n - 1, 2 ** n - 2][k];
        return { q: `A set has ${n} elements. How many ${['subsets', 'proper subsets', 'non-empty proper subsets'][k]} does it have?`, why: `A set of n elements has 2<sup>n</sup> = ${2 ** n} subsets; ${['all of them count', 'leave out the set itself', 'leave out the empty set and the set itself'][k]}: ${v}.`, ...num(r, v, [2 ** n, 2 ** n - 1, 2 ** n - 2, n * n, 2 * n].filter(x => x !== v)) };
      }],
      [3, () => {
        const m = r.int(3, 9), p = r.int(1, m - 1), D = 2 ** m - 2 ** p, askA = r() < .5;
        return { q: `Set A has ${D} more subsets than set B. How many elements does ${askA ? 'A' : 'B'} have?`, why: `2<sup>m</sup> − 2<sup>n</sup> = ${D} = ${sp(2, p)} × (${sp(2, m - p)} − 1). The odd part fixes m − n = ${m - p} and the power of 2 fixes n = ${p}, so A has ${m} and B has ${p} elements.`, ...num(r, askA ? m : p, [askA ? p : m, m - p, Math.round(Math.log2(D)), (askA ? m : p) + 1].filter(v => v > 0 && v !== (askA ? m : p))) };
      }],
      [3, () => {
        const N0 = r.int(40, 120), a = r.int(Math.ceil(N0 / 2), N0 - 5), b = r.int(Math.ceil(N0 / 3), N0 - 5), mn = r() < .5, v = mn ? Math.max(0, a + b - N0) : Math.min(a, b);
        if (a + b <= N0 && mn) return {};
        return { q: `In a class of ${N0} cadets, ${a} play hockey and ${b} play football. What is the ${mn ? 'least' : 'greatest'} possible number who play both?`, why: mn ? `Hockey or football can be at most ${N0}, so both ≥ ${a} + ${b} − ${N0} = ${v}.` : `The overlap cannot exceed the smaller group, so at most ${v}.`, ...num(r, v, [a + b - N0, Math.min(a, b), Math.max(a, b), N0 - Math.max(a, b), Math.abs(a - b)].filter(x => x > 0 && x !== v)) };
      }]
    ]),
    suff: (r, lv) => {
      const OPT = ['Statement-I alone is sufficient but Statement-II alone is not', 'Statement-II alone is sufficient but Statement-I alone is not', 'Both statements together are sufficient but neither alone is', 'Neither statement alone nor both together are sufficient'];
      // each builder returns [question, sufficient-alone statement, insufficient statement, pair that works only together, pair that never works, why for each case]
      const ds = (q, solo, weak, both, none, whys) => {
        const ans = r.int(0, 3), [s1, s2] = ans === 0 ? [solo, weak] : ans === 1 ? [weak, solo] : ans === 2 ? both : none;
        return { q: `${q}<br><br><b>Statement-I:</b> ${s1}<br><b>Statement-II:</b> ${s2}<br><br>Which of the following is correct?`, why: whys[Math.max(0, ans - 1)], opts: OPT, keys: OPT, ans };
      };
      return T(r, lv, [
        [1, () => {
          const x = r.int(2, 15), y = r.int(2, 15), a = r.int(2, 5), b = r.int(1, 9), m = r.int(2, 4); if (x === y) return {};
          return ds('What is the value of x?', `${a}x + ${b} = ${a * x + b}`, `x + y = ${x + y}`, [`x + y = ${x + y}`, `x − y = ${N(x - y)}`], [`x + y = ${x + y}`, `${m}x + ${m}y = ${m * (x + y)}`], [`One statement gives x = ${x} directly; x + y alone has many solutions.`, `Neither alone fixes x, but adding x + y = ${x + y} and x − y = ${N(x - y)} gives x = ${x}.`, `The second equation is just ${m} times the first, so x cannot be found.`]);
        }],
        [1, () => {
          const d = r.pick([[2, 3], [3, 4], [2, 5], [3, 5]]), D = d[0] * d[1], big = D * r.int(2, 3);
          return ds(`Is the positive integer n divisible by ${D}?`, `n is divisible by ${big}`, `n is divisible by ${d[0]}`, [`n is divisible by ${d[0]}`, `n is divisible by ${d[1]}`], [`n is divisible by ${d[0]}`, `n is divisible by ${d[0] ** 2}`], [`Divisible by ${big} means divisible by ${D}; divisibility by ${d[0]} alone settles nothing.`, `${d[0]} and ${d[1]} are co-prime, so together they give divisibility by ${D}; alone neither does.`, `Both statements say nothing about the factor ${d[1]}, so the answer can be yes or no.`]);
        }],
        [2, () => {
          const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 30)), P = 3 * r.int(3, 12);
          return ds('What is the area of triangle ABC?', `ABC is equilateral with perimeter ${P} cm`, `∠A = 60°`, [`AB = ${a} cm and BC = ${b} cm`, `∠ABC = 90°`], [`The perimeter of ABC is ${a + b + c} cm`, `AC = ${c} cm`], [`An equilateral triangle with a known perimeter has a fixed side, hence a fixed area; one angle alone fixes nothing.`, `Two sides with the right angle between them give area = ½ × ${a} × ${b} = ${a * b / 2} cm²; neither alone is enough.`, `A perimeter and one side still allow many triangles with different areas.`]);
        }],
        [2, () => {
          const S = r.int(8, 60) * 25, g = r.pick([10, 20, 25]), d = r.pick([10, 15, 20]);
          return ds('What is the cost price of the article?', `It was sold for ₹${S * (100 + g) / 100} at a gain of ${g}%`, `It was sold at a discount of ${d}% on its marked price`, [`It was sold for ₹${S * (100 + g) / 100}`, `The gain was ${g}%`], [`The gain was ${g}%`, `The discount was ${d}% on the marked price`], [`Selling price and gain percent fix the cost price: ${S * (100 + g) / 100} × 100/${100 + g} = ₹${S}. The discount alone gives no amount.`, `Selling price ₹${S * (100 + g) / 100} with a ${g}% gain gives cost ₹${S}; each fact alone is not enough.`, `Both statements are percentages; with no rupee amount the cost cannot be found.`]);
        }],
        [2, () => {
          const v = r.int(10, 25), t1 = r.int(6, 15), P = v * r.int(5, 20), t2 = t1 + P / v, s = v * 3.6;
          return ds('What is the length of the train?', `The train runs at ${N(s)} km/h and passes a pole in ${t1} seconds`, `The train passes a standing man in ${t1} seconds`, [`The train passes a pole in ${t1} seconds`, `It crosses a ${P} m long platform in ${t2} seconds`], [`The train runs at ${N(s)} km/h`, `It crosses another train in ${t1 + 4} seconds`], [`Speed × time for a pole gives the length: ${v} × ${t1} = ${v * t1} m. Time alone, without speed, is not enough.`, `The platform takes ${t2 - t1} s more, so the speed is ${P}/${t2 - t1} = ${v} m/s and the length ${v * t1} m. Neither alone suffices.`, `Crossing another train depends on that train's length and speed, which are unknown.`]);
        }],
        [3, () => {
          const s = r.int(3, 12), p = r.int(1, Math.floor(s * s / 4) - 1); if (p < 1) return {};
          return ds('What is the value of x² + y²?', `(x + y)² = ${s * s} and xy = ${p}`, `x + y = ${s}`, [`x + y = ${s}`, `xy = ${p}`], [`x + y = ${s}`, `x and y are positive`], [`x² + y² = (x + y)² − 2xy = ${s * s} − ${2 * p} = ${s * s - 2 * p}. Statement with only x + y cannot fix it.`, `Together: x² + y² = ${s * s} − ${2 * p} = ${s * s - 2 * p}. Neither alone suffices.`, `Knowing the sum and that both are positive still leaves xy unknown.`]);
        }],
        [3, () => {
          const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 40)), R = c;
          return ds('What is the radius of the circle?', `The area of the circle is ${R * R}π cm²`, `AB is a chord of length ${2 * a} cm`, [`AB is a chord of length ${2 * a} cm`, `AB is ${b} cm from the centre`], [`AB is a chord of length ${2 * a} cm`, `AB is not a diameter`], [`πr² = ${R * R}π gives r = ${R} cm. A chord length alone fits circles of many sizes.`, `Half the chord (${a}) and its distance (${b}) give r = √(${a}² + ${b}²) = ${R} cm. Neither alone is enough.`, `A chord's length with no distance or angle fits infinitely many circles.`]);
        }]
      ]);
    },
    /* ---------- trigonometry ---------- */
    trigval: (r, lv) => T(r, lv, [
      [1, () => {
        const n = lv > 1 ? 3 : 2, ts = [];
        for (let i = 0; i < n; i++) { const f = r.pick(Object.keys(SQ)), th = r.pick(Object.keys(SQ[f]).map(Number).filter(t => lv > 1 || (t && t !== 90))); ts.push([r.pick(lv > 1 ? [1, 2, 3, -1, -2, 4] : [1, 2, 1, 3]), f, th]); }
        if (new Set(ts.map(t => t[1] + t[2])).size < n) return {};
        const sum = g => { let s = [0, 1]; for (const [c, f, th] of ts) { const v = g(f, th); if (!v) return null; s = qa(s, [v[0] * c, v[1]]); } return s; };
        const ans = sum((f, th) => SQ[f][th]), show = ts.map(([c, f, th], i) => `${c < 0 ? (i ? ' − ' : '−') : i ? ' + ' : ''}${Math.abs(c) === 1 ? '' : Math.abs(c) + ' '}${f}²${th}°`).join('');
        return { q: `What is the value of ${show}?`, why: `${ts.map(([c, f, th]) => `${f}²${th}° = ${fr(...SQ[f][th])}`).join(', ')}. So the value is ${fr(...ans)}.`, ...rat(r, ans, [sum((f, th) => SQ[CO[f]][th]), sum((f, th) => SQ[f][th === 30 ? 60 : th === 60 ? 30 : th]), sum((f, th) => SQ[f][th] && [SQ[f][th][0] * 2, SQ[f][th][1]]), [ans[0] + ans[1], 2 * ans[1]]].filter(Boolean), undefined, true) };
      }],
      [1, () => {
        const t = r.pick(TRI.filter(x => x[2] <= 30)), [o, a] = r() < .5 ? [t[0], t[1]] : [t[1], t[0]], h = t[2];
        const R = { sin: [o, h], cos: [a, h], tan: [o, a], cot: [a, o], sec: [h, a], cosec: [h, o] }, given = r.pick(Object.keys(R));
        const E = [['tan θ', (o, a) => [o, a]], ['sec θ + tan θ', (o, a, h) => [h + o, a]], ['cosec θ − cot θ', (o, a, h) => [h - a, o]], ['(sin θ + cos θ) ÷ (sin θ − cos θ)', (o, a) => [o + a, o - a]], ['sin θ cos θ', (o, a, h) => [o * a, h * h]], ['(1 − tan²θ) ÷ (1 + tan²θ)', (o, a, h) => [a * a - o * o, h * h]]].slice(0, lv * 2), [nm, fn] = r.pick(E);
        if (given === 'tan' && nm === 'tan θ') return {};
        const ans = fn(o, a, h);
        return { q: `If ${given} θ = ${fr(...R[given])} and θ is acute, what is the value of ${nm}?`, why: `Draw a right triangle with opposite side ${o}, adjacent side ${a} and hypotenuse ${h} (${o}² + ${a}² = ${h}²). Then ${nm} = ${fr(...ans)}.`, ...rat(r, ans, [fn(a, o, h), [ans[1], ans[0]], [-ans[0], ans[1]], fn(o, a, h + 1)], undefined, true) };
      }],
      [1, () => {
        const deg = r.pick([15, 18, 20, 30, 36, 40, 45, 60, 72, 75, 90, 105, 108, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330]), toRad = r() < .6, pf = ([n, d]) => `${n === 1 ? '' : n}π${d === 1 ? '' : '/' + d}`;
        if (toRad) return { q: `What is ${deg}° in radians?`, why: `Multiply by π/180: ${deg} × π/180 = ${pf(red(deg, 180))}.`, ...tx(r, pf(red(deg, 180)), [pf(red(deg, 90)), pf(red(deg, 360)), pf(red(deg + 30, 180)), pf(red(deg * 2, 180))]) };
        return { q: `What is ${pf(red(deg, 180))} radians in degrees?`, why: `Replace π by 180°: ${pf(red(deg, 180))} = ${deg}°.`, ...num(r, deg, [deg / 2, deg * 2, 180 - deg, deg + 30].filter(v => v > 0 && clean(v)), v => N(v) + '°') };
      }],
      [2, () => {
        const [f, g] = r.pick([['sin', 'cos'], ['tan', 'cot'], ['sec', 'cosec'], ['cos', 'sin']]), A = r.int(5, 25), p = r.int(1, 4), s = r.int(1, 3), q = r.int(-20, 20), t = 90 - q - (p + s) * A, x1 = p * A + q, x2 = s * A + t;
        if (x1 <= 0 || x1 >= 90 || x2 <= 0 || x2 >= 90 || p === s) return {};
        const ang = (k, c) => `${k === 1 ? '' : k}A${c ? ` ${c < 0 ? '−' : '+'} ${Math.abs(c)}°` : ''}`;
        return { q: `If ${f}(${ang(p, q)}) = ${g}(${ang(s, t)}), where both angles are acute, what is A?`, why: `${f} x = ${g} y with x, y acute means x + y = 90°. So ${p + s}A ${q + t < 0 ? '−' : '+'} ${Math.abs(q + t)} = 90 and A = ${A}°.`, ...num(r, A, [(t - q) / (p - s), (180 - q - t) / (p + s), A + 5, (90 - q - t) / Math.max(p, s)].filter(v => v > 0 && clean(v)), v => N(v) + '°') };
      }],
      [2, () => {
        const d = r.pick([1, 2, 3, 5, 6, 9, 10, 15]), from0 = r() < .4, f = r.pick(['sin', 'cos']), first = from0 ? 0 : d, last = from0 ? 90 : 90 - d, n = (last - first) / d + 1;
        return { q: `What is the value of ${f}²${first}° + ${f}²${first + d}° + ${f}²${first + 2 * d}° + … + ${f}²${last}°?`, why: `There are ${n} terms. ${f}²θ + ${f}²(90° − θ) = sin²θ + cos²θ = 1, so the terms pair off${n % 2 ? ', and the middle term ' + f + '²45° = ½' : ''}: total ${fr(n, 2, true)}.`, ...rat(r, [n, 2], [[n, 1], [n - 1, 2], [n + 1, 2], [90 / d, 2]].filter(w => w[0] * 2 !== n * w[1]), (a, b) => fr(a, b, true)) };
      }],
      [3, () => {
        const k = r.int(0, 2);
        if (k === 0) { const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 30)), mx = r() < .5; return { q: `What is the ${mx ? 'maximum' : 'minimum'} value of ${a} sin θ + ${b} cos θ?`, why: `a sin θ + b cos θ lies between −√(a² + b²) and √(a² + b²); here √(${a * a} + ${b * b}) = ${c}. So the ${mx ? 'maximum' : 'minimum'} is ${mx ? c : '−' + c}.`, ...num(r, mx ? c : -c, [mx ? a + b : -(a + b), mx ? -c : c, c * c, mx ? b - a : a - b, 0], N, true) }; }
        const m = r.int(1, 5), n = r.int(1, 5); if (m === n && k === 1) return {};
        if (k === 1) return { q: `What is the minimum value of ${m * m === 1 ? '' : m * m + ' '}tan²θ + ${n * n === 1 ? '' : n * n + ' '}cot²θ?`, why: `By AM ≥ GM, ${m * m} tan²θ + ${n * n} cot²θ ≥ 2√(${m * m} × ${n * n}) = ${2 * m * n}, with equality when tan²θ = ${fr(n, m)}.`, ...num(r, 2 * m * n, [m * m + n * n, m * n, (m + n) ** 2, 2 * (m * m + n * n)].filter(v => v !== 2 * m * n)) };
        return { q: `What is the minimum value of ${m * m === 1 ? '' : m * m + ' '}sec²θ + ${n * n === 1 ? '' : n * n + ' '}cosec²θ?`, why: `= ${m * m + n * n} + ${m * m} tan²θ + ${n * n} cot²θ ≥ ${m * m + n * n} + 2 × ${m * n} = ${(m + n) ** 2}.`, ...num(r, (m + n) ** 2, [m * m + n * n, 2 * m * n, m * m + n * n + m * n, (m + n) ** 2 + 1].filter(v => v !== (m + n) ** 2)) };
      }],
      [2, () => {
        const pin = r.pick([['√3 tan θ = 1', 30], ['2 cos θ = 1', 60], ['tan θ = 1', 45], ['2 sin θ = √3', 60], ['√2 sin θ = 1', 45], ['2 sin θ = 1', 30], ['√3 cot θ = 1', 60], ['sec θ = 2', 60], ['cosec θ = 2', 30]]), th = pin[1];
        const ts = r.sample([['sin', 1], ['cos', 2], ['tan', 1], ['sec', -1], ['cot', 3], ['cosec', 1]], 2).map(([f, c]) => [r.pick([1, 2, 3, -1]) * c, f]);
        const val = ts.reduce((s, [c, f]) => qa(s, [SQ[f][th][0] * c, SQ[f][th][1]]), [0, 1]), alt = th === 30 ? 60 : th === 60 ? 30 : 60;
        const show = ts.map(([c, f], i) => `${c < 0 ? (i ? ' − ' : '−') : i ? ' + ' : ''}${Math.abs(c) === 1 ? '' : Math.abs(c) + ' '}${f}²θ`).join('');
        return { q: `If ${pin[0]} and θ is acute, what is the value of ${show}?`, why: `${pin[0]} gives θ = ${th}°. Then ${ts.map(([, f]) => `${f}²${th}° = ${fr(...SQ[f][th])}`).join(', ')}, so the value is ${fr(...val)}.`, ...rat(r, val, [ts.reduce((s, [c, f]) => qa(s, [SQ[f][alt][0] * c, SQ[f][alt][1]]), [0, 1]), ts.reduce((s, [c, f]) => qa(s, [SQ[CO[f]][th][0] * c, SQ[CO[f]][th][1]]), [0, 1]), [-val[0], val[1]]], undefined, true) };
      }]
    ]),
    trigid: (r, lv) => T(r, lv, [
      [1, () => {
        const [e, a, ...w] = r.pick(lv > 1 ? IDS : IDS.slice(0, 12));
        return { q: `${e} is equal to`, why: `Write everything in sin θ and cos θ and use sin²θ + cos²θ = 1: the expression simplifies to ${a}.`, ...tx(r, a, w) };
      }],
      [1, () => {
        const F = [[A => `sec²${A}° − tan²${A}°`, 1], [A => `cosec²${A}° − cot²${A}°`, 1], [A => `sin ${A}° ÷ cos ${90 - A}°`, 1], [A => `tan ${A}° tan ${90 - A}°`, 1], [A => `sin²${A}° + sin²${90 - A}°`, 1], [A => `cos ${A}° − sin ${90 - A}°`, 0]];
        const ts = r.sample(F, lv > 1 ? 3 : 2).map(([f, v]) => [r.pick([1, 2, 3, -1, -2]), f(r.int(11, 79)), v]), val = ts.reduce((s, t) => s + t[0] * t[2], 0);
        const show = ts.map(([c, e], i) => `${c < 0 ? (i ? ' − ' : '−') : i ? ' + ' : ''}${Math.abs(c) === 1 ? '' : Math.abs(c)}(${e})`).join('');
        return { q: `What is the value of ${show}?`, why: `Each bracket is a standard identity or a complementary pair: ${ts.map(t => t[2]).join(', ')} in order. So the value is ${N(val)}.`, ...num(r, val, [ts.reduce((s, t) => s + Math.abs(t[0]) * t[2], 0), val + 1, val - 1, 0, -val].filter(v => v !== val), N, true) };
      }],
      [2, () => {
        const k = r.int(0, 3), p = r.int(2, 7);
        if (k === 0) return { q: `If tan θ + cot θ = ${p}, what is tan²θ + cot²θ?`, why: `Square: tan²θ + cot²θ + 2 = ${p * p}, so tan²θ + cot²θ = ${p * p - 2}.`, ...num(r, p * p - 2, [p * p, p * p + 2, p * p - 1, 2 * p]) };
        if (k === 1) return { q: `If tan θ + cot θ = ${p}, what is sin θ cos θ?`, why: `tan θ + cot θ = (sin²θ + cos²θ) ÷ (sin θ cos θ) = 1 ÷ (sin θ cos θ). So sin θ cos θ = ${fr(1, p)}.`, ...rat(r, [1, p], [[p, 1], [2, p], [1, 2 * p], [p, 2]]) };
        if (k === 2) return { q: `If sec θ + tan θ = ${p}, what is sec θ − tan θ?`, why: `(sec θ + tan θ)(sec θ − tan θ) = sec²θ − tan²θ = 1, so sec θ − tan θ = ${fr(1, p)}.`, ...rat(r, [1, p], [[p - 1, 1], [p, 2], [-1, p], [p * p - 1, p]], undefined, true) };
        return { q: `If cosec θ + cot θ = ${p}, what is cos θ?`, why: `cosec θ − cot θ = ${fr(1, p)}. Subtracting, 2 cot θ = ${p} − ${fr(1, p)}; adding, 2 cosec θ = ${p} + ${fr(1, p)}. So cos θ = cot θ ÷ cosec θ = ${fr(p * p - 1, p * p + 1)}.`, ...rat(r, [p * p - 1, p * p + 1], [[2 * p, p * p + 1], [p * p + 1, p * p - 1], [p * p - 1, 2 * p], [p - 1, p + 1]]) };
      }],
      [2, () => {
        const p = r.int(1, 9), q = r.int(1, 9), a = r.int(1, 7), b = r.int(1, 7), c = r.int(1, 7), d = r.int(1, 7); if (gcd(p, q) !== 1 || p === q || c * p + d * q === 0) return {};
        const ans = [a * p - b * q, c * p + d * q];
        const tt = (k, v) => (k === 1 ? '' : k + ' ') + v;
        return { q: `If ${tt(q, 'tan θ')} = ${p}, what is (${tt(a, 'sin θ')} − ${tt(b, 'cos θ')}) ÷ (${tt(c, 'sin θ')} + ${tt(d, 'cos θ')})?`, why: `Divide top and bottom by cos θ: (${tt(a, 'tan θ')} − ${b}) ÷ (${tt(c, 'tan θ')} + ${d}) with tan θ = ${fr(p, q)}, which gives ${fr(...ans)}.`, ...rat(r, ans, [[a * q - b * p, c * q + d * p], [a * p + b * q, c * p + d * q], [a * p - b * q, c * p - d * q], [a - b, c + d]].filter(w => w[1]), undefined, true) };
      }],
      [3, () => {
        const [g, ans, ...w] = r.pick([['x = a cos θ and y = b sin θ', 'x²/a² + y²/b² = 1', 'x²/a² − y²/b² = 1', 'x² + y² = a² + b²', 'x²/b² + y²/a² = 1'], ['x = a sec θ and y = b tan θ', 'x²/a² − y²/b² = 1', 'x²/a² + y²/b² = 1', 'y²/b² − x²/a² = 1', 'x² − y² = a² − b²'], ['x = a cosec θ and y = b cot θ', 'x²/a² − y²/b² = 1', 'x²/a² + y²/b² = 1', 'y²/b² − x²/a² = 1', 'x²/b² − y²/a² = 1'], ['x = sec θ + tan θ and y = sec θ − tan θ', 'xy = 1', 'x + y = 1', 'x² − y² = 1', 'x² + y² = 2'], ['x = a sin θ + b cos θ and y = a cos θ − b sin θ', 'x² + y² = a² + b²', 'x² − y² = a² − b²', 'x² + y² = (a + b)²', 'xy = ab'], ['x = cosec θ − sin θ and y = sec θ − cos θ', 'x²y²(x² + y² + 3) = 1', 'x²y²(x² + y²) = 1', 'x² + y² = 1', 'xy(x² + y² + 3) = 1']]);
        const a = r.int(2, 9), b = r.int(2, 9), sub = s => a === b ? s : s.replace(/\(a \+ b\)²/g, (a + b) ** 2).replace(/a² \+ b²/g, a * a + b * b).replace(/a² − b²/g, N(a * a - b * b)).replace(/a²/g, a * a).replace(/b²/g, b * b).replace(/ab/g, a * b).replace(/\ba\b/g, a).replace(/\bb\b/g, b);
        const nums = a !== b && !/sec θ \+|cosec θ −/.test(g);
        return { q: `Eliminate θ: if ${nums ? sub(g) : g}, which relation holds?`, why: `Use sin²θ + cos²θ = 1 (or sec²θ − tan²θ = 1, cosec²θ − cot²θ = 1): ${nums ? sub(ans) : ans}.`, ...tx(r, nums ? sub(ans) : ans, w.map(x => nums ? sub(x) : x)) };
      }]
    ]),
    heights: (r, lv) => {
      const m = u('m');
      return T(r, lv, [
        [1, () => {
          const th = r.pick([30, 45, 60]), d = 3 * r.int(3, 30), up = r() < .5;
          const tanv = { 30: [0, 1 / 3], 45: [1, 0], 60: [0, 1] }, cot = { 30: [0, 1], 45: [1, 0], 60: [0, 1 / 3] };
          const v = (up ? tanv : cot)[th].map(x => x * d), others = [30, 45, 60].filter(t => t !== th).map(t => (up ? tanv : cot)[t].map(x => x * d));
          return { q: up ? `From a point on the ground ${d} m from the foot of a tower, the angle of elevation of its top is ${th}°. How tall is the tower?` : `A tower is ${d} m tall. The angle of elevation of its top from a point P on the ground is ${th}°. How far is P from the foot of the tower?`, why: `${up ? `height = distance × tan ${th}°` : `distance = height × cot ${th}°`} = ${surd(...v)} m.`, ...tx(r, surd(...v) + ' m', [...others.map(o => surd(...o) + ' m'), surd(v[0] * 2, v[1] * 2) + ' m', surd(d, 0) + ' m'].filter(x => x !== surd(...v) + ' m')) };
        }],
        [1, () => {
          const th = r.pick([30, 45, 60]), L = 2 * r.int(3, 30), kite = r() < .5, s2 = th === 45;
          const sinv = { 30: [L / 2, 0], 60: [0, L / 2], 45: [0, L / 2] }, cosv = { 30: [0, L / 2], 60: [L / 2, 0], 45: [0, L / 2] }, v = (kite ? sinv : cosv)[th], k = s2 ? 2 : 3;
          return { q: kite ? `A kite is flying on a string ${L} m long, making an angle of ${th}° with the level ground. How high is the kite (assume the string is straight)?` : `A ladder ${L} m long leans against a wall, making an angle of ${th}° with the ground. How far is its foot from the wall?`, why: `${kite ? `height = string × sin ${th}°` : `distance = ladder × cos ${th}°`} = ${surd(v[0], v[1], k)} m.`, ...tx(r, surd(v[0], v[1], k) + ' m', [surd(v[1], v[0], k) + ' m', surd(L, 0) + ' m', surd(0, L, k) + ' m', surd(L / 2 + 1, 0) + ' m'].filter(x => x !== surd(v[0], v[1], k) + ' m')) };
        }],
        [2, () => {
          const [al, be] = r.pick([[30, 60], [30, 45], [45, 60]]), d = 2 * r.int(5, 40), H = { '30,60': [0, d / 2], '30,45': [d / 2, d / 2], '45,60': [3 * d / 2, d / 2] }, v = H[al + ',' + be];
          return { q: `The angle of elevation of the top of a tower from a point on the ground is ${al}°. On walking ${d} m towards the tower, it becomes ${be}°. What is the height of the tower?`, why: `Let the height be h: h cot ${al}° − h cot ${be}° = ${d}. Solving gives h = ${surd(...v)} m.`, ...tx(r, surd(...v) + ' m', [...Object.values(H).map(x => surd(...x) + ' m'), surd(0, d) + ' m', surd(d, 0) + ' m'].filter(x => x !== surd(...v) + ' m')) };
        }],
        [2, () => {
          const k = r.int(0, 2), [rel, ang] = [['the length of its shadow is √3 times its height', 30], ['its height is √3 times the length of its shadow', 60], ['its shadow is as long as the pole itself', 45]][k];
          return { q: `At a certain time, a pole stands on level ground and ${rel}. What is the angle of elevation of the sun?`, why: `tan(elevation) = height ÷ shadow = ${['1/√3', '√3', '1'][k]}, so the elevation is ${ang}°.`, ...tx(r, ang + '°', ['30°', '45°', '60°', '90°'].filter(x => x !== ang + '°')) };
        }],
        [3, () => {
          const [al, be] = r.pick([[30, 60], [30, 45], [45, 60]]), w = 4 * r.int(5, 30), H = { '30,60': [0, w / 4], '30,45': [-w / 2, w / 2], '45,60': [3 * w / 2, -w / 2] }, v = H[al + ',' + be];
          return { q: `Two poles of equal height stand on either side of a road ${w} m wide. From a point on the road between them, the angles of elevation of their tops are ${al}° and ${be}°. What is the height of each pole?`, why: `h cot ${al}° + h cot ${be}° = ${w}, so h = ${w} ÷ (cot ${al}° + cot ${be}°) = ${surd(...v)} m.`, ...tx(r, surd(...v) + ' m', [...Object.values(H).map(x => surd(...x) + ' m'), surd(w / 2, 0) + ' m', surd(0, w / 2) + ' m'].filter(x => x !== surd(...v) + ' m')) };
        }],
        [3, () => {
          const al = r.pick([30, 45, 60]), be = r.pick([30, 45, 60]), h = 3 * r.int(3, 20), K = { 30: { 30: [1, 0], 45: [0, 1], 60: [3, 0] }, 45: { 30: [0, 1 / 3], 45: [1, 0], 60: [0, 1] }, 60: { 30: [1 / 3, 0], 45: [0, 1 / 3], 60: [1, 0] } }[be][al];
          const up = [h * K[0], h * K[1]], v = [h + up[0], up[1]];
          return { q: `From the top of a building ${h} m high, the angle of elevation of the top of a tower is ${al}° and the angle of depression of its foot is ${be}°. How tall is the tower?`, why: `Distance between them = ${h} cot ${be}°. The tower rises above the building by that distance × tan ${al}° = ${surd(...up)} m, so its height is ${h} + ${surd(...up)} = ${surd(...v)} m.`, ...tx(r, surd(...v) + ' m', [surd(...up) + ' m', surd(h - up[0], -up[1]) + ' m', surd(h + up[1] * 3, up[0] / 3) + ' m', surd(2 * h, 0) + ' m'].filter(x => !/NaN|\.\d/.test(x) && x !== surd(...v) + ' m')) };
        }]
      ]);
    },
    /* ---------- geometry ---------- */
    lines: (r, lv) => {
      const dg = v => N(v) + '°';
      return T(r, lv, [
        [1, () => {
          const k = r.int(0, 2);
          if (k === 0) { const m = r.pick([3, 4, 5, 7, 10]), x = 90 * (m - 2) / (m - 1); return { q: `The supplement of an angle is ${m} times its complement. What is the angle?`, why: `180 − x = ${m}(90 − x) gives ${m - 1}x = ${90 * m - 180}, so x = ${N(x)}°.`, ...num(r, x, [90 * m / (m + 1), 180 / (m + 1), 90 - x, 180 - x].filter(clean), dg) }; }
          if (k === 1) { const d = 2 * r.int(1, 30), x = (90 + d) / 2, sup = r() < .5, y = sup ? (180 + d) / 2 : x; return { q: `An angle is ${d}° more than its ${sup ? 'supplement' : 'complement'}. What is the angle?`, why: `x − (${sup ? 180 : 90} − x) = ${d}, so 2x = ${(sup ? 180 : 90) + d} and x = ${y}°.`, ...num(r, y, [(sup ? 180 : 90) - y, ((sup ? 180 : 90) - d) / 2, sup ? x : (180 + d) / 2, y + d], dg) }; }
          const a = r.int(1, 7), b = r.int(a + 1, 11), T2 = r.pick([90, 180]), v = T2 * b / (a + b); if (gcd(a, b) !== 1 || !clean(v)) return {};
          return { q: `Two ${T2 === 90 ? 'complementary' : 'supplementary'} angles are in the ratio ${a} : ${b}. What is the larger angle?`, why: `${T2}° × ${b}/${a + b} = ${N(v)}°.`, ...num(r, v, [T2 * a / (a + b), (270 - T2) * b / (a + b), T2 - a * 10, v / 2].filter(clean), dg) };
        }],
        [1, () => {
          const kind = r.int(0, 2), x = r.int(8, 30), p = r.int(2, 5), s = r.int(1, 4), A1 = r.int(25, 155), A2 = kind === 2 ? 180 - A1 : A1, q = A1 - p * x, t = A2 - s * x, askX = r() < .5;
          if (p === s) return {};
          const nm = ['alternate interior', 'corresponding', 'co-interior (same-side interior)'][kind], other = kind === 2 ? (t - q) / (p - s) : (180 - q - t) / (p + s);
          return { q: `Two parallel lines are cut by a transversal. A pair of ${nm} angles measure (${lin(p, q)})° and (${lin(s, t)})°. What is ${askX ? 'the value of x' : 'the measure of the first angle'}?`, why: `${kind === 2 ? 'Co-interior angles add up to 180°' : `${nm[0].toUpperCase() + nm.slice(1)} angles are equal`}: x = ${x}, so the first angle is ${A1}°.`, ...(askX ? num(r, x, [other, x + 5, x - 5, 2 * x].filter(v => clean(v) && v > 0)) : num(r, A1, [180 - A1, p * other + q, A1 + 10, 90 - A1 / 2].filter(v => clean(v) && v > 0 && v < 180), dg)) };
        }],
        [2, () => {
          const k = 2 * r.int(20, 160), aoc = k / 2, ask = r.int(0, 1);
          if (aoc >= 180) return {};
          return { q: `Lines AB and CD intersect at O. If ∠AOC + ∠BOD = ${k}°, what is ∠${['BOC', 'AOD'][ask]}?`, why: `∠AOC and ∠BOD are vertically opposite, so each is ${aoc}°. ∠${['BOC', 'AOD'][ask]} is supplementary to ∠AOC: ${180 - aoc}°.`, ...num(r, 180 - aoc, [aoc, 180 - k, 360 - k, 90 - aoc / 2].filter(v => v > 0 && v < 180), dg) };
        }],
        [2, () => {
          const n = r.int(2, 9), ang = 180 / (n + 1); if (!clean(ang)) return {};
          return { q: `Two straight lines intersect so that one of the angles formed is ${n} times an angle adjacent to it. What is the larger of these two angles?`, why: `Adjacent angles on a straight line add to 180°: x + ${n}x = 180, so x = ${N(ang)}° and the larger is ${N(n * ang)}°.`, ...num(r, n * ang, [ang, 90 * n / (n + 1), 180 - ang / 2, 90 + ang / 2].filter(clean), dg) };
        }],
        [2, () => {
          const x = r.int(10, 30), cs = Array.from({ length: 3 }, () => r.int(1, 4)), pt = r() < .4, tot = pt ? 360 : 180, d1 = r.int(-15, 20), d2 = r.int(-15, 20), d3 = tot - x * (cs[0] + cs[1] + cs[2]) - d1 - d2, ang = [cs[0] * x + d1, cs[1] * x + d2, cs[2] * x + d3];
          if (ang.some(a => a <= 0) || Math.abs(d3) > 99) return {};
          return { q: `${pt ? 'Three angles around a point' : 'Three angles on a straight line'} measure (${lin(cs[0], d1)})°, (${lin(cs[1], d2)})° and (${lin(cs[2], d3)})°. What is the largest of these angles?`, why: `They add up to ${tot}°: ${cs[0] + cs[1] + cs[2]}x ${d1 + d2 + d3 < 0 ? '−' : '+'} ${Math.abs(d1 + d2 + d3)} = ${tot}, so x = ${x} and the angles are ${ang.join('°, ')}°.`, ...num(r, Math.max(...ang), [...ang, (pt ? 180 : 360) - Math.max(...ang), x].filter(v => v > 0 && v !== Math.max(...ang)), dg) };
        }],
        [3, () => {
          const same = r() < .5, p = same ? r.int(20, 80) : r.int(100, 160), q = same ? r.int(20, 80) : r.int(100, 160), v = same ? p + q : 360 - p - q;
          if (v >= 180 || v <= 0) return {};
          const fig = `<svg class="fig big" width="210" height="160" viewBox="0 0 210 160" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 30H200M10 130H200M60 30L150 80L60 130"/><g fill="currentColor" stroke="none" font-size="15" font-family="sans-serif"><text x="${same ? 188 : 10}" y="22">A</text><text x="55" y="22">B</text><text x="${same ? 188 : 10}" y="152">C</text><text x="55" y="152">D</text><text x="157" y="85">E</text></g></svg>`;
          return { q: `In the figure (not to scale), AB ∥ CD and E lies between the two lines. If ∠ABE = ${p}° and ∠CDE = ${q}°, what is ∠BED?`, fig, why: same ? `Draw a line through E parallel to AB. Alternate angles give ∠BED = ∠ABE + ∠CDE = ${v}°.` : `Draw a line through E parallel to AB. Co-interior angles give ∠ABE + ∠BED + ∠CDE = 360°, so ∠BED = ${v}°.`, ...num(r, v, [p + q, 360 - p - q, 180 - p, Math.abs(p - q), 180 - v].filter(x => x > 0 && x < 180 && x !== v), dg) };
        }]
      ]);
    },
    triangle: (r, lv) => {
      const dg = v => N(v) + '°', cm = u('cm');
      return T(r, lv, [
        [1, () => {
          const a = r.int(1, 6), b = r.int(1, 7), c = r.int(1, 9), s = a + b + c, k = r.int(0, 1), pick = k ? Math.min(a, b, c) : Math.max(a, b, c), v = 180 * pick / s;
          if (new Set([a, b, c]).size < 3 || [a, b, c].reduce(gcd) !== 1 || !clean(v)) return {};
          return { q: `The angles of a triangle are in the ratio ${a} : ${b} : ${c}. What is the ${k ? 'smallest' : 'largest'} angle?`, why: `180° ÷ ${s} = ${N(180 / s)}° per part; the ${k ? 'smallest' : 'largest'} has ${pick} parts: ${N(v)}°.`, ...num(r, v, [a, b, c].filter(x => x !== pick).map(x => 180 * x / s).concat([360 * pick / s, 90 * pick / s]).filter(clean), dg) };
        }],
        [1, () => {
          const y = r.int(25, 75), z = r.int(25, 75), x = y + z, k = r.int(0, 1);
          if (x >= 170) return {};
          return { q: `An exterior angle of a triangle is ${x}° and one of the interior opposite angles is ${y}°. What is ${k ? 'the interior angle adjacent to the exterior angle' : 'the other interior opposite angle'}?`, why: `An exterior angle equals the sum of the two interior opposite angles, so the other is ${x} − ${y} = ${z}°; the adjacent interior angle is 180 − ${x} = ${180 - x}°.`, ...num(r, k ? 180 - x : z, [x + y, 180 - x - y, k ? z : 180 - x, 180 - y, y].filter(v => v > 0 && v < 180 && v !== (k ? 180 - x : z)), dg) };
        }],
        [1, () => {
          const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 50)), k = r.int(0, 2);
          if (k === 2) { const h1 = r.int(3, 15), h2 = h1 + a; return { q: `Two vertical poles ${h2} m and ${h1} m high stand ${b} m apart on level ground. What is the distance between their tops?`, why: `The difference in heights is ${a} m, so the distance is √(${a}² + ${b}²) = ${c} m.`, ...num(r, c, [a + b, Math.round(Math.sqrt(b * b + (h1 + h2) ** 2)), b, c + 2].filter(v => v !== c), u('m')) }; }
          if (k === 1) return { q: `In a right triangle the hypotenuse is ${c} cm and one side is ${a} cm. What is the third side?`, why: `√(${c}² − ${a}²) = √${c * c - a * a} = ${b} cm.`, ...num(r, b, [c - a, Math.round(Math.sqrt(c * c + a * a)), b + 1, (c + a) / 2].filter(v => clean(v) && v !== b), cm) };
          return { q: `The two sides containing the right angle of a triangle are ${a} cm and ${b} cm. What is the hypotenuse?`, why: `√(${a}² + ${b}²) = √${c * c} = ${c} cm.`, ...num(r, c, [a + b, b - a + c, c + 1, Math.round(Math.sqrt(b * b - a * a))].filter(v => v > 0 && v !== c), cm) };
        }],
        [2, () => {
          const p = r.int(2, 9), q = r.int(2, 9), k = r.int(0, 2); if (p === q) return {};
          if (k === 0) { const ae = p * r.int(1, 4); return { q: `In △ABC, D and E lie on AB and AC with DE ∥ BC. If AD = ${p} cm, DB = ${q} cm and AE = ${ae} cm, what is EC?`, why: `DE ∥ BC gives AD/DB = AE/EC (basic proportionality), so EC = ${ae} × ${q}/${p} = ${N(ae * q / p)} cm.`, ...num(r, ae * q / p, [ae * p / q, ae + q - p, ae * (p + q) / p, q].filter(clean), cm) }; }
          if (k === 1) { const bc = (p + q) * r.int(1, 4); return { q: `In △ABC, D and E lie on AB and AC with DE ∥ BC. If AD = ${p} cm, DB = ${q} cm and BC = ${bc} cm, what is DE?`, why: `△ADE ~ △ABC, so DE/BC = AD/AB = ${p}/${p + q}. DE = ${N(bc * p / (p + q))} cm.`, ...num(r, bc * p / (p + q), [bc * p / q, bc * q / (p + q), bc / 2, bc - p].filter(clean), cm) }; }
          return { q: `In △ABC, DE ∥ BC with D on AB and E on AC, and AD : DB = ${p} : ${q}. What is the ratio of the area of △ADE to the area of △ABC?`, why: `△ADE ~ △ABC with sides in the ratio ${p} : ${p + q}, so areas are in the ratio ${p * p} : ${(p + q) ** 2}.`, ...tx(r, rt(p * p, (p + q) ** 2), [rt(p, p + q), rt(p * p, q * q), rt(p * p, (p + q) ** 2 - p * p), rt(p, q)]) };
        }],
        [2, () => {
          const b = r.int(4, 15), c = r.int(4, 15), a = r.int(Math.abs(b - c) + 1, b + c - 1), BD = a * c / (b + c);
          if (b === c || !clean(BD)) return {};
          return { q: `In △ABC, AB = ${c} cm, AC = ${b} cm and BC = ${a} cm. The bisector of ∠A meets BC at D. What is BD?`, why: `The angle bisector divides BC in the ratio AB : AC = ${c} : ${b}, so BD = ${a} × ${c}/${b + c} = ${N(BD)} cm.`, ...num(r, BD, [a * b / (b + c), a / 2, a - BD + 1, c * b / a].filter(v => clean(v) && v !== BD), cm) };
        }],
        [2, () => {
          const A = 2 * r.int(15, 40), k = r.int(0, 3), F = [90 + A / 2, 180 - A, 2 * A, 90 - A / 2], nm = ['I is the incentre (bisectors of ∠B and ∠C meet at I). What is ∠BIC?', 'H is the orthocentre. What is ∠BHC?', 'O is the circumcentre. What is ∠BOC?', 'the external bisectors of ∠B and ∠C meet at E. What is ∠BEC?'][k];
          return { q: `In △ABC, ∠A = ${A}° and ${nm}`, why: ['∠BIC = 90° + ∠A/2', '∠BHC = 180° − ∠A', '∠BOC = 2∠A (angle at the centre)', '∠BEC = 90° − ∠A/2'][k] + ` = ${F[k]}°.`, ...num(r, F[k], [...F, 180 - F[k]].filter(v => v !== F[k] && v > 0), dg) };
        }],
        [2, () => {
          const a = r.int(3, 20), b = r.int(3, 20), n = 2 * Math.min(a, b) - 1;
          if (a === b) return {};
          return { q: `Two sides of a triangle are ${a} cm and ${b} cm. How many different whole-number lengths are possible for the third side?`, why: `The third side must be more than ${Math.abs(a - b)} and less than ${a + b}: from ${Math.abs(a - b) + 1} to ${a + b - 1}, that is ${n} values.`, ...num(r, n, [n + 1, n + 2, a + b - 1, n - 1]) };
        }],
        [3, () => {
          const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 30)), k = r.int(0, 2), V = [[a * b, c], [a * a, c], [b * b, c]][k];
          return { q: `In △ABC, ∠B = 90°, AB = ${a} cm and BC = ${b} cm. BD is perpendicular to AC. What is ${['BD', 'AD', 'DC'][k]}?`, why: `AC = ${c} cm. ${['BD = AB × BC ÷ AC', 'AD = AB² ÷ AC', 'DC = BC² ÷ AC'][k]} = ${fr(...V, true)} cm.`, ...rat(r, V, [[a * b, c], [a * a, c], [b * b, c], [c, 2], [a + b, 2]].filter(w => w[0] * V[1] !== w[1] * V[0]), (n, d) => fr(n, d, true) + ' cm') };
        }],
        [3, () => {
          const a = 6 * r.int(1, 8), k = r.int(0, 3), V = [[0, a / 6], [0, a / 3], [0, a / 2], [0, a * a / 4]][k];
          return { q: `What is the ${['inradius', 'circumradius', 'height', 'area'][k]} of an equilateral triangle of side ${a} cm?`, why: `${['Inradius = a/(2√3) = a√3/6', 'Circumradius = a/√3 = a√3/3', 'Height = a√3/2', 'Area = (√3/4)a²'][k]} = ${surd(...V)} ${k === 3 ? 'cm²' : 'cm'}.`, ...tx(r, surd(...V) + (k === 3 ? ' cm²' : ' cm'), (k === 3 ? [[0, a * a / 2], [0, a * a / 3], [0, a * a / 8], [a * a / 4, 0]] : [[0, a / 6], [0, a / 3], [0, a / 2], [0, a]].filter((_, i) => i !== k)).map(v => surd(...v) + (k === 3 ? ' cm²' : ' cm'))) };
        }],
        [3, () => {
          const S = 6 * r.int(4, 40), k = r.int(0, 2), V = [S / 3, S / 6, S / 2][k];
          return { q: `G is the centroid of △ABC, whose area is ${S} cm², and D is the midpoint of BC. What is the area of ${['△BGC', '△BGD', '△ABD'][k]}?`, why: `The medians split the triangle into six triangles of equal area, ${S / 6} cm² each. ${['△BGC has two of them', '△BGD is one of them', '△ABD (half the triangle) has three'][k]}: ${V} cm².`, ...num(r, V, [S / 3, S / 6, S / 2, S / 4, 2 * S / 3].filter(v => v !== V), u('cm²')) };
        }],
        [3, () => {
          const [a, b, c, m] = r.pick(MED);
          return cbd(r, { q: `In △ABC, AB = ${c} cm, AC = ${b} cm and BC = ${a} cm. What is the length of the median AD?`, why: `Apollonius: AB² + AC² = 2(AD² + BD²). So AD² = (${c * c} + ${b * b})/2 − ${N(a * a / 4)} = ${m * m}, and AD = ${m} cm.`, ...num(r, m, [(b + c) / 2, a / 2, m + 1, Math.round(Math.sqrt((b * b + c * c) / 2))].filter(v => clean(v) && v !== m), cm) }, .4);
        }]
      ]);
    },
    polygon: (r, lv) => {
      const dg = v => N(v) + '°';
      return T(r, lv, [
        [1, () => {
          const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), k = r.int(0, 2), ext = 360 / n, int = 180 - ext;
          if (k === 2) return { q: `Each interior angle of a regular polygon is ${N(int)}°. How many sides does it have?`, why: `Each exterior angle = 180 − ${N(int)} = ${N(ext)}°, and n = 360 ÷ ${N(ext)} = ${n}.`, ...num(r, n, [360 / int, n + 2, n - 2, 180 / ext].filter(v => clean(v) && Number.isInteger(v))) };
          return { q: `What is each ${k ? 'exterior' : 'interior'} angle of a regular polygon with ${n} sides?`, why: `Exterior = 360° ÷ ${n} = ${N(ext)}°; interior = 180° − ${N(ext)}° = ${N(int)}°.`, ...num(r, k ? ext : int, [k ? int : ext, 180 * n / (n + 2), k ? 180 / n : 180 - 180 / n].filter(clean), dg) };
        }],
        [1, () => {
          const n = r.int(5, 20), d = n * (n - 3) / 2, rev = r() < .5;
          if (rev) return { q: `A regular polygon has ${d} diagonals. How many sides does it have?`, why: `n(n − 3)/2 = ${d} gives n = ${n}.`, ...num(r, n, [n + 1, n - 1, n + 3, Math.round(Math.sqrt(2 * d))].filter(v => v !== n)) };
          return { q: `How many diagonals does a polygon with ${n} sides have?`, why: `n(n − 3)/2 = ${n} × ${n - 3}/2 = ${d}.`, ...num(r, d, [n * (n - 1) / 2, n * (n - 3), d - n, n * (n - 2) / 2].filter(v => clean(v) && v !== d)) };
        }],
        [2, () => {
          const k = r.pick([2, 3, 4, 5, 7, 8, 11]), n = 2 * (k + 1);
          return { q: `Each interior angle of a regular polygon is ${k} times its exterior angle. How many sides does it have?`, why: `Exterior x with ${k}x + x = 180° gives x = ${N(180 / (k + 1))}°, so n = 360 ÷ ${N(180 / (k + 1))} = ${n}.`, ...num(r, n, [k + 1, 2 * k, n + 2, 4 * k].filter(v => v !== n)) };
        }],
        [2, () => {
          const k = r.int(0, 2), x = r.int(10, 35), p = r.int(2, 4), s = r.int(1, 3), A = r.int(50, 130), q = A - p * x, t = 180 - A - s * x;
          if (k === 0 && p !== s) return { q: `Two adjacent angles of a parallelogram are (${lin(p, q)})° and (${lin(s, t)})°. What is the larger angle?`, why: `Adjacent angles of a parallelogram add to 180°: x = ${x}, giving ${A}° and ${180 - A}°.`, ...num(r, Math.max(A, 180 - A), [Math.min(A, 180 - A), 90, Math.max(A, 180 - A) + 10, 360 - 2 * A].filter(v => v > 0 && v < 180 && v !== Math.max(A, 180 - A)), dg) };
          const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 30));
          if (k === 1) return { q: `The diagonals of a rhombus are ${2 * a} cm and ${2 * b} cm. What is the length of each side?`, why: `The diagonals bisect each other at right angles: side = √(${a}² + ${b}²) = ${c} cm.`, ...num(r, c, [a + b, 2 * c, Math.round(Math.sqrt(4 * a * a + 4 * b * b)), c + 1].filter(v => v !== c), u('cm')) };
          const m = r.int(2, 6), P = 2 * m * (a + b); if (gcd(a, b) !== 1) return {};
          return { q: `A rectangle has sides in the ratio ${a} : ${b} and a diagonal of ${c * m} cm. What is its perimeter?`, why: `Sides ${a}k and ${b}k give a diagonal of ${c}k = ${c * m}, so k = ${m}: sides ${a * m} and ${b * m} cm, perimeter ${P} cm.`, ...num(r, P, [P / 2, m * m * a * b, 4 * c * m, P + 2 * c * m].filter(v => v !== P), u('cm')) };
        }],
        [2, () => {
          const ps = Array.from({ length: 4 }, () => r.int(1, 9)), s = ps.reduce((a, b) => a + b), big = Math.max(...ps), v = 360 * big / s;
          if (new Set(ps).size < 3 || ps.reduce(gcd) !== 1 || 360 % s || v >= 180) return {};
          return { q: `The angles of a quadrilateral are in the ratio ${ps.join(' : ')}. What is the largest angle?`, why: `The angles add to 360°: one part = ${N(360 / s)}°, and the largest is ${big} × ${N(360 / s)} = ${N(v)}°.`, ...num(r, v, [180 * big / s, 360 * Math.min(...ps) / s, v + 10, 360 / 4].filter(x => clean(x) && x !== v), dg) };
        }],
        [3, () => {
          const a = r.int(3, 7), b = r.int(2, a - 1), k = r.int(1, 6), n1 = a * k, n2 = b * k, d = 360 / n2 - 360 / n1;
          if (gcd(a, b) !== 1 || n2 < 3 || !clean(d) || d <= 0) return {};
          const tot = r() < .5;
          return { q: `The numbers of sides of two regular polygons are in the ratio ${a} : ${b}, and their interior angles differ by ${N(d)}°. ${tot ? 'What is the total number of sides?' : 'How many sides does the larger polygon have?'}`, why: `Sides ${a}k and ${b}k: 360/(${b}k) − 360/(${a}k) = ${N(d)} gives k = ${k}, so the polygons have ${n1} and ${n2} sides.`, ...num(r, tot ? n1 + n2 : n1, [n1, n2, n1 + n2, a + b, (a + b) * (k + 1)].filter(v => v !== (tot ? n1 + n2 : n1))) };
        }],
        [3, () => {
          const k = r.int(2, 9), n = 2 * k + 2, rev = r() < .5;
          if (rev) { const S = 180 * (n - 2); return { q: `The sum of the interior angles of a polygon is ${S}°. How many sides does it have?`, why: `(n − 2) × 180 = ${S}, so n = ${n}.`, ...num(r, n, [n - 2, n + 2, S / 360, n - 1].filter(v => clean(v) && v !== n)) }; }
          return { q: `The sum of the interior angles of a polygon is ${k} times the sum of its exterior angles. How many sides does it have?`, why: `(n − 2) × 180 = ${k} × 360, so n − 2 = ${2 * k} and n = ${n}.`, ...num(r, n, [2 * k, k + 2, 2 * k + 1, 4 * k].filter(v => v !== n)) };
        }]
      ]);
    },
    circle: (r, lv) => {
      const dg = v => N(v) + '°', cm = u('cm');
      return T(r, lv, [
        [1, () => {
          const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 30)), k = r.int(0, 2);
          if (k === 0) return { q: `A chord of length ${2 * a} cm is ${b} cm from the centre of a circle. What is the radius?`, why: `The perpendicular from the centre bisects the chord: r = √(${a}² + ${b}²) = ${c} cm.`, ...num(r, c, [Math.round(Math.sqrt(4 * a * a + b * b)), a + b, c + 1, 2 * c].filter(v => v !== c), cm) };
          if (k === 1) return { q: `In a circle of radius ${c} cm, a chord is ${b} cm from the centre. How long is the chord?`, why: `Half the chord = √(${c}² − ${b}²) = ${a}, so the chord is ${2 * a} cm.`, ...num(r, 2 * a, [a, 2 * (c - b), c + b, 2 * a + 2].filter(v => v !== 2 * a), cm) };
          return { q: `A chord of length ${2 * a} cm is drawn in a circle of radius ${c} cm. How far is it from the centre?`, why: `√(${c}² − ${a}²) = ${b} cm.`, ...num(r, b, [c - a, Math.round(Math.sqrt(c * c - 4 * a * a + 1000)) - 30, b + 1, 2 * b].filter(v => v > 0 && v !== b), cm) };
        }],
        [1, () => {
          const x = 2 * r.int(20, 85), k = r.int(0, 1), v = k ? 180 - x / 2 : x / 2;
          return { q: `O is the centre of a circle and ∠AOB = ${x}°. C is a point on the ${k ? 'minor' : 'major'} arc AB. What is ∠ACB?`, why: `The angle at the centre is twice the angle at the circumference: ${x / 2}° on the major arc${k ? `; on the minor arc the angle is 180° − ${x / 2}° = ${v}°` : ''}.`, ...num(r, v, [x, 180 - x, k ? x / 2 : 180 - x / 2, 2 * x].filter(a => a > 0 && a < 360 && a !== v), dg) };
        }],
        [2, () => {
          const x = r.int(10, 35), p = r.int(2, 4), s = r.int(1, 3), A = r.int(60, 130), q = A - p * x, t = 180 - A - s * x, ext = r() < .3;
          if (p === s) return {};
          return { q: `ABCD is a cyclic quadrilateral with ∠A = (${lin(p, q)})° and ∠C = (${lin(s, t)})°. What is ${ext ? 'the exterior angle at C (between DC produced and CB)' : '∠A'}?`, why: `Opposite angles of a cyclic quadrilateral add to 180°: x = ${x}, so ∠A = ${A}° and ∠C = ${180 - A}°.${ext ? ` The exterior angle at C equals the interior opposite angle ∠A = ${A}°.` : ''}`, ...num(r, A, [180 - A, A - 10, 90, 2 * (180 - A)].filter(v => v > 0 && v < 180 && v !== A), dg) };
        }],
        [2, () => {
          const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 40)), k = r.int(0, 2);
          if (k === 2) { const th = 2 * r.int(15, 70); return { q: `PA and PB are tangents from P to a circle with centre O, and ∠APB = ${th}°. What is ∠AOB?`, why: `∠OAP = ∠OBP = 90°, so in quadrilateral OAPB, ∠AOB = 360 − 180 − ${th} = ${180 - th}°.`, ...num(r, 180 - th, [th, 90 - th / 2, 360 - th, 90 + th / 2].filter(v => v > 0 && v !== 180 - th), dg) }; }
          if (k === 1) return { q: `The tangent from a point P to a circle is ${b} cm long and P is ${c} cm from the centre. What is the radius?`, why: `The radius is perpendicular to the tangent: r = √(${c}² − ${b}²) = ${a} cm.`, ...num(r, a, [c - b, Math.round(Math.sqrt(c * c + b * b)), a + 1, b].filter(v => v > 0 && v !== a), cm) };
          return { q: `A point P is ${c} cm from the centre of a circle of radius ${a} cm. How long is the tangent from P?`, why: `√(${c}² − ${a}²) = ${b} cm, as the radius meets the tangent at 90°.`, ...num(r, b, [c - a, c + a, b + 1, Math.round(Math.sqrt(c * c + a * a))].filter(v => v !== b), cm) };
        }],
        [2, () => {
          const k = r.int(0, 1);
          if (k === 0) { const ae = r.int(2, 12), eb = r.int(2, 12), ce = r.int(2, 12), ed = ae * eb / ce; if (!clean(ed) || ce === ae) return {}; return { q: `Chords AB and CD of a circle intersect at E. If AE = ${ae} cm, EB = ${eb} cm and CE = ${ce} cm, what is ED?`, why: `AE × EB = CE × ED, so ED = ${ae * eb} ÷ ${ce} = ${N(ed)} cm.`, ...num(r, ed, [ae + eb - ce, ce * eb / ae, ae * ce / eb, ed + 1].filter(v => clean(v) && v > 0 && v !== ed), cm) }; }
          const pa = r.int(2, 9), ab = r.int(2, 15), pt = Math.sqrt(pa * (pa + ab)); if (!Number.isInteger(pt)) return {};
          return { q: `From a point P outside a circle, a secant meets the circle at A and B (PA = ${pa} cm, AB = ${ab} cm), and PT is a tangent. What is PT?`, why: `PT² = PA × PB = ${pa} × ${pa + ab} = ${pt * pt}, so PT = ${pt} cm.`, ...num(r, pt, [Math.round(Math.sqrt(pa * ab)), (pa + pa + ab) / 2, pt + 1, pa + ab].filter(v => clean(v) && v !== pt), cm) };
        }],
        [3, () => {
          const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 40)), k = r.int(0, 1), r1 = r.int(2, 9);
          if (k === 0) { const r2 = r1 + a; if (c <= r1 + r2) return {}; return { q: `Two circles of radii ${r2} cm and ${r1} cm have their centres ${c} cm apart. What is the length of a direct common tangent?`, why: `Direct common tangent = √(d² − (r₁ − r₂)²) = √(${c}² − ${a}²) = ${b} cm.`, ...num(r, b, [Math.round(Math.sqrt(Math.max(0, c * c - (r1 + r2) ** 2))), c - a, b + 2, Math.round(Math.sqrt(c * c + a * a))].filter(v => v > 0 && v !== b), cm) }; }
          if (a <= 2) return {};
          const r2 = a - r1; if (r2 <= 0) return {};
          return { q: `Two circles of radii ${r1} cm and ${r2} cm have their centres ${c} cm apart. What is the length of a transverse common tangent?`, why: `Transverse common tangent = √(d² − (r₁ + r₂)²) = √(${c}² − ${a}²) = ${b} cm.`, ...num(r, b, [Math.round(Math.sqrt(c * c - (r1 - r2) ** 2)), c - a, b + 2, c].filter(v => v > 0 && v !== b), cm) };
        }],
        [3, () => {
          const x = r.int(25, 80), k = r.int(0, 2), v = [x, 2 * x, 180 - x][k];
          return { q: `PT is the tangent at A to a circle with centre O, and chord AB makes ∠TAB = ${x}°. ${['C is a point on the major arc AB. What is ∠ACB?', 'What is ∠AOB?', 'D is a point on the minor arc AB. What is ∠ADB?'][k]}`, why: `The angle between a tangent and a chord equals the angle in the alternate segment: ∠ACB = ${x}°. So ∠AOB = ${2 * x}° and an angle on the minor arc is ${180 - x}°.`, ...num(r, v, [x, 2 * x, 180 - x, 90 - x, 180 - 2 * x].filter(a => a > 0 && a !== v), dg) };
        }],
        [2, () => {
          const x = r.int(15, 75);
          return { q: `AB is a diameter of a circle and C is a point on the circle. If ∠CAB = ${x}°, what is ∠CBA?`, why: `The angle in a semicircle is 90°, so ∠ACB = 90° and ∠CBA = 90° − ${x}° = ${90 - x}°.`, ...num(r, 90 - x, [x, 180 - x, 2 * x, 90 + x].filter(v => v !== 90 - x && v < 180), dg) };
        }]
      ]);
    },
    linktri: (r, lv) => {
      const H = 'Consider the following for the next three items:<br>', k = r.int(0, 2), item = s => `<br><br><b>Item ${k + 1} of 3.</b> ${s}`, cm = (n, d) => fr(n, d, true) + ' cm';
      return T(r, lv, [
        [2, () => {
          const [a, b, c, A] = r.pick(HER), s = (a + b + c) / 2, abc = a * b * c;
          // level 3 swaps the plain area item for the circumradius R = abc ÷ 4(area)
          const it = (lv === 3 ? ['alt', 'in', 'circ'] : ['area', 'alt', 'in'])[k];
          const sub = { area: 'What is the area of △ABC?', alt: 'What is the length of the altitude from A to BC?', in: 'What is the radius of the circle inscribed in △ABC?', circ: 'What is the radius of the circle circumscribing △ABC?' }[it];
          const V = { area: [A, 1], alt: [2 * A, a], in: [2 * A, a + b + c], circ: [abc, 4 * A] }[it];
          const how = { area: '', alt: `Altitude = 2 × area ÷ BC = ${fr(2 * A, a, true)} cm.`, in: `Inradius = area ÷ s = ${fr(2 * A, a + b + c, true)} cm.`, circ: `Circumradius = abc ÷ (4 × area) = ${abc} ÷ ${4 * A} = ${fr(abc, 4 * A, true)} cm.` }[it];
          if (it === 'circ' && !small(abc, 4 * A, 99)) return {};
          return { q: `${H}In △ABC, BC = ${a} cm, CA = ${b} cm and AB = ${c} cm.${item(sub)}`, why: `s = ${N(s)}; area = √[s(s − a)(s − b)(s − c)] = ${A} cm². ${how}`, ...(it === 'area' ? num(r, A, [A * 2, a * b / 2, s * (s - a), A + s].filter(clean), u('cm²')) : rat(r, V, [[A, a], [2 * A, b], [A, a + b + c], [4 * A, a + b + c], [abc, 2 * A], [2 * A, c]].filter(w => w[0] * V[1] !== w[1] * V[0]), cm)) };
        }],
        [1, () => {
          const [p, h, c] = r.pick(TRI.filter(t => t[2] <= 30)), sit = `In △ABC, AB = AC = ${c} cm and BC = ${2 * p} cm. AD is drawn perpendicular to BC.`;
          const sub = ['What is the length of AD?', 'What is the area of △ABC?', 'What is the length of the altitude from B to AC?'][k], V = [[h, 1], [p * h, 1], [2 * p * h, c]][k];
          return { q: H + sit + item(sub), why: `AD bisects BC, so BD = ${p} cm and AD = √(${c}² − ${p}²) = ${h} cm. Area = ½ × ${2 * p} × ${h} = ${p * h} cm²; the altitude from B is 2 × area ÷ AC = ${fr(2 * p * h, c, true)} cm.`, ...rat(r, V, [[[c - p, 1], [c + p, 1], [p * h, c], [2 * p * h, c]], [[2 * p * h, 1], [c * p, 1], [c * h, 1], [p * h + c, 1]], [[h, 1], [p * h, c], [c * h, 2 * p], [p * c, h]]][k].filter(w => w[0] * V[1] !== w[1] * V[0]), k === 1 ? (n, d) => fr(n, d, true) + ' cm²' : cm) };
        }],
        [1, () => {
          const [p, q, h] = r.pick(TRI.filter(t => t[2] <= 30)), sit = `△ABC is right-angled at B with AB = ${p} cm and BC = ${q} cm. BD is drawn perpendicular to AC.`;
          const sub = ['What is the length of AC?', 'What is the length of BD?', 'What is the length of AD?'][k], V = [[h, 1], [p * q, h], [p * p, h]][k];
          return { q: H + sit + item(sub), why: `AC = √(${p}² + ${q}²) = ${h} cm. BD = AB × BC ÷ AC = ${fr(p * q, h, true)} cm, AD = AB² ÷ AC = ${fr(p * p, h, true)} cm.`, ...rat(r, V, [[p + q, 1], [p * q, h], [p * p, h], [q * q, h], [h, 2]].filter(w => w[0] * V[1] !== w[1] * V[0]), cm) };
        }],
        [2, () => {
          const p = r.int(1, 6), q = r.int(1, 6), l = (p + q) * r.int(1, 4); if (gcd(p, q) !== 1) return {};
          const sit = `In △ABC, D lies on AB and E on AC such that DE ∥ BC. AD = ${p} cm, DB = ${q} cm and BC = ${l} cm.`;
          if (k === 0) return { q: H + sit + item('What is the length of DE?'), why: `△ADE ~ △ABC, so DE = BC × AD/AB = ${l} × ${p}/${p + q} = ${N(l * p / (p + q))} cm.`, ...num(r, l * p / (p + q), [l * p / q, l * q / (p + q), l / 2, l - p].filter(clean), u('cm')) };
          const a1 = p * p, a2 = (p + q) ** 2;
          return { q: H + sit + item(k === 1 ? 'What is the ratio of the area of △ADE to the area of △ABC?' : 'What is the ratio of the area of △ADE to the area of trapezium DBCE?'), why: `Similar triangles: areas ADE : ABC = ${p}² : ${p + q}² = ${a1} : ${a2}.${k === 2 ? ` The trapezium is the rest, ${a2 - a1}, so ${rt(a1, a2 - a1)}.` : ''}`, ...tx(r, k === 1 ? rt(a1, a2) : rt(a1, a2 - a1), [rt(p, p + q), rt(p, q), k === 1 ? rt(a1, a2 - a1) : rt(a1, a2), rt(p * p, q * q)]) };
        }]
      ]);
    },
    /* ---------- mensuration ---------- */
    area: (r, lv) => {
      const m2 = u('m²'), cm2 = u('cm²'), m = u('m'), cm = u('cm');
      const ch = v => `${N(Math.abs(v))}% ${v > 0 ? 'increase' : 'decrease'}`;
      return T(r, lv, [
        [1, () => {
          const k = r.int(0, 2), a = r.int(2, 9), b = r.int(a + 1, 12), x = r.int(2, 8), L = b * x, B = a * x, P = 2 * (L + B), A = L * B;
          if (gcd(a, b) !== 1) return {};
          if (k === 0) return { q: `The length and breadth of a rectangle are in the ratio ${b} : ${a} and its perimeter is ${P} m. What is its area?`, why: `${b}x + ${a}x = ${P / 2}, so x = ${x}: the sides are ${L} m and ${B} m and the area is ${A} m².`, ...num(r, A, [(P / 4) ** 2, 2 * A, A / 2, a * b * x].filter(v => v !== A), m2) };
          if (k === 1) return { q: `The area of a rectangle is ${A} m² and its sides are in the ratio ${b} : ${a}. What is its perimeter?`, why: `${a * b}x² = ${A}, so x = ${x}: the sides are ${L} m and ${B} m and the perimeter is ${P} m.`, ...num(r, P, [P / 2, 4 * L, 2 * (a + b) * x * x, 4 * B].filter(v => v !== P), m) };
          if ((L + B) % 2) return {};
          const s = (L + B) / 2, d = s * s - A;
          return { q: `A rectangle ${L} m by ${B} m and a square have the same perimeter. By how many square metres does the area of the square exceed that of the rectangle?`, why: `The square's side is ${P} ÷ 4 = ${s} m, so its area is ${s * s} m² and the difference is ${s * s} − ${A} = ${d} m².`, ...num(r, d, [s * s, (L - B) ** 2, 2 * (L - B), d * 2].filter(v => v !== d), m2) };
        }],
        [1, () => {
          const k = r.int(0, 2);
          if (k === 0) { const d = r.int(4, 30); return { q: `The diagonal of a square is ${d} cm. What is its area?`, why: `Area = (diagonal)² ÷ 2 = ${d * d} ÷ 2 = ${N(d * d / 2)} cm².`, ...num(r, d * d / 2, [d * d, d * d / 4, 2 * d * d, d * d / 2 + d], cm2) }; }
          const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 30));
          if (k === 1) return { q: `The diagonals of a rhombus are ${2 * a} cm and ${2 * b} cm. What is its area?`, why: `Area = ½ × d₁ × d₂ = ½ × ${2 * a} × ${2 * b} = ${2 * a * b} cm².`, ...num(r, 2 * a * b, [4 * a * b, a * b, c * c, 4 * c * c].filter(v => v !== 2 * a * b), cm2) };
          return cbd(r, { q: `A rhombus has a side of ${c} cm and one diagonal of ${2 * a} cm. What is its area?`, why: `Half of the other diagonal is √(${c}² − ${a}²) = ${b} cm, so the diagonals are ${2 * a} and ${2 * b} cm; area = ½ × ${2 * a} × ${2 * b} = ${2 * a * b} cm².`, ...num(r, 2 * a * b, [a * b, 4 * a * b, 2 * a * c, c * c].filter(v => v !== 2 * a * b), cm2) }, .3);
        }],
        [1, () => {
          const a = r.int(5, 30), b = r.int(5, 30), h = r.int(3, 20), A = (a + b) * h / 2, rev = r() < .5;
          if (a === b || !Number.isInteger(A)) return {};
          if (rev) return { q: `The area of a trapezium is ${A} cm² and its parallel sides are ${a} cm and ${b} cm. What is the distance between them?`, why: `Height = 2 × area ÷ (sum of the parallel sides) = ${2 * A} ÷ ${a + b} = ${h} cm.`, ...num(r, h, [A / (a + b), 2 * h, 2 * A / Math.abs(a - b), h + 2].filter(v => clean(v) && v !== h), cm) };
          return { q: `The parallel sides of a trapezium are ${a} cm and ${b} cm, and the distance between them is ${h} cm. What is its area?`, why: `½ × (${a} + ${b}) × ${h} = ${A} cm².`, ...num(r, A, [(a + b) * h, Math.max(a, b) * h, Math.abs(a - b) * h / 2, A + h].filter(v => v > 0 && v !== A), cm2) };
        }],
        [2, () => {
          const L = r.int(12, 60), B = r.int(8, L - 2), w = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), k = r.int(0, 2), rate = r.pick([4, 5, 8, 10, 12, 15, 20, 25]), cost = lv > 1 && r() < .6;
          if (2 * w >= B - 2) return {};
          const V = [(L + 2 * w) * (B + 2 * w) - L * B, L * B - (L - 2 * w) * (B - 2 * w), w * (L + B - w)], f = cost ? v => rs(v * rate) : m2;
          const sit = [`A rectangular garden ${L} m long and ${B} m broad has a path ${N(w)} m wide all round it on the outside.`, `A rectangular lawn ${L} m long and ${B} m broad has a path ${N(w)} m wide all round it along the inside of its boundary.`, `Two roads, each ${N(w)} m wide, run through the middle of a rectangular park ${L} m by ${B} m, one parallel to the length and the other parallel to the breadth.`][k];
          const how = [`(${N(L + 2 * w)} × ${N(B + 2 * w)}) − (${L} × ${B}) = ${N(V[0])} m²`, `(${L} × ${B}) − (${N(L - 2 * w)} × ${N(B - 2 * w)}) = ${N(V[1])} m²`, `${N(w)} × (${L} + ${B} − ${N(w)}) = ${N(V[2])} m², counting the crossing only once`][k];
          return { q: `${sit} What is ${cost ? `the cost of gravelling the ${k === 2 ? 'roads' : 'path'} at ₹${rate} per m²` : `the area of the ${k === 2 ? 'roads' : 'path'}`}?`, why: `Area = ${how}.${cost ? ` Cost = ${N(V[k])} × ${rate} = ₹${N(V[k] * rate)}.` : ''}`, ...num(r, V[k], [...V, w * (L + B), 2 * w * (L + B)].filter(v => v !== V[k]), f) };
        }],
        [2, () => {
          const k = r.int(0, 2);
          if (k === 0) {
            const a = r.pick([5, 10, 15, 20, 25, 30, 40, 50]), b = r.pick([5, 10, 20, 25, 30, 40, 50]), v = a - b - a * b / 100;
            if (a === b || !v) return {};
            return { q: `The length of a rectangle is increased by ${a}% and its breadth is decreased by ${b}%. What is the effect on its area?`, why: `${a} − ${b} − (${a} × ${b})/100 = ${N(v)}, so the area shows a ${ch(v)}.`, ...tx(r, ch(v), [ch(a - b), ch(-v), ch(a - b + a * b / 100), ch(-(a - b))]) };
          }
          if (k === 1) {
            const p = r.pick([5, 10, 20, 25, 30, 40, 50, 60]), dn = r() < .4, v = dn ? -(2 * p - p * p / 100) : 2 * p + p * p / 100;
            return { q: `Each side of a square is ${dn ? 'decreased' : 'increased'} by ${p}%. What is the effect on its area?`, why: `(1 ${dn ? '−' : '+'} ${p / 100})² = ${N((1 + (dn ? -p : p) / 100) ** 2)}, so the area shows a ${ch(v)}.`, ...tx(r, ch(v), [ch(dn ? -p : p), ch(dn ? -2 * p : 2 * p), ch(dn ? -(p * p / 100) : p * p / 100), ch(-v)]) };
          }
          const a = r.pick([25, 60, 100, 150, 300]), v = 100 * a / (100 + a);
          return { q: `The length of a rectangle is increased by ${a}%. By what percentage must its breadth be decreased so that the area stays the same?`, why: `New breadth = old × 100/${100 + a}, a fall of ${a}/${100 + a} × 100 = ${N(v)}%.`, ...num(r, v, [a, a / 2, 100 * a / (100 + 2 * a), v + 5].filter(x => clean(x) && x < 100 && x !== v), pc) };
        }],
        [2, () => {
          if (r() < .5) { const [a, b, c, A] = r.pick(HER), s = (a + b + c) / 2; return { q: `What is the area of a triangle whose sides are ${a} cm, ${b} cm and ${c} cm?`, why: `s = ${N(s)}; area = √[s(s − a)(s − b)(s − c)] = √(${N(s)} × ${N(s - a)} × ${N(s - b)} × ${N(s - c)}) = ${A} cm².`, ...num(r, A, [2 * A, A / 2, a * b / 2, s * (s - a)].filter(v => clean(v) && v !== A), cm2) }; }
          const [p, h, c] = r.pick(TRI.filter(t => t[2] <= 40)), A = p * h;
          return { q: `The equal sides of an isosceles triangle are ${c} cm each and its base is ${2 * p} cm. What is its area?`, why: `The height to the base is √(${c}² − ${p}²) = ${h} cm, so the area is ½ × ${2 * p} × ${h} = ${A} cm².`, ...num(r, A, [2 * A, p * c, c * c / 2, A / 2].filter(v => clean(v) && v !== A), cm2) };
        }],
        [2, () => {
          const s = r.int(8, 60), rate = r.pick([5, 6, 8, 10, 12, 15, 20]), rate2 = r.pick([2, 3, 4, 5, 7, 9]), C = 4 * s * rate, V = s * s * rate2;
          return { q: `Fencing a square field cost ₹${C} at ₹${rate} per metre. What will it cost to level the field at ₹${rate2} per m²?`, why: `Perimeter = ${C} ÷ ${rate} = ${4 * s} m, so the side is ${s} m and the area ${s * s} m². Levelling costs ${s * s} × ${rate2} = ₹${V}.`, ...num(r, V, [s * s * rate, 4 * s * rate2, 16 * s * s * rate2, V / 2].filter(v => v !== V), rs) };
        }],
        [3, () => {
          const a = 2 * r.int(2, 12), k = r.int(0, 2), A = surd(0, a * a / 4);
          if (k === 0) return { q: `The area of an equilateral triangle is ${A} cm². What is its perimeter?`, why: `(√3/4)a² = ${A} gives a² = ${a * a}, so a = ${a} cm and the perimeter is ${3 * a} cm.`, ...num(r, 3 * a, [a, 3 * a / 2, 6 * a, a * a / 4].filter(v => v !== 3 * a), cm) };
          const H = surd(0, a / 2), w = [surd(0, a * a / 2), surd(0, a * a / 8), surd(a * a / 4, 0), surd(0, a * a / 3)].map(v => v + ' cm²');
          return { q: k === 1 ? `The height of an equilateral triangle is ${H} cm. What is its area?` : `The perimeter of an equilateral triangle is ${3 * a} cm. What is its area?`, why: `${k === 1 ? `Height = (√3/2)a, so a = ${a} cm. ` : `Each side is ${a} cm. `}Area = (√3/4) × ${a}² = ${A} cm².`, ...tx(r, A + ' cm²', w) };
        }],
        [3, () => {
          const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 30)), m = r.int(1, 3), P = 2 * (a + b) * m, d = c * m, A = a * b * m * m;
          return cbd(r, { q: `The perimeter of a rectangle is ${P} cm and its diagonal is ${d} cm. What is its area?`, why: `(l + b)² − (l² + b²) = 2lb: ${(a + b) * m}² − ${d}² = ${2 * A}, so the area is ${A} cm².`, ...num(r, A, [2 * A, (P / 4) ** 2, d * d / 2, A + d].filter(v => clean(v) && v !== A), cm2) });
        }]
      ]);
    },
    circarea: (r, lv) => {
      const cm2 = u('cm²'), cm = u('cm'), m = u('m'), m2 = u('m²'), TP = ` (Take π = ${fr(22, 7)})`;
      return T(r, lv, [
        [1, () => {
          const k = r.int(1, 6), R = 7 * k, C = 44 * k, A = 154 * k * k;
          if (r() < .5) return { q: `The area of a circle is ${A} cm². What is its circumference?${TP}`, why: `πr² = ${A} gives r² = ${R * R}, so r = ${R} cm and the circumference 2πr = ${C} cm.`, ...num(r, C, [C / 2, 2 * C, 2 * R, 4 * C].filter(v => v !== C), cm) };
          return { q: `The circumference of a circle is ${C} cm. What is its area?${TP}`, why: `2πr = ${C} gives r = ${R} cm, so the area πr² = ${fr(22, 7)} × ${R * R} = ${A} cm².`, ...num(r, A, [4 * A, 2 * A, A / 2, C * R].filter(v => v !== A), cm2) };
        }],
        [1, () => {
          const k = r.int(1, 10), R = 7 * k, j = r.int(2, 40), n = 25 * j, D = 11 * k * j, d = D % 1000 === 0 || (D > 1000 && D % 100 === 0) ? N(D / 1000) + ' km' : D + ' m';
          return { q: `The diameter of a wheel is ${2 * R} cm. How many complete revolutions will it make in covering ${d}?${TP}`, why: `One revolution covers πd = ${fr(22, 7)} × ${2 * R} = ${44 * k} cm. ${D * 100} ÷ ${44 * k} = ${n}.`, ...num(r, n, [2 * n, n / 2, 4 * n, n + 25].filter(v => Number.isInteger(v) && v !== n)) };
        }],
        [2, () => {
          const R = 7 * r.int(1, 4) * r.pick([1, 2, 3]), th = r.pick([30, 36, 45, 60, 72, 90, 120, 135, 150, 210, 240, 270]), it = r.int(0, 2), f = th / 360;
          const area = f * 22 * R * R / 7, arc = f * 44 * R / 7, V = [area, arc, arc + 2 * R][it];
          if (!Number.isInteger(V * 100)) return {};
          const W = [[22 * R * R / 7, 2 * area, (1 - f) * 22 * R * R / 7, arc * R], [2 * arc, arc / 2, arc + 2 * R, 44 * R / 7], [arc, arc + R, 2 * arc + 2 * R, 44 * R / 7 + 2 * R]][it];
          return { q: `A sector of a circle of radius ${R} cm has a central angle of ${th}°. What is its ${['area', 'arc length', 'perimeter'][it]}?${TP}`, why: `${['Area = θ/360 × πr²', 'Arc = θ/360 × 2πr', 'Perimeter = arc + 2r'][it]} = ${it === 2 ? `${N(arc)} + ${2 * R}` : `${th}/360 × ${it ? `2 × ${fr(22, 7)} × ${R}` : `${fr(22, 7)} × ${R}²`}`} = ${N(V)} ${it ? 'cm' : 'cm²'}.`, ...num(r, V, W.filter(v => Number.isInteger(v * 100) && v !== V), it ? cm : cm2) };
        }],
        [2, () => {
          const a = r.int(2, 9), b = a + r.int(1, 3), it = r.int(0, 2), rate = r.pick([2, 3, 5, 10]);
          const V = [7 * (b - a), 154 * (b * b - a * a), 154 * (b * b - a * a) * rate][it];
          return { q: `The inner and outer circumferences of a circular race track are ${44 * a} m and ${44 * b} m. What is ${['the width of the track', 'the area of the track', `the cost of levelling the track at ₹${rate} per m²`][it]}?${TP}`, why: `The radii are ${44 * a} ÷ (2π) = ${7 * a} m and ${7 * b} m. ${it ? `Area = π(${7 * b}² − ${7 * a}²) = ${154 * (b * b - a * a)} m²${it === 2 ? `; cost = ₹${V}` : ''}.` : `Width = ${7 * b} − ${7 * a} = ${V} m.`}`, ...num(r, V, [[14 * (b - a), 44 * (b - a), 3.5 * (b - a), 7 * b], [154 * (b - a) ** 2, 154 * b * b, 308 * (b * b - a * a), 22 * (b * b - a * a)], [154 * (b - a) ** 2 * rate, 154 * b * b * rate, 308 * (b * b - a * a) * rate, 77 * (b * b - a * a) * rate]][it].filter(v => clean(v) && v !== V), [m, m2, rs][it]) };
        }],
        [2, () => {
          const p = r.pick([5, 10, 20, 25, 30, 40, 50, 100]), dn = p < 100 && r() < .4, s = dn ? -1 : 1, it = r.int(0, 1), v = s * (2 * p + s * p * p / 100);
          return { q: `The radius of a circle is ${dn ? 'decreased' : 'increased'} by ${p}%. What is the percentage ${dn ? 'decrease' : 'increase'} in its ${it ? 'circumference' : 'area'}?`, why: it ? `Circumference is proportional to the radius, so it changes by the same ${p}%.` : `Area is proportional to r²: (1 ${dn ? '−' : '+'} ${p / 100})² = ${N((1 + s * p / 100) ** 2)}, a change of ${N(Math.abs(v))}%.`, ...num(r, it ? p : Math.abs(v), it ? [2 * p, p * p / 100 + 2 * p, p / 2, Math.abs(2 * p - p * p / 100)] : [2 * p, p, p * p / 100, Math.abs(2 * p - s * p * p / 100)], pc) };
        }],
        [2, () => {
          const k = r.int(1, 8), R = 7 * k, P = 36 * k;
          if (r() < .5) return { q: `What is the perimeter of a semicircular protractor of diameter ${2 * R} cm?${TP}`, why: `Perimeter = πr + 2r = ${22 * k} + ${2 * R} = ${P} cm.`, ...num(r, P, [22 * k, 44 * k, 22 * k + R, 44 * k + 2 * R].filter(v => v !== P), cm) };
          return { q: `The perimeter of a semicircle is ${P} cm. What is its radius?${TP}`, why: `πr + 2r = (${fr(36, 7)})r = ${P}, so r = ${R} cm.`, ...num(r, R, [2 * R, P / 4, 7 * P / 22, R + 7].filter(v => clean(v) && v !== R), cm) };
        }],
        [3, () => {
          const k = r.int(1, 5), it = r.int(0, 2), a = 14 * k, R = 7 * k;
          const V = [42 * k * k, 56 * k * k, 42 * k * k][it];
          const q = [`What is the area of the region inside a square of side ${a} cm but outside the circle inscribed in it?`, `A square is inscribed in a circle of radius ${R} cm. What is the area of the region inside the circle but outside the square?`, `Four circles, each of radius ${R} cm, touch one another so that their centres form a square. What is the area enclosed between the four circles?`][it];
          const why = [`${a}² − π × ${R}² = ${a * a} − ${154 * k * k} = ${V} cm².`, `The square's diagonal is ${2 * R} cm, so its area is ${2 * R * R} cm²; ${154 * k * k} − ${2 * R * R} = ${V} cm².`, `The square of side ${2 * R} cm minus four quarter circles (one full circle): ${4 * R * R} − ${154 * k * k} = ${V} cm².`][it];
          return { q: q + TP, why, ...num(r, V, [154 * k * k, 98 * k * k, 84 * k * k, 2 * R * R, a * a - 77 * k * k].filter(v => v !== V), cm2) };
        }],
        [3, () => {
          const l = r.pick([7, 14, 21, 28, 35, 42]), mn = r.pick([5, 10, 15, 20, 25, 30, 35, 40, 45]), it = r.int(0, 1), f = mn / 60;
          const V = it ? f * 44 * l / 7 : f * 22 * l * l / 7;
          if (!Number.isInteger(V * 100)) return {};
          return { q: `The minute hand of a clock is ${l} cm long. What is the ${it ? 'distance moved by its tip' : 'area swept by it'} in ${mn} minutes?${TP}`, why: `In ${mn} minutes the hand turns ${6 * mn}°, that is ${fr(mn, 60)} of a circle: ${fr(mn, 60)} × ${it ? `2π × ${l}` : `π × ${l}²`} = ${N(V)} ${it ? 'cm' : 'cm²'}.`, ...num(r, V, it ? [V * 2, V / 2, 22 * l / 7 * mn / 30 / 2 + l, 44 * l / 7] : [V * 2, V / 2, 22 * l * l / 7, f * 44 * l / 7 * l].filter(v => v !== V), it ? cm : cm2) };
        }],
        [3, () => {
          const [a, b, c] = r.pick(TRI.filter(t => t[2] <= 40)), it = r.int(0, 1);
          if (it) return { q: `The circumference of a circle is equal to the sum of the circumferences of two circles of radii ${a} cm and ${b} cm. What is its radius?`, why: `2πR = 2π(${a}) + 2π(${b}), so R = ${a + b} cm.`, ...num(r, a + b, [c, (a + b) / 2, Math.abs(b - a), 2 * (a + b)].filter(v => clean(v) && v !== a + b), cm) };
          return { q: `The area of a circle is equal to the sum of the areas of two circles of radii ${a} cm and ${b} cm. What is its radius?`, why: `πR² = π(${a}²) + π(${b}²) = π × ${c * c}, so R = ${c} cm.`, ...num(r, c, [a + b, (a + b) / 2, c + 1, b - a].filter(v => clean(v) && v > 0 && v !== c), cm) };
        }]
      ]);
    },
    solid: (r, lv) => {
      const cm2 = u('cm²'), cm3 = u('cm³'), m2 = u('m²'), m3 = u('m³'), cm = u('cm'), m = u('m'), TP = ` (Take π = ${fr(22, 7)})`;
      return T(r, lv, [
        [1, () => {
          const l = r.int(4, 20), b = r.int(3, l), h = r.int(2, 15), it = r.int(0, 2), rate = r.pick([5, 8, 10, 12, 15, 20, 25]);
          const V = [l * b * h, 2 * (l * b + b * h + h * l), 2 * h * (l + b) * rate][it], W = [[2 * (l * b + b * h + h * l), l * b + b * h + h * l, l * b * h * 2], [l * b * h, l * b + b * h + h * l, 2 * h * (l + b)], [2 * (l * b + b * h + h * l) * rate, h * (l + b) * rate, (2 * h * (l + b) + l * b) * rate]][it];
          if (it === 2) return { q: `A room is ${l} m long, ${b} m broad and ${h} m high. What is the cost of painting its four walls at ₹${rate} per m²?`, why: `Area of four walls = 2h(l + b) = 2 × ${h} × ${l + b} = ${2 * h * (l + b)} m²; cost = ₹${V}.`, ...num(r, V, W.filter(v => v !== V), rs) };
          return { q: `What is the ${it ? 'total surface area' : 'volume'} of a cuboid ${l} cm × ${b} cm × ${h} cm?`, why: it ? `2(lb + bh + hl) = 2(${l * b} + ${b * h} + ${h * l}) = ${V} cm².` : `l × b × h = ${V} cm³.`, ...num(r, V, W.filter(v => v !== V), it ? cm2 : cm3) };
        }],
        [1, () => {
          const a = r.int(2, 15), it = r.int(0, 2);
          if (it === 0) return { q: `The total surface area of a cube is ${6 * a * a} cm². What is its volume?`, why: `6a² = ${6 * a * a} gives a = ${a} cm, so the volume is ${a ** 3} cm³.`, ...num(r, a ** 3, [a * a, 6 * a ** 3, (a + 1) ** 3, 4 * a * a].filter(v => v !== a ** 3), cm3) };
          if (it === 1) return { q: `The volume of a cube is ${a ** 3} cm³. What is its total surface area?`, why: `a = ∛${a ** 3} = ${a} cm, so 6a² = ${6 * a * a} cm².`, ...num(r, 6 * a * a, [4 * a * a, a * a, 6 * a, 12 * a].filter(v => v !== 6 * a * a), cm2) };
          return { q: `The diagonal of a cube is ${surd(0, a)} cm. What is its volume?`, why: `Diagonal = a√3, so a = ${a} cm and the volume is ${a ** 3} cm³.`, ...num(r, a ** 3, [3 * a ** 3, a * a * 3, 6 * a * a, (a * a) * 2].filter(v => v !== a ** 3), cm3) };
        }],
        [2, () => {
          const [l, b, h, d] = r.pick(BOX), k = r.int(1, 3);
          return { q: `What is the length of the longest rod that can be placed inside a closed box measuring ${l * k} cm × ${b * k} cm × ${h * k} cm?`, why: `The longest rod lies along the diagonal: √(${l * k}² + ${b * k}² + ${h * k}²) = √${(d * k) ** 2} = ${d * k} cm.`, ...num(r, d * k, [(l + b + h) * k, Math.round(Math.sqrt((l * l + b * b) * k * k)), h * k + Math.round(Math.sqrt(l * l + b * b) * k), d * k + 1].filter(v => v !== d * k), cm) };
        }],
        [2, () => {
          const k = r.int(1, 4), R = 7 * k, h = r.int(2, 25), it = r.int(0, 3);
          const V = [154 * k * k * h, 44 * k * h, 44 * k * (R + h)][it % 3];
          if (it === 3) { const vol = 154 * k * k * h; return { q: `The volume of a right circular cylinder is ${vol} cm³ and its height is ${h} cm. What is the radius of its base?${TP}`, why: `πr²h = ${vol} gives r² = ${vol} × 7 ÷ (22 × ${h}) = ${R * R}, so r = ${R} cm.`, ...num(r, R, [2 * R, R * R, R / 2 + 7, Math.round(vol / (44 * h))].filter(v => clean(v) && v !== R), cm) }; }
          return { q: `What is the ${['volume', 'curved surface area', 'total surface area'][it]} of a right circular cylinder with base radius ${R} cm and height ${h} cm?${TP}`, why: `${['πr²h', '2πrh', '2πr(r + h)'][it]} = ${N(V)} ${it ? 'cm²' : 'cm³'}.`, ...num(r, V, [154 * k * k * h, 44 * k * h, 44 * k * (R + h), 22 * k * h, 308 * k * k * h].filter(v => v !== V), it ? cm2 : cm3) };
        }],
        [2, () => {
          const ri = r.int(2, 10), R = ri + r.int(1, 3), j = r.int(1, 6), h = 7 * j * r.pick([1, 2, 5, 10]), V = 22 * (R * R - ri * ri) * h / 7;
          return { q: `A hollow metal pipe is ${h} cm long. Its outer radius is ${R} cm and its inner radius ${ri} cm. What is the volume of metal in it?${TP}`, why: `π(R² − r²)h = ${fr(22, 7)} × (${R * R} − ${ri * ri}) × ${h} = ${N(V)} cm³.`, ...num(r, V, [22 * (R - ri) ** 2 * h / 7, 22 * R * R * h / 7, 44 * (R - ri) * h / 7 * R, 2 * V].filter(v => clean(v) && v !== V), cm3) };
        }],
        [2, () => {
          const [a, b, c, d] = r.pick(CUBES), it = r.int(0, 1);
          return { q: `Three solid cubes of edges ${a} cm, ${b} cm and ${c} cm are melted and recast into a single cube. What is ${it ? 'the total surface area of the new cube' : 'the edge of the new cube'}?`, why: `${a}³ + ${b}³ + ${c}³ = ${d ** 3} = ${d}³, so the edge is ${d} cm${it ? ` and the surface area 6 × ${d}² = ${6 * d * d} cm²` : ''}.`, ...(it ? num(r, 6 * d * d, [6 * (a * a + b * b + c * c), 6 * (a + b + c) ** 2, 4 * d * d, d ** 3].filter(v => v !== 6 * d * d), cm2) : num(r, d, [a + b + c, c + 1, d + 1, Math.round((a + b + c) / 2)].filter(v => v !== d), cm)) };
        }],
        [3, () => {
          const n = r.int(3, 10), s = r.pick([1, 2, 3]), it = r.int(0, 3), C = [(n - 2) ** 3, 6 * (n - 2) ** 2, 12 * (n - 2), 8];
          return { q: `A cube of edge ${n * s} cm is painted on all its faces and then cut into cubes of edge ${s} cm. How many of the small cubes have ${['no face', 'exactly one face', 'exactly two faces', 'exactly three faces'][it]} painted?`, why: `There are ${n} small cubes along each edge. Three faces: 8 corners; two faces: 12(n − 2) = ${C[2]}; one face: 6(n − 2)² = ${C[1]}; none: (n − 2)³ = ${C[0]}.`, ...num(r, C[it], [...C, n ** 3 - C[it], 6 * n * n, 12 * n].filter(v => v > 0 && v !== C[it])) };
        }],
        [3, () => {
          if (r() < .5) { const p = r.pick([10, 20, 30, 50, 100]), v = ((1 + p / 100) ** 3 - 1) * 100; return { q: `Each edge of a cube is increased by ${p}%. By what percentage does its volume increase?`, why: `(1 + ${p / 100})³ = ${N((1 + p / 100) ** 3)}, an increase of ${N(v)}%.`, ...num(r, v, [3 * p, ((1 + p / 100) ** 2 - 1) * 100, 3 * p + 3 * p * p / 100, p ** 3 / 1e4 + 3 * p].filter(x => clean(x) && x !== v), pc) }; }
          const a = r.pick([10, 20, 25, 50, 100]), b = r.pick([10, 20, 25, 40, 50]), v = ((1 + a / 100) ** 2 * (1 - b / 100) - 1) * 100;
          if (!clean(v) || Math.abs(v) < .01 || !Number.isInteger(v * 100)) return {};
          const c = x => `${N(Math.abs(x))}% ${x > 0 ? 'increase' : 'decrease'}`;
          return { q: `The radius of a cylinder is increased by ${a}% and its height is decreased by ${b}%. What is the effect on its volume?`, why: `Volume ∝ r²h: (1 + ${a / 100})² × (1 − ${b / 100}) = ${N(1 + v / 100)}, so the volume shows a ${c(v)}.`, ...tx(r, c(v), [c(a - b), c(2 * a - b), c(-v), c(((1 + a / 100) * (1 - b / 100) - 1) * 100)]) };
        }],
        [3, () => {
          const L = r.int(2, 15), H = 3 * r.int(1, 2), T = 10 * r.int(1, 4), n = 5 * L * (H * 100 / 7.5) * (T / 10);
          return { q: `How many bricks, each 20 cm × 10 cm × 7.5 cm, are needed to build a wall ${L} m long, ${H} m high and ${T} cm thick (ignore mortar)?`, why: `Wall = ${L * 100} × ${H * 100} × ${T} = ${L * H * T * 1e4} cm³; one brick = 1500 cm³; ${L * H * T * 1e4} ÷ 1500 = ${n}.`, ...num(r, n, [n * 10, n / 10, n / 2, n * 2].filter(v => Number.isInteger(v) && v !== n)) };
        }]
      ]);
    },
    solid2: (r, lv) => {
      const cm2 = u('cm²'), cm3 = u('cm³'), cm = u('cm'), TP = ` (Take π = ${fr(22, 7)})`, pi = s => v => (v === 1 ? '' : N(v)) + 'π ' + s;
      return T(r, lv, [
        [1, () => {
          const [R, h, l] = r.pick(CONE), it = r.int(0, 2), V = [l, 22 * R * l / 7, 22 * R * R * h / 21][it];
          return { q: `A right circular cone has base radius ${R} cm and height ${h} cm. What is its ${['slant height', 'curved surface area', 'volume'][it]}?${it ? TP : ''}`, why: `Slant height l = √(${R}² + ${h}²) = ${l} cm.${it === 1 ? ` Curved surface = πrl = ${N(V)} cm².` : it === 2 ? ` Volume = ⅓πr²h = ${N(V)} cm³.` : ''}`, ...num(r, V, [[R + h, h, l + 1, Math.abs(h - R)], [22 * R * h / 7, 22 * R * (R + l) / 7, 44 * R * l / 7, 11 * R * l / 7], [22 * R * R * h / 7, 22 * R * R * l / 21, 44 * R * R * h / 21, 11 * R * R * h / 21]][it].filter(v => clean(v) && v !== V), [cm, cm2, cm3][it]) };
        }],
        [1, () => {
          const R = 3 * r.int(1, 4), it = r.int(0, 2), S = 4 * R * R, V = 4 * R ** 3 / 3;
          if (it === 2) return { q: `The surface area of a sphere is ${S}π cm². What is its volume?`, why: `4πr² = ${S}π gives r = ${R} cm, so the volume ⁴⁄₃πr³ = ${V}π cm³.`, ...num(r, V, [4 * R ** 3, R ** 3, 2 * V, 2 * R ** 3].filter(v => v !== V), pi('cm³')) };
          return { q: `What is the ${it ? 'volume' : 'surface area'} of a sphere of radius ${R} cm?`, why: it ? `⁴⁄₃πr³ = ⁴⁄₃ × ${R ** 3}π = ${V}π cm³.` : `4πr² = 4 × ${R * R}π = ${S}π cm².`, ...num(r, it ? V : S, it ? [4 * R ** 3, R ** 3, 2 * V, S] : [2 * R * R, 3 * R * R, R * R, 4 * R].filter(v => v !== S), pi(it ? 'cm³' : 'cm²')) };
        }],
        [2, () => {
          const k = r.int(1, 5), R = 7 * k, it = r.int(0, 2);
          if (it === 2) { const s = 3 * r.int(1, 4), V = 2 * s ** 3 / 3; return { q: `What is the volume of a hemisphere of radius ${s} cm?`, why: `⅔πr³ = ⅔ × ${s ** 3}π = ${V}π cm³.`, ...num(r, V, [4 * s ** 3 / 3, s ** 3 / 3, 2 * s ** 3, 3 * s * s].filter(v => v !== V), pi('cm³')) }; }
          const V = [462, 308][it] * k * k;
          return { q: `What is the ${['total', 'curved'][it]} surface area of a solid hemisphere of radius ${R} cm?${TP}`, why: `${['Total surface = curved 2πr² + base πr² = 3πr²', 'Curved surface = 2πr²'][it]} = ${V} cm².`, ...num(r, V, [462 * k * k, 308 * k * k, 154 * k * k, 616 * k * k].filter(v => v !== V), cm2) };
        }],
        [2, () => {
          const it = r.int(0, 3);
          if (it === 0) { const s = r.int(1, 3), m = r.int(2, 5), R = s * m, n = m ** 3; return { q: `How many solid spheres of radius ${s} cm can be made by melting a solid sphere of radius ${R} cm?`, why: `Number = (${R}/${s})³ = ${n}.`, ...num(r, n, [m, m * m, 4 * m, n * 2].filter(v => v !== n)) }; }
          if (it === 1) { const R = r.int(2, 12), c = r.pick([1, 2]), h = 4 * R / (c * c); if (!clean(h)) return {}; return { q: `A solid sphere of radius ${R} cm is melted and recast into a right circular cone of base radius ${c * R} cm. What is the height of the cone?`, why: `⁴⁄₃πR³ = ⅓π(${c * R})²h gives h = 4 × ${R ** 3} ÷ ${(c * R) ** 2} = ${N(h)} cm.`, ...num(r, h, [h * 3 / 4, 4 * R / c, 2 * R, R / c].filter(v => clean(v) && v !== h), cm) }; }
          if (it === 2) { const s = r.int(1, 3), p = r.int(1, 4) * 2, q = r.int(2, 12), n = 3 * p * p * q / (4 * s); if (!Number.isInteger(n)) return {}; return { q: `A solid cylinder of radius ${p * s} cm and height ${q * s} cm is melted and made into spheres of radius ${s} cm each. How many spheres are made?`, why: `π(${p * s})² × ${q * s} ÷ ⁴⁄₃π(${s})³ = ${(p * s) ** 2 * q * s} × 3 ÷ ${4 * s ** 3} = ${n}.`, ...num(r, n, [n * 4 / 3, n / 3, n * 2, p * p * q].filter(v => Number.isInteger(v) && v !== n)) }; }
          const R = r.pick([3, 6, 9]), w = r.pick([0.1, 0.2, 0.3]), L = 4 * R ** 3 / (3 * w * w) / 100;
          if (!Number.isInteger(L * 10)) return {};
          return { q: `A solid metal sphere of radius ${R} cm is drawn into a wire of radius ${N(w)} cm. What is the length of the wire?`, why: `⁴⁄₃πR³ = πw²L gives L = 4 × ${R ** 3} ÷ (3 × ${N(w * w)}) cm = ${N(L)} m.`, ...num(r, L, [L * 3 / 4, L * 10, L / 10, L * 2].filter(v => clean(v) && v !== L), u('m')) };
        }],
        [2, () => {
          const it = r.int(0, 3);
          if (it === 0) { const a = r.int(1, 5), b = r.int(a + 1, 7), vol = r() < .5; if (gcd(a, b) !== 1) return {}; return { q: `The radii of two spheres are in the ratio ${a} : ${b}. What is the ratio of their ${vol ? 'volumes' : 'surface areas'}?`, why: `${vol ? 'Volume' : 'Surface area'} varies as r${vol ? '³' : '²'}: ${rt(vol ? a ** 3 : a * a, vol ? b ** 3 : b * b)}.`, ...tx(r, rt(vol ? a ** 3 : a * a, vol ? b ** 3 : b * b), [rt(a, b), rt(vol ? a * a : a ** 3, vol ? b * b : b ** 3), rt(2 * a, 3 * b) === rt(a, b) ? rt(a + 1, b + 1) : rt(a * 2, b * 3), rt(b * b, a * a)]) }; }
          if (it === 1) { const a = r.int(1, 5), b = r.int(1, 5), c = r.int(1, 5), d = r.int(1, 5); if (a === b || c === d) return {}; return { q: `The base radii of two cones are in the ratio ${a} : ${b} and their heights in the ratio ${c} : ${d}. What is the ratio of their volumes?`, why: `V ∝ r²h: ${a * a} × ${c} : ${b * b} × ${d} = ${rt(a * a * c, b * b * d)}.`, ...tx(r, rt(a * a * c, b * b * d), [rt(a * c, b * d), rt(a * c * c, b * d * d), rt(a * a * d, b * b * c), rt(a * a, b * b)]) }; }
          if (it === 2) return { q: 'A cylinder, a hemisphere and a cone stand on equal circular bases and have the same height (equal to the radius). What is the ratio of their volumes?', why: 'πr³ : ⅔πr³ : ⅓πr³ = 3 : 2 : 1.', ...tx(r, '3 : 2 : 1', ['1 : 2 : 3', '3 : 1 : 2', '2 : 3 : 1', '1 : 1 : 1']) };
          const o = r.pick([['a sphere', 'volume and surface area', 3, '⁴⁄₃πr³ = 4πr² gives r = 3'], ['a cube', 'volume and total surface area', 6, 'a³ = 6a² gives a = 6'], ['a hemisphere', 'volume and curved surface area', 3, '⅔πr³ = 2πr² gives r = 3'], ['a right circular cylinder', 'volume and curved surface area', 2, 'πr²h = 2πrh gives r = 2']]);
          return { q: `The ${o[1]} of ${o[0]} are numerically equal. What is its ${o[0] === 'a cube' ? 'edge' : 'radius'}?`, why: `${o[3]} units.`, ...num(r, o[2], [1, 2, 3, 4, 6, 9].filter(v => v !== o[2]), v => N(v) + ' units') };
        }],
        [3, () => {
          const s = r.int(1, 3), Rr = s * r.int(2, 6), n = r.int(2, 12), h = n * 4 * s ** 3 / (3 * Rr * Rr);
          if (!Number.isInteger(h * 100)) return {};
          return { q: `${n} solid spherical balls, each of radius ${s} cm, are dropped into a cylindrical vessel of base radius ${Rr} cm partly filled with water. By how much does the water level rise?`, why: `Rise × π × ${Rr}² = ${n} × ⁴⁄₃π × ${s}³, so the rise is ${n * 4 * s ** 3} ÷ (3 × ${Rr * Rr}) = ${N(h)} cm.`, ...num(r, h, [h * 3, h * 3 / 4, h * Rr / s, n * s ** 3 / (Rr * Rr)].filter(v => clean(v) && Number.isInteger(v * 100) && v !== h), cm) };
        }],
        [3, () => {
          const k = r.int(1, 4), big = r() < .5, rr = (big ? 4 : 3) * k, h = (big ? 3 : 4) * k, L = 5 * k, th = big ? 288 : 216, it = r.int(0, 2);
          const V = [rr, h, rr * L][it];
          return { q: `A sector of a circle of radius ${L} cm with central angle ${th}° is bent to form a cone (the radii joined). What is ${['the radius of the base of the cone', 'the height of the cone', 'the curved surface area of the cone'][it]}?`, why: `Arc = ${th}/360 × 2π × ${L} = 2π × ${rr}, so the base radius is ${rr} cm and the slant height ${L} cm. Height = √(${L}² − ${rr}²) = ${h} cm; curved surface = π × ${rr} × ${L} = ${rr * L}π cm².`, ...(it === 2 ? num(r, V, [rr * h, 2 * rr * L, L * L, h * L].filter(v => v !== V), pi('cm²')) : num(r, V, [rr, h, L, Math.round(L * th / 360), 2 * rr].filter(v => v !== V), cm)) };
        }],
        [3, () => {
          const [d, h, l] = r.pick(TRI.filter(t => t[2] <= 30).flatMap(t => [t, [t[1], t[0], t[2]]])), ri = r.int(1, 10), R = ri + d, it = r.int(0, 2), vol = (R * R + R * ri + ri * ri) * h / 3;
          if (it === 0 && !Number.isInteger(vol)) return {};
          const V = [vol, l, (R + ri) * l][it];
          return { q: `A frustum of a right circular cone has radii ${R} cm and ${ri} cm at its two ends and height ${h} cm. What is its ${['volume', 'slant height', 'curved surface area'][it]}?`, why: [`⅓πh(R² + Rr + r²) = ⅓π × ${h} × (${R * R} + ${R * ri} + ${ri * ri}) = ${N(vol)}π cm³.`, `l = √(h² + (R − r)²) = √(${h}² + ${d}²) = ${l} cm.`, `Slant height = √(${h}² + ${d}²) = ${l} cm; curved surface = π(R + r)l = ${(R + ri) * l}π cm².`][it], ...(it === 1 ? num(r, l, [h + d, Math.round(Math.sqrt(h * h + (R + ri) ** 2)), l + 1, h].filter(v => v !== l), cm) : num(r, V, it ? [(R + ri) * h, (R - ri) * l, 2 * (R + ri) * l, (R * R + ri * ri) * l / l * h].filter(v => clean(v) && v !== V) : [(R * R + ri * ri) * h / 3, (R * R + R * ri + ri * ri) * h, (R * R - ri * ri) * h / 3, vol + R * ri].filter(v => clean(v) && v !== V), pi(it ? 'cm²' : 'cm³'))) };
        }]
      ]);
    },
    linksolid: (r, lv) => {
      const H = 'Consider the following for the next three items:<br>', k = r.int(0, 2), item = s => `<br><br><b>Item ${k + 1} of 3.</b> ${s}`, TP = ` (Take π = ${fr(22, 7)})`, pi = s => v => (v === 1 ? '' : N(v)) + 'π ' + s;
      return T(r, lv, [
        [1, () => {
          const l = r.int(3, 12), b = r.int(2, l), h = r.int(1, 6), V = [l * b * h * 1000, 2 * h * (l + b), l * b + 2 * h * (l + b)][k];
          const W = [[l * b * h * 100, l * b * h * 10000, l * b * h * 1000 / 2], [h * (l + b), 2 * (l * b + b * h + h * l), l * b + 2 * h * (l + b)], [2 * (l * b + b * h + h * l), 2 * h * (l + b), l * b + h * (l + b)]][k];
          return { q: `${H}An open rectangular tank (no lid) is ${l} m long, ${b} m broad and ${h} m deep.${item(['How many litres of water can it hold?', 'What is the area of its four side walls?', 'What area of metal sheet is needed to make it?'][k])}`, why: [`Volume = ${l * b * h} m³, and 1 m³ = 1000 litres, so ${V} litres.`, `Four walls = 2h(l + b) = 2 × ${h} × ${l + b} = ${V} m².`, `Base + four walls = ${l * b} + ${2 * h * (l + b)} = ${V} m² (no lid).`][k], ...num(r, V, W.filter(v => v !== V), k ? u('m²') : u('litres')) };
        }],
        [2, () => {
          const j = r.int(1, 4), R = 7 * j, h = r.int(3, 30), V = [44 * j * h, 44 * j * (R + h), 154 * j * j * h][k];
          return { q: `${H}A closed right circular cylinder has base radius ${R} cm and height ${h} cm.${TP}${item(['What is its curved surface area?', 'What is its total surface area?', 'What is its volume?'][k])}`, why: [`2πrh = 2 × ${fr(22, 7)} × ${R} × ${h} = ${V} cm².`, `2πr(r + h) = 2 × ${fr(22, 7)} × ${R} × ${R + h} = ${V} cm².`, `πr²h = ${fr(22, 7)} × ${R * R} × ${h} = ${V} cm³.`][k], ...num(r, V, [44 * j * h, 44 * j * (R + h), 154 * j * j * h, 22 * j * h, 44 * j * (2 * R + h)].filter(v => v !== V), k === 2 ? u('cm³') : u('cm²')) };
        }],
        [2, () => {
          const [R, h, l] = r.pick(CONE), V = [l, 22 * R * l / 7, 22 * R * R * h / 21][k];
          return { q: `${H}A right circular cone has base radius ${R} cm and height ${h} cm.${TP}${item(['What is its slant height?', 'What is its curved surface area?', 'What is its volume?'][k])}`, why: `Slant height = √(${R}² + ${h}²) = ${l} cm.${k === 1 ? ` Curved surface = πrl = ${N(V)} cm².` : k === 2 ? ` Volume = ⅓πr²h = ${N(V)} cm³.` : ''}`, ...num(r, V, [[R + h, l + 1, Math.abs(h - R), h + 1], [22 * R * h / 7, 22 * R * (R + l) / 7, 44 * R * l / 7], [22 * R * R * h / 7, 22 * R * R * l / 21, 11 * R * R * h / 21]][k].filter(v => clean(v) && v !== V), [u('cm'), u('cm²'), u('cm³')][k]) };
        }],
        [3, () => {
          const [R, h, l] = r.pick(TRI.filter(t => t[2] <= 30).flatMap(t => [t, [t[1], t[0], t[2]]])), vol = R * R * (2 * R + h) / 3;
          if (!Number.isInteger(vol)) return {};
          const V = [R + h, R * (2 * R + l), vol][k];
          return { q: `${H}A toy is a solid hemisphere of radius ${R} cm with a right circular cone of the same radius and height ${h} cm mounted on its flat face.${item(['What is the total height of the toy?', 'What is the total surface area of the toy?', 'What is the volume of the toy?'][k])}`, why: [`Height = radius of the hemisphere + height of the cone = ${R} + ${h} = ${V} cm.`, `Slant height = √(${R}² + ${h}²) = ${l} cm. Surface = 2πr² + πrl = π × ${R} × (${2 * R} + ${l}) = ${V}π cm².`, `⅔πr³ + ⅓πr²h = ⅓π × ${R * R} × (${2 * R} + ${h}) = ${V}π cm³.`][k], ...(k === 0 ? num(r, V, [R + l, 2 * R + h, h, l + R + h].filter(v => v !== V), u('cm')) : k === 1 ? num(r, V, [R * (3 * R + l), R * (2 * R + h), R * (R + l), 2 * R * (R + l)].filter(v => v !== V), pi('cm²')) : num(r, V, [R * R * (2 * R + h), R * R * (4 * R + h) / 3, R * R * (R + h) / 3, R * R * (2 * R + 2 * h) / 3].filter(v => clean(v) && v !== V), pi('cm³'))) };
        }]
      ]);
    },
    /* ---------- statistics ---------- */
    stats: (r, lv) => {
      const sum = a => a.reduce((x, y) => x + y, 0);
      return T(r, lv, [
        [1, () => {
          const n = r.int(7, 10), xs = Array.from({ length: n }, () => r.int(10, 70)), s = [...xs].sort((a, b) => a - b), h = n >> 1;
          const med = n % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
          return { q: `What is the median of the data ${xs.join(', ')}?`, why: `In order: ${s.join(', ')}. ${n % 2 ? `The middle (${nth(h + 1)}) value is ${med}.` : `The median is the mean of the ${nth(h)} and ${nth(h + 1)} values: (${s[h - 1]} + ${s[h]}) ÷ 2 = ${N(med)}.`}`, ...num(r, med, [xs[h], xs[h - 1], n % 2 ? (s[h - 1] + s[h]) / 2 : s[h], s[h - 1], sum(xs) / n, (s[0] + s[n - 1]) / 2].filter(v => clean(v) && v !== med)) };
        }],
        [1, () => {
          const v = r.sample(Array.from({ length: 50 }, (_, i) => i + 5), 6), xs = r.shuffle([v[0], v[0], v[0], v[1], v[1], v[2], v[2], v[3], v[4], v[5]]), s = [...xs].sort((a, b) => a - b);
          return { q: `What is the mode of the data ${xs.join(', ')}?`, why: `${v[0]} occurs three times, more often than any other value.`, ...num(r, v[0], [v[1], v[2], (s[4] + s[5]) / 2, Math.max(...xs), sum(xs) / 10].filter(x => clean(x) && x !== v[0])) };
        }],
        [1, () => {
          const n = r.int(8, 40), k = r.int(0, 3), m = r.int(3, 9);
          const V = [(n + 1) / 2, n, n + 1, m * (n + 1) / 2][k], nm = ['the first ' + n + ' natural numbers', 'the first ' + n + ' odd natural numbers', 'the first ' + n + ' even natural numbers', `the first ${n} multiples of ${m}`][k];
          return { q: `What is the mean of ${nm}?`, why: ['Sum = n(n + 1)/2, so the mean is (n + 1)/2', 'Sum = n², so the mean is n', 'Sum = n(n + 1), so the mean is n + 1', `Sum = ${m} × n(n + 1)/2, so the mean is ${m}(n + 1)/2`][k] + ` = ${N(V)}.`, ...num(r, V, [[n / 2, n, (n - 1) / 2, n + 1], [n + 1, (n + 1) / 2, 2 * n - 1, n - 1], [n, 2 * n, n + 2, (n + 1) / 2], [m * n / 2, m * (n - 1) / 2, (n + 1) / 2, m * n]][k].filter(v => clean(v) && v !== V)) };
        }],
        [2, () => {
          const n = r.int(5, 12), m1 = r.int(15, 60), add = r() < .5, m2 = m1 + (add ? 1 : -1) * r.int(1, 5), x = add ? (n + 1) * m2 - n * m1 : n * m1 - (n - 1) * m2;
          if (x <= 0) return {};
          return { q: add ? `The mean of ${n} numbers is ${m1}. When one more number is included, the mean becomes ${m2}. What is the new number?` : `The mean of ${n} numbers is ${m1}. If one number is excluded, the mean of the rest is ${m2}. What is the excluded number?`, why: add ? `${n + 1} × ${m2} − ${n} × ${m1} = ${(n + 1) * m2} − ${n * m1} = ${x}.` : `${n} × ${m1} − ${n - 1} × ${m2} = ${n * m1} − ${(n - 1) * m2} = ${x}.`, ...num(r, x, [m2 - m1 + m1, Math.abs(m1 - m2) * n, add ? n * m2 - n * m1 + m1 : (n - 1) * m1 - (n - 1) * m2 + m1, x + n].filter(v => v > 0 && v !== x)) };
        }],
        [2, () => {
          const mean = r.int(20, 60), med = mean + r.int(-6, 6), mode = 3 * med - 2 * mean, k = r.int(0, 2);
          if (med === mean || mode <= 0) return {};
          const giv = [`the mean is ${mean} and the median is ${med}`, `the mode is ${mode} and the mean is ${mean}`, `the mode is ${mode} and the median is ${med}`][k], ask = ['mode', 'median', 'mean'][k], V = [mode, med, mean][k];
          const W = [[3 * mean - 2 * med, 2 * med - mean, (med + mean) / 2, mode + 2], [(mode + 2 * mean) / 2, (mode + mean) / 2, 3 * mean - 2 * mode, med + 2], [(3 * med - mode) / 3, 3 * med - 2 * mode, (mode + med) / 2, mean + 2]][k];
          return cbd(r, { q: `For a moderately skewed distribution, ${giv}. Using the empirical relation, what is the ${ask}?`, why: `Mode = 3 × Median − 2 × Mean: ${mode} = 3 × ${med} − 2 × ${mean}.`, ...num(r, V, W.filter(v => clean(v) && v > 0 && v !== V)) }, .3);
        }],
        [2, () => {
          const n = r.pick([10, 20, 25, 40, 50]), m = r.int(20, 80), b = r.int(10, 99), w = r.int(10, 99), V = (n * m - w + b) / n;
          if (b === w || !Number.isInteger(V * 100)) return {};
          return { q: `The mean of ${n} observations was found to be ${m}. Later it was noticed that one observation ${b} had been wrongly copied as ${w}. What is the correct mean?`, why: `Correct total = ${n * m} − ${w} + ${b} = ${n * m - w + b}; ÷ ${n} = ${N(V)}.`, ...num(r, V, [m + b - w, (n * m + b) / n, (n * m - b + w) / n, m].filter(v => clean(v) && v > 0 && v !== V)) };
        }],
        [2, () => {
          const m = r.int(10, 50), s = r.int(2, 9), k = r.pick([2, 3, 4, 5, -2, -3]), c = r.int(2, 20), it = r.int(0, 3), y = `${k < 0 ? '−' : ''}${Math.abs(k)}x + ${c}`;
          const giv = `The mean of a set of observations x is ${m} and their standard deviation is ${s}. Each observation is changed to ${y}.`;
          if (it === 3) return { q: `The mean of a set of observations x is ${m}. Each observation is changed to ${y}. What is the median of the new observations?`, why: 'Only the mean of the old data is known, not the median, so the new median cannot be found.', ...tx(r, 'Cannot be determined', [N(k * m + c), N(m), N(k * m)]) };
          const V = [k * m + c, Math.abs(k) * s, k * k * s * s][it];
          return { q: `${giv} What is the ${['mean', 'standard deviation', 'variance'][it]} of the new observations?`, why: `Multiplying by ${N(k)} multiplies the mean by ${N(k)} and the standard deviation by ${Math.abs(k)}; adding ${c} shifts the mean only. New mean ${N(k * m + c)}, SD ${Math.abs(k) * s}, variance ${k * k * s * s}.`, ...num(r, V, [[k * m, m + c, Math.abs(k) * m + c, k * m - c], [Math.abs(k) * s + c, k * k * s, s, s + c], [k * k * s, Math.abs(k) * s * s, s * s, k * k * s * s + c]][it].filter(v => clean(v) && v > 0 && v !== V), N, it === 0) };
        }],
        [3, () => {
          const n = r.pick([5, 7, 11, 13, 17]), d = r.int(1, 5), a = r.int(1, 20), xs = Array.from({ length: n }, (_, i) => a + i * d), V = d * d * (n * n - 1) / 12, sd = r() < .3 && Number.isInteger(Math.sqrt(V));
          return { q: `What is the ${sd ? 'standard deviation' : 'variance'} of ${n > 7 ? `the ${n} numbers ${xs.slice(0, 3).join(', ')}, …, ${xs[n - 1]} (in steps of ${d})` : xs.join(', ')}?`, why: `For n terms in arithmetic progression with common difference d, variance = d²(n² − 1)/12 = ${d * d} × ${n * n - 1}/12 = ${V}${sd ? `, so the SD is ${Math.sqrt(V)}` : ''}.`, ...num(r, sd ? Math.sqrt(V) : V, (sd ? [V, Math.sqrt(V) + 1, d * Math.sqrt(n), d * (n - 1) / 2] : [d * (n * n - 1) / 12, d * d * (n * n - 1) / 12 * n / (n - 1), (n * n - 1) / 12, d * d * (n + 1) / 12 * n, V * 2]).filter(v => clean(v) && v !== (sd ? Math.sqrt(V) : V))) };
        }],
        [3, () => {
          const d = r.pick([1, 2, 5, 10]), x0 = d * r.int(1, 5), xs = Array.from({ length: 5 }, (_, i) => x0 + i * d), fs = xs.map(() => r.int(2, 14)), j = r.int(0, 4), M = sum(xs.map((x, i) => x * fs[i])) / sum(fs);
          if (!Number.isInteger(M * 10)) return {};
          return { q: `The mean of the following frequency distribution is ${N(M)}. What is the value of p?<br>${tbl([['x', ...xs], ['f', ...fs.map((f, i) => i === j ? 'p' : f)]])}`, why: `Σfx = ${N(M)} × Σf: ${sum(xs.map((x, i) => i === j ? 0 : x * fs[i]))} + ${xs[j]}p = ${N(M)}(${sum(fs) - fs[j]} + p), which gives p = ${fs[j]}.`, ...num(r, fs[j], [fs[j] + 1, fs[j] - 1, fs[j] + 2, fs[j] - 2, fs[(j + 1) % 5]].filter(v => v > 0 && v !== fs[j])) };
        }],
        [3, () => {
          const xs = Array.from({ length: 6 }, (_, i) => 10 + 5 * i + (r() < .5 ? 0 : 5 * i)), fs = xs.map(() => r.int(2, 15)), Nn = sum(fs), e = xs.flatMap((x, i) => Array(fs[i]).fill(x)), med = Nn % 2 ? e[(Nn - 1) / 2] : (e[Nn / 2 - 1] + e[Nn / 2]) / 2;
          const mode = xs[fs.indexOf(Math.max(...fs))], mean = sum(e) / Nn;
          if (new Set(xs).size < 6 || xs.some((x, i) => i && x <= xs[i - 1])) return {};
          let c = 0; const cf = fs.map(f => (c += f));
          return { q: `What is the median of the following distribution?<br>${tbl([['x', ...xs], ['f', ...fs]])}`, why: `N = ${Nn}; cumulative frequencies are ${cf.join(', ')}. The ${Nn % 2 ? `${nth((Nn + 1) / 2)} value` : `${nth(Nn / 2)} and ${nth(Nn / 2 + 1)} values`} ${Nn % 2 ? 'is' : 'give'} ${N(med)}.`, ...num(r, med, [mode, (xs[2] + xs[3]) / 2, xs[2], xs[3], mean].filter(v => clean(v) && v !== med)) };
        }],
        [3, () => {
          const n1 = r.int(2, 8) * 5, n2 = r.int(2, 8) * 5, m1 = r.int(30, 80), m2 = r.int(30, 80), M = (n1 * m1 + n2 * m2) / (n1 + n2), rev = r() < .5;
          if (m1 === m2 || n1 === n2 || !Number.isInteger(M * 10)) return {};
          if (rev) return { q: `Section A has ${n1} students and Section B has ${n2}. The mean mark of Section A is ${m1} and that of both sections together is ${N(M)}. What is the mean mark of Section B?`, why: `${n1 + n2} × ${N(M)} − ${n1} × ${m1} = ${N((n1 + n2) * M - n1 * m1)}; ÷ ${n2} = ${m2}.`, ...num(r, m2, [2 * M - m1, M, (M * (n1 + n2) - m1) / n2, m2 + 2].filter(v => clean(v) && v > 0 && v !== m2)) };
          return { q: `The mean mark of ${n1} students in Section A is ${m1} and that of ${n2} students in Section B is ${m2}. What is the mean mark of all the students together?`, why: `(${n1} × ${m1} + ${n2} × ${m2}) ÷ ${n1 + n2} = ${n1 * m1 + n2 * m2} ÷ ${n1 + n2} = ${N(M)}.`, ...num(r, M, [(m1 + m2) / 2, (n1 * m2 + n2 * m1) / (n1 + n2), M + 1, (n1 * m1 + n2 * m2) / 2 / 10].filter(v => clean(v) && Number.isInteger(v * 100) && v !== M)) };
        }]
      ]);
    },
    datatab: (r, lv) => {
      const sum = a => a.reduce((x, y) => x + y, 0);
      return T(r, lv, [
        [1, () => {
          const S = series(r), k = r.int(0, 1), av = sum(S.vs) / 5, cnt = S.vs.filter(v => v > av).length;
          if (k === 0) return { q: `Study the table and answer the question.<br>${S.t}What was the average per year over the five years (in ${S.unit})?`, why: `Total = ${sum(S.vs)}; ÷ 5 = ${N(av)}.`, ...num(r, av, [sum(S.vs) / 4, (S.vs[0] + S.vs[4]) / 2, (Math.max(...S.vs) + Math.min(...S.vs)) / 2, S.vs[2]].filter(v => clean(v) && v !== av)) };
          return { q: `Study the table and answer the question.<br>${S.t}In how many of these years was the figure above the five-year average?`, why: `Average = ${sum(S.vs)} ÷ 5 = ${N(av)}; ${cnt} of the values exceed it.`, ...num(r, cnt, [0, 1, 2, 3, 4, 5].filter(v => v !== cnt)) };
        }],
        [1, () => {
          const P = spend(r); if (!P) return {};
          const T0 = r.pick([20000, 25000, 40000, 50000, 60000, 80000]), i = r.int(0, 5), j = (i + r.int(1, 5)) % 6, k = r.int(0, 2), V = [P.ps[i] * 3.6, P.ps[i] * T0 / 100, Math.abs(P.ps[i] - P.ps[j]) * T0 / 100][k];
          if (k === 2 && P.ps[i] === P.ps[j]) return {};
          const hi = P.ps[i] > P.ps[j] ? i : j, lo = hi === i ? j : i;
          return { q: `A family spends its monthly income of ₹${T0} as shown.<br>${P.t}${['If the data are shown in a pie chart, what is the central angle of the sector for ' + P.ks[i] + '?', 'How much does the family spend on ' + P.ks[i] + ' each month?', `How much more is spent on ${P.ks[hi]} than on ${P.ks[lo]} each month?`][k]}`, why: [`${P.ps[i]}% of 360° = ${N(V)}°.`, `${P.ps[i]}% of ₹${T0} = ₹${N(V)}.`, `(${P.ps[hi]} − ${P.ps[lo]})% of ₹${T0} = ₹${N(V)}.`][k], ...num(r, V, [[P.ps[i] * 3, P.ps[i] * 1.8, P.ps[j] * 3.6, 100 - P.ps[i]], [P.ps[j] * T0 / 100, P.ps[i] * T0 / 1000, (100 - P.ps[i]) * T0 / 100], [P.ps[hi] * T0 / 100, (P.ps[hi] + P.ps[lo]) * T0 / 100, Math.abs(P.ps[i] - P.ps[j]) * 360 / 100]][k].filter(v => clean(v) && v > 0 && v !== V), k ? rs : v => N(v) + '°') };
        }],
        [2, () => {
          const S = series(r), i = r.int(0, 3), j = r.int(i + 1, 4), a = S.vs[i], b = S.vs[j], V = (b - a) / a * 100;
          if (b <= a || !Number.isInteger(V * 100)) return {};
          return { q: `Study the table and answer the question.<br>${S.t}What was the percentage increase from ${S.ys[i]} to ${S.ys[j]}?`, why: `(${b} − ${a}) ÷ ${a} × 100 = ${N(V)}%.`, ...num(r, V, [(b - a) / b * 100, b - a, b / a * 100, V / (j - i)].filter(v => clean(v) && Number.isInteger(v * 100) && v !== V), pc) };
        }],
        [2, () => {
          const S = series(r), g = S.vs.slice(1).map((v, i) => (v - S.vs[i]) / S.vs[i] * 100), best = Math.max(...g), at = g.indexOf(best);
          if (g.filter(x => x > best - 3).length > 1 || best <= 0) return {};
          const absAt = S.vs.slice(1).map((v, i) => v - S.vs[i]).reduce((m, x, i, a) => x > a[m] ? i : m, 0);
          return { q: `Study the table and answer the question.<br>${S.t}In which year was the percentage increase over the previous year the highest?`, why: `The increases are ${g.map((x, i) => `${S.ys[i + 1]}: ${N(Math.round(x * 10) / 10)}%`).join(', ')}${absAt !== at ? `. (The biggest rise in absolute terms, in ${S.ys[absAt + 1]}, is not the biggest in percentage terms.)` : ''}.`, ...tx(r, String(S.ys[at + 1]), S.ys.slice(1).filter((_, i) => i !== at).map(String)) };
        }],
        [2, () => {
          const D = trade(r), k = r.int(0, 2), d = D.A.map((a, i) => a - D.B[i]);
          if (k === 0) { const big = Math.max(...d.map(Math.abs)), at = d.map(Math.abs).indexOf(big); if (d.filter(x => Math.abs(x) === big).length > 1) return {}; return { q: `The table shows the exports and imports of a country.<br>${D.t}In which year was the difference between exports and imports the greatest?`, why: `The differences are ${d.map((x, i) => `${D.ys[i]}: ${Math.abs(x)}`).join(', ')}; the largest is in ${D.ys[at]}.`, ...tx(r, String(D.ys[at]), D.ys.filter((_, i) => i !== at).map(String)) }; }
          if (k === 1) { const c = d.filter(x => x > 0).length; return { q: `The table shows the exports and imports of a country.<br>${D.t}In how many years did exports exceed imports?`, why: `Exports were higher in ${c} of the five years.`, ...num(r, c, [0, 1, 2, 3, 4, 5].filter(v => v !== c)) }; }
          const V = sum(D.B) / 5;
          return { q: `The table shows the exports and imports of a country.<br>${D.t}What were the average annual imports over the five years?`, why: `Total imports = ${sum(D.B)}; ÷ 5 = ₹${N(V)} crore.`, ...num(r, V, [sum(D.A) / 5, (sum(D.A) + sum(D.B)) / 10, sum(D.B) / 4, (D.B[0] + D.B[4]) / 2].filter(v => clean(v) && v !== V), v => '₹' + N(v) + ' crore') };
        }],
        [3, () => {
          const cls = ['VI', 'VII', 'VIII', 'IX', 'X'], B = cls.map(() => 5 * r.int(4, 16)), G2 = cls.map(() => 5 * r.int(4, 16)), k = r.int(0, 2), i = r.int(0, 4);
          const t = tbl([['Class', 'Boys', 'Girls'], ...cls.map((c, j) => [c, B[j], G2[j]])]);
          if (k === 0) { const V = G2[i] / (B[i] + G2[i]) * 100; if (!Number.isInteger(V * 100)) return {}; return { q: `The table shows the number of students in a school.<br>${t}What percentage of the students of Class ${cls[i]} are girls?`, why: `${G2[i]} ÷ ${B[i] + G2[i]} × 100 = ${N(V)}%.`, ...num(r, V, [G2[i] / B[i] * 100, B[i] / (B[i] + G2[i]) * 100, G2[i] / sum(G2) * 100, V + 5].filter(v => clean(v) && Number.isInteger(v * 100) && v !== V), pc) }; }
          if (k === 1) return { q: `The table shows the number of students in a school.<br>${t}What is the ratio of the total number of boys to the total number of girls?`, why: `Boys ${sum(B)}, girls ${sum(G2)}: ${rt(sum(B), sum(G2))}.`, ...tx(r, rt(sum(B), sum(G2)), [rt(sum(G2), sum(B)), rt(sum(B) + 5, sum(G2)), rt(sum(B), sum(G2) + 5), rt(B[0], G2[0])].filter(x => x !== rt(sum(B), sum(G2)))) };
          const tot = B.map((b, j) => b + G2[j]), mx = Math.max(...tot); if (tot.filter(x => x === mx).length > 1) return {};
          const V = mx - Math.min(...tot);
          return { q: `The table shows the number of students in a school.<br>${t}By how many students does the largest class exceed the smallest class?`, why: `Class totals: ${tot.join(', ')}. ${mx} − ${Math.min(...tot)} = ${V}.`, ...num(r, V, [Math.max(...B) - Math.min(...B), Math.max(...G2) - Math.min(...G2), V + 5, V + 10].filter(v => v > 0 && v !== V)) };
        }]
      ]);
    },
    linkdata: (r, lv) => {
      const H = 'Consider the following for the next three items:<br>', k = r.int(0, 2), item = s => `<br><b>Item ${k + 1} of 3.</b> ${s}`, sum = a => a.reduce((x, y) => x + y, 0);
      return T(r, lv, [
        [1, () => {
          const S = series(r), av = sum(S.vs) / 5, cnt = S.vs.filter(v => v > av).length, i = r.int(0, 3), j = r.int(i + 1, 4), a = S.vs[i], b = S.vs[j], g = (b - a) / a * 100;
          if (k === 1 && (b <= a || !Number.isInteger(g * 100))) return {};
          const sub = [`What was the average per year over the five years (in ${S.unit})?`, `What was the percentage increase from ${S.ys[i]} to ${S.ys[j]}?`, 'In how many of these years was the figure above the five-year average?'][k];
          const why = [`Total = ${sum(S.vs)}; ÷ 5 = ${N(av)}.`, `(${b} − ${a}) ÷ ${a} × 100 = ${N(g)}%.`, `Average = ${N(av)}; ${cnt} of the values exceed it.`][k];
          const res = k === 0 ? num(r, av, [sum(S.vs) / 4, (S.vs[0] + S.vs[4]) / 2, (Math.max(...S.vs) + Math.min(...S.vs)) / 2].filter(v => clean(v) && v !== av)) : k === 1 ? num(r, g, [(b - a) / b * 100, b - a, b / a * 100].filter(v => clean(v) && Number.isInteger(v * 100) && v !== g), pc) : num(r, cnt, [0, 1, 2, 3, 4, 5].filter(v => v !== cnt));
          return { q: `${H}The table gives the ${S.name.toLowerCase()} over five years.<br>${S.t}${item(sub)}`, why, ...res };
        }],
        [2, () => {
          const n = r.pick([40, 50]), fs = Array.from({ length: 4 }, () => r.int(2, 15)); fs.push(n - sum(fs));
          const mx = Math.max(...fs), cls = ['0–10', '10–20', '20–30', '30–40', '40–50'], cut = r.int(2, 3);
          if (fs[4] < 1 || fs[4] > 15 || fs.filter(f => f === mx).length > 1) return {};
          const t = tbl([['Marks', ...cls], ['Students', ...fs]]), below = sum(fs.slice(0, cut)), pct = (n - below) / n * 100;
          const sub = [`How many students scored less than ${cut * 10} marks?`, 'What is the modal class?', `What percentage of the students scored ${cut * 10} marks or more?`][k];
          const why = [`${fs.slice(0, cut).join(' + ')} = ${below}.`, `The class ${cls[fs.indexOf(mx)]} has the highest frequency, ${mx}.`, `${n} − ${below} = ${n - below} students; ${n - below} ÷ ${n} × 100 = ${N(pct)}%.`][k];
          const res = k === 0 ? num(r, below, [below + fs[cut], below - fs[cut - 1], n - below, fs[cut - 1]].filter(v => v > 0 && v !== below)) : k === 1 ? tx(r, cls[fs.indexOf(mx)], cls.filter((_, i) => i !== fs.indexOf(mx))) : num(r, pct, [below / n * 100, (n - below - fs[cut]) / n * 100, n - below, pct + 10].filter(v => clean(v) && v > 0 && v < 100 && v !== pct), pc);
          return { q: `${H}The marks obtained by ${n} students in a test (out of 50) are given below; a class such as 10–20 includes 10 but not 20.<br>${t}${item(sub)}`, why, ...res };
        }],
        [2, () => {
          const P = spend(r); if (!P) return {};
          const T0 = r.pick([24000, 30000, 36000, 40000, 50000, 60000]), i = r.int(0, 5), j = (i + r.int(1, 5)) % 6, x = P.ps[i], y = P.ps[j], g = (x - y) / y * 100;
          if (k === 2 && (x <= y || !Number.isInteger(g * 100))) return {};
          const sub = [`How much is spent on ${P.ks[i]} in a month?`, `What is the central angle of the sector for ${P.ks[i]} in a pie chart of these data?`, `By what percentage does the spending on ${P.ks[i]} exceed that on ${P.ks[j]}?`][k];
          const why = [`${x}% of ₹${T0} = ₹${N(x * T0 / 100)}.`, `${x}% of 360° = ${N(x * 3.6)}°.`, `(${x} − ${y}) ÷ ${y} × 100 = ${N(g)}%.`][k];
          const res = k === 0 ? num(r, x * T0 / 100, [y * T0 / 100, x * T0 / 1000, (100 - x) * T0 / 100].filter(v => v !== x * T0 / 100), rs) : k === 1 ? num(r, x * 3.6, [x * 3, x * 1.8, y * 3.6, 360 - x * 3.6].filter(v => clean(v) && v > 0 && v !== x * 3.6), v => N(v) + '°') : num(r, g, [x - y, (x - y) / x * 100, x / y * 100].filter(v => clean(v) && Number.isInteger(v * 100) && v > 0 && v !== g), pc);
          return { q: `${H}A family's monthly expenditure of ₹${T0} is divided as follows.<br>${P.t}${item(sub)}`, why, ...res };
        }],
        [3, () => {
          const D = trade(r), d = D.A.map((a, i) => a - D.B[i]), ab = d.map(Math.abs), big = Math.max(...ab), at = ab.indexOf(big), gr = (D.A[4] - D.A[0]) / D.A[0] * 100;
          if (k === 0 && ab.filter(x => x === big).length > 1) return {};
          if (k === 2 && (gr <= 0 || !Number.isInteger(gr * 100))) return {};
          const sub = ['In which year was the difference between exports and imports the greatest?', 'What is the ratio of total exports to total imports over the five years?', `By what percentage did exports grow from ${D.ys[0]} to ${D.ys[4]}?`][k];
          const why = [`The differences are ${D.ys.map((y, i) => `${y}: ${ab[i]}`).join(', ')}.`, `Total exports ${sum(D.A)}, total imports ${sum(D.B)}: ${rt(sum(D.A), sum(D.B))}.`, `(${D.A[4]} − ${D.A[0]}) ÷ ${D.A[0]} × 100 = ${N(gr)}%.`][k];
          const res = k === 0 ? tx(r, String(D.ys[at]), D.ys.filter((_, i) => i !== at).map(String)) : k === 1 ? tx(r, rt(sum(D.A), sum(D.B)), [rt(sum(D.B), sum(D.A)), rt(D.A[0], D.B[0]), rt(D.A[4], D.B[4]), rt(sum(D.A) + 10, sum(D.B))].filter(x => x !== rt(sum(D.A), sum(D.B)))) : num(r, gr, [(D.A[4] - D.A[0]) / D.A[4] * 100, D.A[4] - D.A[0], gr / 4].filter(v => clean(v) && Number.isInteger(v * 100) && v > 0 && v !== gr), pc);
          return { q: `${H}The exports and imports of a country (in ₹ crore) were as follows.<br>${D.t}${item(sub)}`, why, ...res };
        }]
      ]);
    }
  };

  function make({ g, seed, lv }) {
    lv = Math.max(1, Math.min(3, lv));
    for (let s = seed; ; s++) { const q = G[g](Rng(s), lv); if (q.opts) return { g, seed, lv, ...q }; }
  }
  return { CATS, make };
})();
