/* ---------- accounts: the same progress on every device ---------- */
// Only the owner makes accounts, in the Firebase console: sign-up is switched off there (firebase/README.md).
// Each account can read and write only progress/<its own id> (firebase/firestore.rules). Without an account nothing changes.
const FB = { key: 'AIzaSyAHUfhXF_BVB4e7MOmr7rUOjMwedcnIrvY', db: 'https://firestore.googleapis.com/v1/projects/ssb-practice-zp9dd/databases/(default)/documents/progress/' }; // a public key: it names the project, it opens nothing
const ACCT = () => { try { return JSON.parse(localStorage.getItem('ssb.acct:' + KEY)); } catch { return null; } };
const keepAcct = a => localStorage.setItem('ssb.acct:' + KEY, JSON.stringify(a));
let idTok = null, syncT = 0, syncing = null, syncAgain = false, replaceNext = false;

async function token(a) {
  if (idTok?.k === KEY && idTok.until > Date.now()) return idTok.t;
  const r = await fetch('https://securetoken.googleapis.com/v1/token?key=' + FB.key, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(a.rt) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { if (r.status >= 400 && r.status < 500) signOut('Your account needs you to sign in again. Your progress is still on this device.'); throw new Error('token'); }
  idTok = { k: KEY, t: j.id_token, until: Date.now() + (j.expires_in - 120) * 1000 };
  if (j.refresh_token !== a.rt) keepAcct({ ...a, rt: j.refresh_token });
  return j.id_token;
}
const gz = async s => { const b = await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).blob(); return { size: b.size, b64: await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result.slice(f.result.indexOf(',') + 1)); f.readAsDataURL(b); }) }; };
const gunzip = b64 => new Response(new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text();

// bring in what the account holds, combine it with this device's work, and keep the result in both places
function sync() {
  if (!ACCT()) return Promise.resolve();
  if (syncing) { syncAgain = true; return syncing; }
  syncing = (async () => {
    const k = KEY, a = ACCT(), h = { Authorization: 'Bearer ' + await token(a) }, replace = replaceNext; replaceNext = false;
    let m = S;
    if (!replace) {
      const r = await fetch(FB.db + a.uid, { headers: h });
      if (r.ok) {
        let o; try { o = JSON.parse(await gunzip((await r.json()).fields.data.bytesValue)); } catch { }
        if (usable(o)) m = fit(!S.ready && !S.tries.length ? merge(fit(o), S) : merge(S, fit(o))); // a fresh device takes the account's settings
      } else if (r.status !== 404) throw new Error('read ' + r.status);
    }
    if (k !== KEY) return; // someone else started practising meanwhile
    if (m !== S && !Room.on) { // never swap the data under a running exercise; it is combined after
      const was = JSON.stringify(S); S = m; localStorage.setItem(KEY, JSON.stringify(S));
      if (JSON.stringify(S) !== was && ['', 'today', 'progress', 'log', 'day', 'mine', 'file', 'settings'].includes(location.hash.slice(1).split('/')[0])) route();
    }
    const p = await gz(JSON.stringify(m));
    if (p.size > 1e6) return toast('Your progress has grown too large for the account. It is safe on this device: download a backup from Settings.', true); // shortcut: one document holds at most 1 MB; split it by year if anyone reaches that
    const w = await fetch(FB.db + a.uid, { method: 'PATCH', headers: { ...h, 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: { data: { bytesValue: p.b64 }, on: { timestampValue: new Date().toISOString() } } }) });
    if (!w.ok) throw new Error('write ' + w.status);
    if (k === KEY && ACCT()) keepAcct({ ...ACCT(), at: new Date().toISOString() });
  })().catch(() => { }).finally(() => { syncing = null; if (syncAgain) { syncAgain = false; syncSoon(); } }); // offline or refused: the next save tries again
  return syncing;
}
function syncSoon() { if (!ACCT()) return; clearTimeout(syncT); syncT = setTimeout(() => { syncT = 0; sync(); }, 4000); }
function signOut(msg) { localStorage.removeItem('ssb.acct:' + KEY); idTok = null; clearTimeout(syncT); syncT = 0; toast(msg || 'Signed out. Your progress stays on this device.'); if (location.hash.startsWith('#settings')) route(); }

function acctBand() {
  const a = ACCT(), owner = '<p class="hint">Accounts are given by the owner of this app, who can see the progress kept in them.</p>';
  if (a) return `<p>Signed in as <b>${esc(a.email)}</b>. Your progress is kept in your account and on this device, and is combined with your other devices whenever you are online.${a.at ? ` Last kept: ${new Date(a.at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}.` : ''}</p>${owner}
    <div class="row"><button class="ghost" data-do="syncnow">Bring in my progress now</button><button class="ghost" data-do="signout">Sign out</button></div>`;
  return `<p>An account keeps your progress the same on every phone and computer you use. There is no sign-up: ask the owner of this app for one. Without an account everything still works, on this device only.</p>${owner}
    <form id="acct" class="row"><label class="fld">Email<input name="email" type="email" autocomplete="username" required></label><label class="fld">Password<input name="password" type="password" autocomplete="current-password" required></label><button class="go">Sign in</button></form>`;
}
const SIGNIN_ERR = { INVALID_LOGIN_CREDENTIALS: 'That email and password do not match an account.', INVALID_PASSWORD: 'That email and password do not match an account.', EMAIL_NOT_FOUND: 'That email and password do not match an account.', USER_DISABLED: 'The owner has switched this account off.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Too many tries. Wait a few minutes, then try again.' };
document.addEventListener('submit', e => {
  if (e.target.id !== 'acct') return; e.preventDefault();
  const f = e.target.elements, b = e.submitter; if (b) b.disabled = true;
  fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + FB.key, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: f.email.value.trim(), password: f.password.value, returnSecureToken: true }) })
    .then(async r => {
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return toast(SIGNIN_ERR[String(j.error?.message).split(' ')[0]] || 'Could not sign in. Try again in a moment.', true);
      keepAcct({ email: j.email, uid: j.localId, rt: j.refreshToken }); idTok = { k: KEY, t: j.idToken, until: Date.now() + (j.expiresIn - 120) * 1000 };
      toast('Signed in. Bringing in your progress…'); await sync(); toast(ACCT()?.at ? 'Signed in. Your progress here and in your account is now the same.' : 'Signed in, but your progress could not be kept yet. It will try again.'); route();
    }, () => toast('Could not reach the account service. Check your internet connection.', true))
    .finally(() => { if (b) b.disabled = false; });
});
document.addEventListener('click', e => {
  const d = e.target.closest('[data-do]')?.dataset.do;
  if (d === 'signout' && confirm('Sign out on this device? Your progress stays here and in your account.')) signOut();
  if (d === 'syncnow') { toast('Bringing in your progress…'); sync().then(() => { toast(ACCT()?.at ? 'Your progress here and in your account is now the same.' : 'Could not reach your account. It will try again.'); route(); }); }
});
addEventListener('load', () => sync()); addEventListener('online', () => sync());
addEventListener('visibilitychange', () => { if (!document.hidden) sync(); else if (syncT) { clearTimeout(syncT); syncT = 0; sync(); } }); // shortcut: a phone may stop the page before this last save lands; it is kept at the next opening
