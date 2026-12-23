"""Every morning: refresh exam dates and current affairs into data/live.json.

Run by .github/workflows/update.yml (free on a public repository). Standard library only.
A source that fails keeps its last good data, and the failure is written into the file.
"""
import datetime as dt, hashlib, html, json, os, re, sys, urllib.request

OUT = os.path.join(os.path.dirname(__file__), '..', 'data', 'live.json')
BROWSER = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'  # UPSC, AFCAT and PIB refuse unknown clients
BOT = 'ssb-practice-updater/1.0 (+https://github.com/HIMANSHUBISHT7/ssb-practice)'  # Wikipedia asks bots to say who they are
DEF = re.compile(r'defen[cs]e|army|navy|naval|air force|\biaf\b|military|missile|drone|troops|soldier|warship|submarine|fighter jet|drdo|coast guard|'
                 r'(?<!सु)रक्षा|सेना|नौसेना|वायुसेना|वायु सेना|सैन्य|सैनिक|मिसाइल|डीआरडीओ|तटरक्षक', re.I)
MON = {m: i for i, m in enumerate('jan feb mar apr may jun jul aug sep oct nov dec'.split(), 1)}
today = dt.date.today()


def get(url, ua=BROWSER):
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': ua, 'Accept-Language': 'en'}), timeout=60) as r:
        return r.read().decode('utf-8', 'replace')


def text(s): return re.sub(r'\s+([,.;:)])', r'\1', re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s)))).strip()


def iso(s):  # '11 Apr 2027' or '24 Dec 2026, 06:00 PM' -> '2027-04-11'
    m = re.match(r'(\d{1,2})\s+([A-Za-z]{3})\w*\s+(\d{4})', s.strip())
    return f'{m[3]}-{MON[m[2].lower()]:02d}-{int(m[1]):02d}' if m and m[2].lower() in MON else ''


def upsc():
    page = get('https://upsc.gov.in/examinations/active-exams').replace('\\"', '"')
    out = {}
    for m in re.finditer(r'\{"id":"([a-z0-9-]+)","name":"([^"]+)","noticeNo":"([^"]*)","examDate":"([^"]*)"[^{}]*?"deadline":"([^"]*)"', page):
        id_, name, notice, when, deadline = m.groups()
        if not re.search(r'Combined Defence Services|National Defence Academy', name) or not iso(when): continue
        n = re.search(r'\((I{1,2})\),?\s*(\d{4})', name)
        short = ('CDS' if 'Combined Defence' in name else 'NDA and NA') + (f' ({n[1]}) {n[2]}' if n else '')
        out[id_] = {'exam': 'cds' if 'Combined Defence' in name else 'nda', 'name': short, 'date': iso(when), 'deadline': iso(deadline),
                    'deadlineText': deadline, 'notice': notice}
    if not out: raise ValueError('no CDS or NDA rows found: the page layout may have changed')
    return sorted(out.values(), key=lambda x: x['date'])


def afcat():
    t = text(get('https://afcat.edcil.co.in/'))
    news, dates = [], []
    for s in re.split(r'\s*(?:-->|\[CLICK HERE\]|!)\s*', t):
        s = s.strip()
        if 'AFCAT' in s and 30 <= len(s) <= 260 and sum(c.isupper() for c in s) > len(s) / 3 and s not in news: news.append(s)
    for m in re.finditer(r'AFCAT\s*(0[12])/(\d{4})[^.]{0,120}?(?:HELD|SCHEDULED|CONDUCTED)\s+ON\s+(\d{2})/(\d{2})/(\d{4})', t, re.I):
        d = {'name': f'AFCAT {m[1]}/{m[2]}', 'date': f'{m[5]}-{m[4]}-{m[3]}'}
        if d not in dates: dates.append(d)
    return {'news': news[:6], 'dates': dates, 'checked': today.isoformat()}  # the site refuses GitHub's machines, so this can be old


def pib():
    x = get('https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3')
    out = []
    for it in re.findall(r'<item>(.*?)</item>', x, re.S):
        t = text(re.sub(r'<!\[CDATA\[|\]\]>', '', (re.search(r'<title>(.*?)</title>', it, re.S) or [''])[0]))
        link = text((re.search(r'<link>(.*?)</link>', it, re.S) or [''])[0])
        if t and link.startswith('https://pib.gov.in/'):
            out.append({'src': 'pib', 'tag': 'defence' if DEF.search(t) else 'india', 'lang': 'hi' if re.search('[\u0900-\u097f]', t) else 'en', 't': t, 'link': link})
    return out


def wiki(day):
    page = f'Portal:Current_events/{day.year}_{day:%B}_{day.day}'
    j = json.loads(get('https://en.wikipedia.org/w/api.php?action=parse&prop=text&format=json&formatversion=2&page=' + page, BOT))
    if 'parse' not in j: return []
    out = []
    for leaf in re.findall(r'<li>((?:(?!<li>|<ul>).)*?)</li>', j['parse']['text'], re.S):  # an event is a list item with no list inside it
        t = text(leaf)
        if len(t) > 50: out.append({'src': 'wiki', 'tag': 'defence' if DEF.search(t) else 'world', 'lang': 'en', 't': t,
                                    'link': 'https://en.wikipedia.org/wiki/' + page.replace(' ', '_'), 'd': day.isoformat()})
    return out


def main():
    old = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) else {}
    new = {'checked': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'), 'errors': []}
    for key, job in (('exams', upsc), ('afcat', afcat)):
        try: new[key] = job()
        except Exception as e: new[key] = old.get(key, [] if key == 'exams' else {}); new['errors'].append(f'{key}: {type(e).__name__}: {e}')
    fresh = []
    for name, job in [('pib', pib)] + [(f'wikipedia {d}', lambda d=d: wiki(d)) for d in (today - dt.timedelta(days=k) for k in (2, 1, 0))]:
        try: fresh += job()
        except Exception as e: new['errors'].append(f'{name}: {type(e).__name__}: {e}')
    news = {x['id']: x for x in old.get('news', [])}
    for x in fresh:
        x['id'] = hashlib.sha1((x['src'] + x['t']).encode()).hexdigest()[:12]
        x.setdefault('d', today.isoformat())  # PIB items carry no date: the day they were first seen
        news.setdefault(x['id'], x)
    keep = (today - dt.timedelta(days=45)).isoformat()
    new['news'] = sorted((x for x in news.values() if x['d'] >= keep), key=lambda x: x['d'], reverse=True)[:800]
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(new, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(f"{len(new['exams'])} exam dates, {len(new['afcat'].get('news', []))} AFCAT notices, {len(new['news'])} news items; errors: {new['errors'] or 'none'}")


if __name__ == '__main__':
    assert DEF.search('रक्षा मंत्री') and not DEF.search('सुरक्षा सर्वोपरि') and text('Iranians <a>x</a> , are') == 'Iranians x, are'
    assert iso('24 Dec 2026, 06:00 PM') == '2026-12-24' and iso('11 Apr 2027') == '2027-04-11' and iso('Not yet') == ''
    main()
