// Planning exercise and obstacle planner. Pure logic, no page code: check.js runs it in Node.
const GTO = (() => {
  const TR = { jeep: ['Jeep', 30, 6], bike: ['Motorcycle', 40, 2], cycle: ['Bicycles', 12, 4], foot: ['On foot', 5, 99] };

  // problems are listed in order of importance: life first, then public safety, then property, then own work
  const SCN = [
    { t: 'The road back from camp', who: 'You are a group of 10 college students returning from an adventure camp. You have stopped at Rampur, where a farmer lends you his jeep. The village also has a motorcycle and four bicycles you may use.',
      names: ['Rampur', 'Teen Rasta', 'Devgarh', 'Sonpur Halt', 'Bijli Ghar', 'Kheda'],
      p: [['Snake bite', 'A shepherd boy has been bitten by a snake at Devgarh. He must get first aid and be sent to the dispensary there.', 2, 2, 15], ['Damaged rail track', 'Fishplates are missing near Sonpur Halt. The station master must be warned before the passenger train is cleared.', 3, 1, 10], ['Planned robbery', 'You overhear three men planning to rob the cooperative bank at Kheda. The police post in Kheda must be told and the bank alerted.', 5, 3, 15], ['Your own bus', 'Your bus back to college leaves from Bijli Ghar. Someone must reach it and ask the driver to hold it for the group.', 4, 1, 5]] },
    { t: 'Flood on the Kamla', who: 'You are 10 friends on a trek, resting at Haripur. It has rained for two days and the river Kamla is rising. The headman offers you a jeep, a motorcycle and four bicycles.',
      names: ['Haripur', 'Chowk', 'Nadi Tola', 'Pul Bazaar', 'Mandir Hill', 'Dak Bungalow'],
      p: [['Family on a rooftop', 'A family of four is stranded on a roof at Nadi Tola and the water is still rising. The villagers have a boat but need people to handle it.', 2, 4, 25], ['Cracked bridge', 'The bridge at Pul Bazaar has cracked. Traffic must be stopped and the police informed before the evening bus reaches it.', 3, 2, 15], ['Relief food getting wet', 'Relief grain lies in the open at Dak Bungalow. It must be moved under cover before the next spell of rain.', 5, 3, 30], ['Missing trekker', 'One of your group went to Mandir Hill to take photographs and has not returned. He knows the way but may not know about the flood.', 4, 1, 10]] },
    { t: 'Festival night', who: 'You are 10 volunteers at the Shivgarh fair. The organisers have given you a jeep, a motorcycle and four bicycles for the evening.',
      names: ['Shivgarh Fair', 'Crossing', 'Gas Godown', 'Rail Phatak', 'Civil Hospital', 'Lake View'],
      p: [['Fire beside the gas godown', 'Dry grass is burning close to the gas godown. The watchman is alone and the fire brigade has been called but is far away.', 2, 4, 25], ['Blood needed', 'A mother at the Civil Hospital needs O positive blood. Two of your group are O positive.', 4, 2, 30], ['Broken railway gate', 'The gate at Rail Phatak will not close and fair traffic is heavy. Someone must control the road until the train passes.', 3, 2, 20], ['Chief guest waiting', 'The chief guest is stranded at Lake View with a flat tyre and is due on stage soon.', 5, 1, 10]] },
    { t: 'The forest rest house', who: 'You are 10 cadets on a nature camp at Sal Van rest house. The ranger is away on leave. You have a jeep, a motorcycle and four bicycles.',
      names: ['Sal Van', 'Watch Tower', 'Quarry', 'Timber Depot', 'Range Office', 'Adivasi Basti'],
      p: [['Workers trapped', 'Loose rock has fallen at the Quarry and two workers are trapped but talking. Lifting them out needs hands and care.', 2, 4, 30], ['Fever outbreak', 'Several children at Adivasi Basti have high fever. Medicines from your camp stock must be taken there with clear instructions.', 5, 2, 20], ['Smugglers loading', 'Illegal timber is being loaded at the Timber Depot. The armed guards at the depot gate have not been told yet.', 3, 2, 10], ['Report to file', 'The camp report must be handed to the Range Office before it closes.', 4, 1, 5]] },
    { t: 'Exam morning', who: 'You are 10 students travelling together to a competitive examination. Your bus has broken down at Naya Gaon. A shopkeeper offers his jeep, and there is a motorcycle and four bicycles.',
      names: ['Naya Gaon', 'Petrol Pump', 'Canal Head', 'Exam Centre', 'Tehsil Office', 'Brick Kiln'],
      p: [['Accident at the canal', 'A scooter has fallen into the canal at Canal Head. The rider is on the bank, bleeding, with a child beside him.', 2, 2, 20], ['Live wire', 'An electric wire has snapped across the path to the Brick Kiln. Children walk that way to school.', 5, 2, 15], ['Election papers', 'You find a sealed bag of official papers on the road. It must be handed over at the Tehsil Office and a receipt taken.', 4, 1, 10], ['The examination', 'The centre at the Exam Centre closes its gate on time. Someone must reach early and explain the delay to the superintendent.', 3, 1, 10]] },
    { t: 'Border village', who: 'You are 10 students on a cultural exchange at Chandpur, a village near the border. The sarpanch has given you his jeep, a motorcycle and four bicycles.',
      names: ['Chandpur', 'Old Fort', 'Primary School', 'BOP Track', 'Health Centre', 'Mela Ground'],
      p: [['Suspicious object', 'A teacher has noticed an unattended tiffin box ticking near the wall of the Primary School. Children are still inside.', 2, 3, 15], ['Strangers at night', 'Two strangers were seen cutting across the fields towards BOP Track. The border post there must be informed.', 3, 1, 10], ['Medicine running out', 'The Health Centre has run out of anti-venom. A sealed box from Chandpur must be delivered cold.', 4, 1, 10], ['Tent collapse', 'A tent has collapsed at the Mela Ground. Nobody is hurt, but the crowd is restless and the organisers need hands.', 5, 4, 25]] }
  ];

  function gpe(seed) {
    for (let s = seed; ; s++) {
      const r = Rng(s), sc = SCN[seed % SCN.length], flip = r() < .5, N = 10;
      const xy = [[2.5, 11], [7, 7.5], [13, 10.5], [18.5, 6], [12, 2], [4, 2]].map(([x, y]) => [+(x + r() * 1.6 - .8).toFixed(1), +(y + r() * 1.4 - .7).toFixed(1)]).map(([x, y]) => [flip ? 21 - x : x, y]);
      const roads = [[0, 1], [1, 2], [2, 3], [1, 5], [5, 4], [4, 3], [1, 4]].map(([a, b]) => [a, b, Math.max(2, Math.round(Math.hypot(xy[a][0] - xy[b][0], xy[a][1] - xy[b][1]) * 1.1))]);
      const D = xy.map((_, i) => xy.map((_, j) => i === j ? 0 : 1e9)); roads.forEach(([a, b, d]) => D[a][b] = D[b][a] = d);
      for (let k = 0; k < 6; k++) for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) D[i][j] = Math.min(D[i][j], D[i][k] + D[k][j]);
      const sit = { seed, t: sc.t, who: sc.who, names: sc.names, xy, roads, D, N, p: sc.p.map(([t, d, at, need, serve]) => ({ t, d, at, need, serve })) };
      for (let tries = 0; tries < 60; tries++) {
        const plan = { order: r.shuffle([0, 1, 2, 3]), of: {}, team: {} }, tr = r.shuffle(['jeep', 'bike', 'cycle', 'foot']);
        for (const i of plan.order) plan.of[i] = r.pick('ABC');
        [...'ABC'].forEach((k, i) => { const mine = plan.order.filter(q => plan.of[q] === k); plan.team[k] = { tr: tr[i], n: mine.length ? Math.max(...mine.map(q => sit.p[q].need)) : 0 }; });
        const e = judge(sit, plan, true); if (e.errs.length) continue;
        const fin = e.rows.map(x => x.fin), dl = fin.map(f => Math.ceil((f + r.int(4, 10)) / 5) * 5);
        if (dl.some(d => d > 150) || dl.slice(1).some(d => d < dl[0])) continue;
        sit.p.forEach((q, i) => q.dl = dl[i]);
        if (perms([0, 1, 2, 3]).some(order => judge(sit, { order, of: { 0: 'A', 1: 'A', 2: 'A', 3: 'A' }, team: { A: { tr: 'jeep', n: 6 } } }).saved === 4)) continue; // one jeep for everything must not work
        sit.ref = plan; return sit;
      }
    }
  }
  const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));

  // plan = {order:[problem index by priority], of:{index:'A'|'B'|'C'}, team:{A:{tr,n}}}; each team does its problems in priority order
  function judge(sit, plan, free) {
    const errs = [], rows = sit.p.map(() => null), used = {}, act = [...'ABC'].filter(k => plan.order.some(i => plan.of[i] === k));
    let ppl = 0;
    for (const k of act) {
      const { tr, n } = plan.team[k]; ppl += n; used[tr] = (used[tr] || 0) + 1;
      if (!n) errs.push(`Team ${k} has work but no people.`);
      if (n > TR[tr][2]) errs.push(`Team ${k}: ${TR[tr][0].toLowerCase()} can carry ${TR[tr][2]}, not ${n}.`);
      let at = 0, t = 0;
      for (const i of plan.order) if (plan.of[i] === k) {
        const p = sit.p[i]; t += Math.round(sit.D[at][p.at] / TR[tr][1] * 60); const arr = t; t += p.serve; at = p.at;
        rows[i] = { k, arr, fin: t, ok: free || (t <= p.dl && n >= p.need), late: free ? 0 : Math.max(0, t - p.dl), short: Math.max(0, p.need - n) };
      }
    }
    for (const t of ['jeep', 'bike', 'cycle']) if (used[t] > 1) errs.push(`The ${TR[t][0].toLowerCase()} cannot be with two teams at once.`);
    if (ppl > sit.N) errs.push(`You have ${sit.N} people but used ${ppl}.`);
    return { errs, rows, saved: errs.length ? 0 : rows.filter(x => x?.ok).length };
  }

  /* ---------- obstacle planner ---------- */
  const STEP = 4;
  const gap = (c, a, b) => { const X = (n, o) => n === 'S' ? 0 : n === 'F' ? c.W : c.n[n].x, Y = (n, o) => typeof n === 'string' ? c.n[o]?.y ?? 0 : c.n[n].y; return +Math.hypot(X(a) - X(b), Y(a, b) - Y(b, a)).toFixed(1); };
  const col = (c, n) => typeof n === 'string' ? 'w' : c.n[n].c;
  // returns '' when the move is legal, otherwise the reason it is not
  function why(c, a, b, how) {
    if (a === b) return 'You are already standing there.';
    if (col(c, b) === 'r') return 'Red is out of bounds for people and material.';
    const g = gap(c, a, b);
    if (how === 'step') return g <= STEP ? '' : `That gap is ${g} ft. A safe step is ${STEP} ft.`;
    if (how === 'cant' ? !(c.m.plank && c.m.balli && c.m.rope) : !c.m[how]) return 'You no longer have that material.';
    if (col(c, a) === 'b' || col(c, b) === 'b') return 'Blue takes people only. Material may not rest on it.';
    const reach = how === 'cant' ? c.m.plank + c.m.balli - 5 : c.m[how] - 1;
    return g <= reach ? '' : `That gap is ${g} ft. ${how === 'cant' ? 'The tied plank and balli reach' : `The ${how} safely reaches`} ${reach} ft.`;
  }
  const HOW = ['step', 'plank', 'balli', 'cant'];
  function solve(c, from = 'S') {
    const q = [[from, []]], seen = new Set([from]), all = ['F', ...c.n.keys()];
    while (q.length) { const [a, p] = q.shift(); if (a === 'F') return p; for (const b of all) if (!seen.has(b)) { const h = HOW.find(h => !why(c, a, b, h)); if (h) { seen.add(b); q.push([b, [...p, [b, h]]]); } } }
    return null;
  }
  function course(seed, lv) {
    for (let s = seed; ; s++) {
      const r = Rng(s), c = { seed, lv, W: 24 + lv * 5, H: 18, m: { plank: r.int(7, 9), balli: r.int(8, 10), rope: 1 }, n: [] };
      for (let i = 0; i < 200 && c.n.length < 6 + lv * 2; i++) { const p = { x: r.int(3, c.W - 3), y: r.int(2, c.H - 2), c: r.pick(['w', 'w', 'w', 'b', 'r']) }; if (c.n.every(o => Math.hypot(o.x - p.x, o.y - p.y) >= 3.6)) c.n.push(p); }
      const sol = solve(c); if (sol && sol.length >= 3 + (lv > 1) && (lv === 1 || sol.some(x => x[1] === 'cant'))) return { ...c, best: sol.length };
    }
  }
  // The GTO changes the problem midway; only changes that still leave a way across are used.
  function twist(c, from, seed) {
    const r = Rng(seed), o = [];
    for (const m of ['plank', 'balli', 'rope']) o.push([{ ...c, m: { ...c.m, [m]: 0 } }, `The ${m} is taken away. Carry on without it.`]);
    c.n.forEach((p, i) => { if (p.c === 'w' && i !== from) o.push([{ ...c, n: c.n.map((q, j) => j === i ? { ...q, c: 'r' } : q) }, `Structure ${i + 1} is now out of bounds. Carry on.`]); });
    const before = solve(c, from)?.length;
    return r.shuffle(o).map(([d, t]) => [d, t, solve(d, from)]).filter(x => x[2] && x[2].length >= before).sort((a, b) => (b[2].length > before) - (a[2].length > before))[0] || null;
  }
  return { TR, SCN, gpe, judge, perms, course, solve, why, gap, twist };
})();
