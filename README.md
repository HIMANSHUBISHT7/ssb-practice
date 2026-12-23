# Chest number: daily SSB and written-exam practice

An offline app for daily practice in three parts. Take each part at any time of day, and in any order:

| Part | Time | What it holds |
|---|---|---|
| Screening | about 30 min | Officer Intelligence Rating (OIR) and Picture Perception and Discussion Test (PP&DT), as on the first day at the board |
| After screening in | about 30 min | TAT, WAT, SRT, SDT, group tasks, lecturette, interview and conference, one or two a day |
| Written exams | about 60 min | CDS and AFCAT: English, general knowledge, maths, reasoning, defence and current affairs |

Physical tasks are not included. A day moves on only when all its parts are finished. Skip a part, or hand in a multiple-choice test with nothing answered, and you stay on that day. A part you leave halfway waits for you.

## Start

Download the folder and double-click `index.html` (Chrome or Edge). There is nothing to install and no internet is needed.

On a phone, open https://himanshubisht7.github.io/ssb-practice/ in Chrome or Safari and add it to the home screen. After the first visit it also opens without internet.

## Seeing how you did

- **Today → Today's results, question by question:** every question of the day, with your answer, the right one and why. Tick "Show only wrong and left" to see just the mistakes.
- **Progress → Day by day:** each day's percentage, with arrows against the last comparable day.
- **Progress → Sections:** the last 7 days against the 7 before, seconds per question, and your weakest topic.

## In a written test

