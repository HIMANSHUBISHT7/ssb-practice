const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nice = s => new Date(s + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const seedNow = () => Math.floor(Math.random() * 1e9);
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- saved data: everything stays in this browser ---------- */
// several people can practise on one device: each has their own saved data under their own key; papers are shared
const PEOPLE = () => { try { const l = JSON.parse(localStorage.getItem('ssb.people')); return Array.isArray(l) ? l : []; } catch { return []; } };
let KEY = PEOPLE().some(p => p.k === localStorage.getItem('ssb.who')) ? localStorage.getItem('ssb.who') : 'ssb.v1';
const whoName = () => PEOPLE().find(p => p.k === KEY)?.n || '';
const FRESH = () => ({ v: 1, ready: false, set: { level: 1, target: 12, strict: false, paper: false, sound: true, board: '', exams: ['cds', 'afcat'] }, sessions: [], tries: [], wrong: [], piq: {}, seen: {}, cur: {}, mine: [], gone: [], read: [], saved: '' });
// fills in what older saves and backups lack; a part-finished hour from before the three blocks starts again
const fit = o => ({ ...FRESH(), ...o, set: { ...FRESH().set, ...o.set }, cur: o.cur && !o.cur.steps ? o.cur : {}, mine: Array.isArray(o.mine) ? o.mine : [], read: Array.isArray(o.read) ? o.read : [], gone: Array.isArray(o.gone) ? o.gone : [] });
const usable = o => o && typeof o === 'object' && ['sessions', 'tries', 'wrong'].every(k => Array.isArray(o[k])) && o.tries.every(t => t && typeof t.k === 'string');
let S = load();
function load() {
  const raw = localStorage.getItem(KEY); if (!raw) return FRESH();
  try { const o = JSON.parse(raw); if (usable(o)) return fit(o); } catch { }
  localStorage.setItem(KEY + '.unreadable', raw); // never overwrite what we could not read
  return FRESH();
}
function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); self.syncSoon?.(); return true; }
  catch { toast('The browser could not save. Download a backup from Settings now.', true); return false; }
}
function record(k, data) { const t = { id: Date.now().toString(36) + S.tries.length, on: today(), n: Room.n, k, ...data }; S.tries.push(t); persist(); return t; }
const of = (...k) => S.tries.filter(t => k.includes(t.k));

// unseen items first; once every item has been used the cycle starts again
function draw(key, size, n) {
  let left = [...Array(size).keys()].filter(i => !(S.seen[key] ||= []).includes(i)); const r = Rng(seedNow()), out = r.sample(left, n);
  if (out.length < n) { S.seen[key] = [...out]; out.push(...r.sample([...Array(size).keys()].filter(i => !out.includes(i)), n - out.length)); }
  S.seen[key] = [...new Set([...S.seen[key], ...out])]; persist(); return out;
}

function toast(msg, bad) { const t = $('#toast'); t.textContent = msg; t.className = bad ? 'on bad' : 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => t.className = '', bad ? 9000 : 3200); }

/* ---------- sound ---------- */
let AC;
function beep(f = 880, d = .16, at = 0) {
  if (!S.set.sound) return; AC ||= new AudioContext(); AC.resume();
  const o = AC.createOscillator(), v = AC.createGain(), t = AC.currentTime + at; o.frequency.value = f; o.type = 'triangle';
  v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(.25, t + .01); v.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(v).connect(AC.destination); o.start(t); o.stop(t + d);
}
const bell = () => { beep(1175, .5); beep(1568, .7, .12); };

let voices = [];
if ('speechSynthesis' in window) { const f = () => { const v = speechSynthesis.getVoices(), en = v.filter(x => /^en/i.test(x.lang)), ind = en.filter(x => /IN/i.test(x.lang)); voices = [...ind, ...en.filter(x => !ind.includes(x))]; }; f(); speechSynthesis.onvoiceschanged = f; }
function say(text, who = 0) {
  const words = text.split(/\s+/).length;
  if (!S.set.sound || !voices.length) return wait(900 + words * 300);
  return new Promise(res => {
    const u = new SpeechSynthesisUtterance(text); u.voice = voices[who % voices.length]; u.lang = u.voice.lang; u.pitch = [1, .8, 1.2, .9, 1.1, .7, 1.3][who % 7]; u.rate = [1, 1.05, .97, 1.1, 1, .95, 1.05][who % 7];
    const t = setTimeout(res, 4000 + words * 700); u.onend = u.onerror = () => { clearTimeout(t); res(); }; // some voices never report the end
    speechSynthesis.speak(u);
  });
}
const hush = () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); };