- **Back** and **Skip** move between questions; the numbers below jump to any of them.
- **Clear answer** takes an answer back. In CDS and AFCAT a wrong answer loses marks and a blank does not.
- **Mark for review** puts a yellow line under that number, and Finish warns you about marked and unanswered questions.
- **Show solution** shows the answer and why. That question then counts as not answered and goes to the mistake notebook. Strict mode has no Show solution.
- Each question says **New** or **Revision: seen 2 times, wrong last time, 20 Dec**, so you know whether you have met it before.
- **Leave** keeps your place. Start the same test again (the same day's part, paper or section) and it asks whether to carry on, with the same questions, answers and time left. Today reminds you about it.
- After the test every wrong and left question is shown with its answer. Real past papers have the answer key but no worked solution.
- Questions are picked at random, ones you have not seen first. Options stay in the printed order.

## The exams page

**Exams** has:
- the next written-exam dates and application deadlines, with a countdown on Today;
- a trainer's plan: what to do each day and week, when stuck, when to guess, and in the last four weeks;
- each exam's pattern, marking, recent cut-offs and a safe target;
- what each SSB test is like at the board;
- the common screening mistakes.

Each part has buttons to practise it. CDS and NDA dates update by themselves (see below). Everything else is in `js/facts.js`: when a new notice comes out, change it there. The full research notes, with every source, are in [`research/exams.md`](research/exams.md) (CDS and AFCAT) and [`research/ssb.md`](research/ssb.md) (SSB tests).

## Know your forces

**Knowledge** has seven topics: gallantry awards and every Param Vir Chakra; heroes' stories; wars and operations; ranks, units and regiments; weapons, ships and aircraft; borders, coasts and bases; briefings, customs, exercises and a glossary. Each page can be read in English, हिंदी or Hinglish, has a search box, and every entry names its sources with links, mostly official ones (gallantryawards.gov.in, the three services, MoD, PIB, MHA). Any entry can be turned into a practice question with **Make a question**.

141 pictures come from Wikimedia Commons, each under a free licence and credited under the picture: 83 on the weapons, ships and aircraft page, 24 on the wars page, and 17 each of medals and heroes. Each is the lead picture of that item's or person's Wikipedia article, checked by eye. Some equipment photos show the same type in another country's service, and the page says so. Some heroes are shown on their India Post stamp. They are in `img/know/`, listed with their credits in `js/know/<topic>.img.js`.

The pages are in `js/know/<topic>.<en|hi|hn>.js`. How they were researched, and what was left out because it could not be confirmed, is in [`research/knowledge.md`](research/knowledge.md). `node check.js know` refuses an entry without a source, and a Hindi or Hinglish page that does not match the English one.

## Where the questions come from

- **Reasoning:** generated, 31 question types. Each test uses the types in about the proportions of the real OIR booklets.
- **Maths:** generated, 44 CDS and AFCAT topics, weighted like the CDS paper.
- **English, general knowledge, defence and current affairs:** 2,812 questions written for this app in the styles of recent papers. Current affairs cover January 2025 to December 2026.
- **Real past papers:** 90 CDS and NDA papers from UPSC. See below.

## Current affairs and dates, updated every morning

A free GitHub Action ([`.github/workflows/update.yml`](.github/workflows/update.yml)) runs [`scripts/update.py`](scripts/update.py) at 07:00 India time and saves [`data/live.json`](data/live.json). It reads:
- **upsc.gov.in, active exams:** CDS and NDA exam dates and application deadlines;
- **afcat.edcil.co.in:** the AFCAT notices on its home page. That site refuses GitHub's machines, so these refresh only when someone runs the script on their own computer and pushes `data/live.json`; the app shows their date. AFCAT exam dates are in `js/facts.js`;
- **Wikipedia, Portal:Current events:** world events for the last three days (CC BY-SA 4.0);
- **PIB, Government of India:** press-release headlines (the feed is in Hindi).

The **News** page lists 45 days of it, defence items first, with filters, Mark read, and **Make a question**, which opens Your own questions with the item filled in. Once the app has been opened online, the latest copy also works offline. Opened from the folder (`index.html`), the app has no News page data: use the website for that.

If a source fails, the last good data stays and the failure is written in `errors` inside `data/live.json`. To run it by hand: Actions → Update exam dates and current affairs → Run workflow, or `python scripts/update.py`. GitHub pauses scheduled actions in a repository with no activity for 60 days; the daily commit counts as activity, but if it ever stops, re-enable it on the Actions tab.

## Adding your own questions

Use Practice → Written exams → Your own questions to paste new questions from news or notes, in this form:

```
Q: Which city hosted ...?
A) Pune
B) Delhi
C) Agra
D) Goa
Ans: B
Why: ...
```

Your own questions come first in the next test of their section.

## Real past papers

`papers/` holds 90 question papers with their answer keys: CDS (English, GK, Maths) from 2013 to 2026, and NDA General Ability (English and GK). They are UPSC's question papers, from [upsc.gov.in](https://upsc.gov.in/examinations/previous-question-papers), typed out from the scans so they can be practised against a clock. Questions with diagrams or formulas keep their picture from the scan. Each paper links to the PDF it came from. If a question looks wrong, that PDF is the authority. A paper's name says when its key is provisional (UPSC has not yet published the final key) or unofficial (no UPSC key; the answers are where at least 2 of 3 coaching keys agree).

To practise them, open Practice → Written exams → **Get the CDS and NDA papers**. It downloads about 260 MB once, and the papers then stay on that device and work without internet.

AFCAT papers are not published here. The ones that exist online are memory-based papers written up by coaching sites, and they belong to those sites. Anyone who has such files in this app's format can still load them with **Load from files**. `private/` is for files like that, and it is never committed.

`node check.js papers` refuses anything in `papers/` that is not a UPSC CDS or NDA paper, or that carries someone else's explanations.

## Your data

Answers and progress are saved in the browser, not in this folder and not on GitHub. Each device keeps its own, unless you sign in to an account (below).

Several people can share one device: Settings → **Who is practising**. Give yourself a name, then **Add a new person** for anyone else. Each person has their own days, answers, mistake notebook and file; past papers are shared. Today shows who is practising. To keep them safe, or to use a phone and a computer, download a backup in Settings on one device and choose **Restore or combine** on the other. **Combine** keeps the work of both, each test once, with this device's settings. Replace swaps everything for the backup.

### Accounts: the same progress on every device

Settings → **Your account**. Signed in, your progress is combined with the account whenever you are online, so a phone and a computer show the same days and answers. Work done on either is kept, each once; a question you delete stays deleted. Without an account, nothing changes.

Only the owner makes accounts: public sign-up is switched off, so the sign-in form refuses anyone the owner has not added. Each account can read and write only its own progress. The owner can see the progress kept in every account, so tell people that before giving them one.

**To give someone an account**, open the [Firebase console](https://console.firebase.google.com/project/ssb-practice-zp9dd/authentication/users) → Authentication → Users → **Add user**, enter their email and a password, and send both to them privately. To take an account away, choose **Disable account** or **Delete account** on that user. The setup itself is in `firebase/`, with how to change it in `firebase/README.md`.

## Your own pictures

Put practice pictures in `pictures/` as `1.jpg`, `2.jpg` and so on. The app finds them by itself. This repository and its website are public, so push only pictures that anyone may see.

## Files

| File | What it holds |
|---|---|
| `js/bank.js` | Words, situations, topics, interview questions |
| `js/oir.js` | Reasoning question generator |
| `js/math.js` | Maths question generator |
| `js/qb.js` | Question store, written-exam marking, past papers and your own questions |
| `js/qb-eng.js`, `js/qb-gk1.js`, `js/qb-gk2.js`, `js/qb-def.js` | English, general knowledge, defence and current-affairs questions |
| `js/gto.js` | Planning exercises and obstacle courses |
| `js/scenes.js` | Drawn pictures for PP&DT and TAT |
| `js/core.js` | Saving, sound, microphone, timed exam room |
| `js/mirror.js` | Compares what you write, say and do |
| `js/tests.js` | Each exercise, step by step |
| `js/app.js` | Daily plans and pages |
| `js/know.js`, `js/know/` | Knowledge pages, in English, Hindi and Hinglish |
| `js/account.js`, `firebase/` | Accounts: signing in, and combining progress with the account |
| `js/facts.js` | Exam dates, patterns, cut-offs and SSB timings from the research |
| `research/` | The research notes behind them, with sources |
| `papers/` | UPSC's CDS and NDA past papers, for Get the CDS and NDA papers |
| `scripts/update.py`, `.github/workflows/update.yml` | The morning update of dates and current affairs |
| `data/live.json` | What the morning update found |
| `sw.js`, `app.webmanifest` | Offline use and home-screen icon for the web version |

## After changing the code

Run `node check.js`. It checks:
- the generated reasoning and maths questions;
- every question in the banks;
- the planning exercises and obstacle courses;
- that `papers/` holds only UPSC's CDS and NDA papers;
- that every Knowledge entry has a source, and the translations match the English;
- the list of files kept for offline use.

A new file that the page loads must be added to the list in `sw.js`.

## Good to know

- The app does not score personality or predict selection.
- Exam patterns and current affairs change. Check the latest notice on upsc.gov.in and afcat.edcil.co.in.
- The fonts (Hind, Khand) are under the SIL Open Font License, see `fonts/OFL.txt`.