// Measures speaking and silence on this computer. The audio is never saved or sent; only the timings are kept.
const Mic = {
  stream: null, off: false,
  async start() {
    if (this.off) return null;
    try { this.stream ||= await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { this.off = true; return null; }
    const cx = new AudioContext(), an = cx.createAnalyser(), buf = new Float32Array(an.fftSize = 1024), rec = new MediaRecorder(this.stream), parts = [];
    cx.createMediaStreamSource(this.stream).connect(an); rec.ondataavailable = e => parts.push(e.data); rec.start();
    let spoken = 0, gap = 0, longest = 0, pauses = 0, floor = .006, lv = 0, last = performance.now(), t0 = last, live = true;
    const iv = setInterval(() => {
      an.getFloatTimeDomainData(buf); const now = performance.now(), dt = (now - last) / 1000; last = now;
      lv = Math.sqrt(buf.reduce((s, x) => s + x * x, 0) / buf.length); floor = Math.min(Math.max(lv, .001), floor * 1.002);
      if (lv > Math.max(.01, floor * 3)) { if (gap < .8) spoken += gap; else { longest = Math.max(longest, gap); if (gap > 2) pauses++; } gap = 0; spoken += dt; } else gap += dt;
    }, 80);
    return {
      level: () => Math.min(1, lv * 9),
      stop() {
        if (!live) return Promise.resolve(null); live = false; clearInterval(iv); longest = Math.max(longest, gap);
        const out = { secs: Math.round((performance.now() - t0) / 1000), spoken: Math.round(spoken), longest: Math.round(longest), pauses };
        if (rec.state === 'inactive') { cx.close(); return Promise.resolve(null); }
        return new Promise(res => { rec.onstop = () => { cx.close(); res({ ...out, url: URL.createObjectURL(new Blob(parts, { type: rec.mimeType })) }); }; rec.stop(); });
      }
    };
  },
  release() { this.stream?.getTracks().forEach(t => t.stop()); this.stream = null; this.off = false; }
};

/* ---------- the exam room: one timed phase after another ---------- */
class Left extends Error { }
const Room = { on: false, title: '', kill: null, keys: null, id: 0, n: 0 };
addEventListener('keydown', e => Room.keys?.(e));
// a phone would otherwise lock its screen in the middle of a story or a talk
const awake = () => { if (Room.on && !document.hidden) navigator.wakeLock?.request('screen').then(l => { if (Room.on) Room.lock = l; else l.release(); }).catch(() => { }); };
document.addEventListener('visibilitychange', awake);
const alive = id => { if (id !== Room.id) throw new Left(); };

/* o: {name, secs, body, next, hall, lock, mount, bellAt}. Resolves with every named field, the seconds used and how it ended. */
function phase(o) {
  return new Promise((res, rej) => {
    const R = $('#room'), t0 = performance.now(); let end = o.secs ? t0 + o.secs * 1000 : 0, paused = 0, rung = false, over = false;
    R.className = o.hall ? 'hall' : '';
    R.innerHTML = `<header><b>${esc(o.name)}</b><span class="step">${esc(Room.title)}</span>${o.secs && !o.blind ? '<output class="clock" id="clock"></output>' : ''}${o.secs && !S.set.strict ? '<button id="pause" class="ghost">Pause</button>' : ''}<button id="leave" class="ghost">Leave</button></header>${o.secs && !o.blind ? '<div class="bar"><i id="bar"></i></div>' : ''}<main tabindex="-1" class="${o.wide ? 'wide' : ''}">${o.body}</main>${o.next === null ? '' : `<footer><button id="next" class="${o.soft ? 'ghost' : 'go'}">${esc(o.next || 'Continue')}</button>${o.foot || ''}</footer>`}`;
    const done = by => { if (over || (by === 'you' && o.sure?.() && !confirm(o.sure()))) return; stop(); const f = {}; $$('[name]', R).forEach(e => { if (e.type === 'checkbox') (f[e.name] ||= []).push(...(e.checked ? [e.value] : [])); else if (e.type === 'radio') { if (e.checked) f[e.name] = e.value; } else f[e.name] = e.value.trim(); }); res({ ...f, by, used: Math.round((performance.now() - t0) / 1000) }); };
    const tick = () => {
      if (paused || !end) return; const left = Math.max(0, (end - performance.now()) / 1000), c = $('#clock'); if (!$('#room main')) return;
      if (c) { c.textContent = mmss(Math.ceil(left)); c.classList.toggle('low', left < Math.min(30, o.secs / 4)); $('#bar').style.transform = `scaleX(${left / o.secs})`; } // no clock in a hall without watches
      if (o.bellAt && !rung && left <= o.secs - o.bellAt) { rung = true; beep(990, .5); }
      if (left <= 0) done('time');
    };
    const iv = setInterval(tick, 100), key = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && $('#next')) done('you'); };
    const stop = () => { over = true; clearInterval(iv); removeEventListener('keydown', key); Room.kill = Room.keys = null; };
    Room.kill = () => { stop(); rej(new Left()); };
    addEventListener('keydown', key); if ($('#next')) $('#next').onclick = () => done('you'); $('#leave').onclick = leaveRoom;
    if ($('#pause')) $('#pause').onclick = e => { if (paused) { end += performance.now() - paused; paused = 0; e.target.textContent = 'Pause'; } else { paused = performance.now(); e.target.textContent = 'Resume'; } R.classList.toggle('paused', !!paused); };
    tick(); scrollTo(0, 0); R.scrollTop = 0; const first = $('[autofocus]', R); if (first) first.focus(); else (o.secs ? $('main', R) : $('#next') || $('main', R)).focus({ preventScroll: true }); o.mount?.(R, done);
  });
}
async function speak(o) {
  const id = Room.id, m = await Mic.start(); if (id !== Room.id) { m?.stop(); throw new Left(); }
  try {
    const f = await phase({ ...o, body: o.body + (m ? '<div class="mic" role="img" aria-label="Microphone level"><i></i><span>Recording on this device only</span></div>' : '<p class="mic none">No microphone. Speak aloud anyway; the clock is what matters.</p>'), mount(R, done) { const iv = setInterval(() => { const b = $('.mic i', R); if (!b || !m) return clearInterval(iv); b.style.transform = `scaleX(${m.level()})`; }, 90); o.mount?.(R, done); } });
    return { ...f, voice: m && await m.stop() };
  } finally { m?.stop(); }
}
function leaveRoom() { if (confirm('Leave this exercise? Finished parts are saved. A written test keeps its answers and carries on when you start it again; anything else starts again.')) { Room.id++; hush(); Room.kill?.(); } }

async function enter(title, job) {
  if (Room.on) return; Room.on = true; Room.id++; Room.title = title; document.body.classList.add('running'); awake(); let ok = false;
  try { await job(); ok = true; } catch (e) { if (!(e instanceof Left)) { console.error(e); toast('Something went wrong in this exercise. Your earlier work is saved.', true); } }
  Room.on = false; Room.id++; Room.n = 0; hush(); Mic.release(); Room.lock?.release(); Room.lock = null; document.body.classList.remove('running'); $('#room').innerHTML = ''; route(); return ok;
}
addEventListener('beforeunload', e => { if (Room.on) e.preventDefault(); });

/* ---------- copy buttons ---------- */
const CLIP = new Map();
const copyBtn = (label, text) => { const id = 'c' + CLIP.size; CLIP.set(id, text); return `<button type="button" class="ghost" data-copy="${id}">${esc(label)}</button>`; };
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return; const text = CLIP.get(b.dataset.copy);
  try { await navigator.clipboard.writeText(text); } catch { const a = Object.assign(document.createElement('textarea'), { value: text }); document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
  toast('Copied. Paste it into any AI chat you trust.');
});
