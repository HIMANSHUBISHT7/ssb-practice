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

## The exams page

**Exams** has:
- the next written-exam dates, with a countdown on Today;
- each exam's pattern, marking, recent cut-offs and a safe target;
- what each SSB test is like at the board;
- the common screening mistakes.

Each part has buttons to practise it. The numbers are in `js/facts.js`: when a new notice comes out, change them there. The full research notes, with every source, are in [`research/exams.md`](research/exams.md) (CDS and AFCAT) and [`research/ssb.md`](research/ssb.md) (SSB tests).

## Where the questions come from

- **Reasoning:** generated, 31 question types. Each test uses the types in about the proportions of the real OIR booklets.
- **Maths:** generated, 44 CDS and AFCAT topics, weighted like the CDS paper.
- **English, general knowledge, defence and current affairs:** 2,812 questions written for this app in the styles of recent papers. Current affairs cover January 2025 to December 2026.
- **Real past papers:** 90 CDS and NDA papers from UPSC. See below.

## Keeping it up to date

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

Answers and progress are saved in the browser, not in this folder and not on GitHub. To keep them safe or move to another computer, use Settings to download a backup, then restore it there.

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
| `js/facts.js` | Exam dates, patterns, cut-offs and SSB timings from the research |
| `research/` | The research notes behind them, with sources |
| `papers/` | UPSC's CDS and NDA past papers, for Get the CDS and NDA papers |
| `sw.js`, `app.webmanifest` | Offline use and home-screen icon for the web version |

## After changing the code

Run `node check.js`. It checks:
- the generated reasoning and maths questions;
- every question in the banks;
- the planning exercises and obstacle courses;
- that `papers/` holds only UPSC's CDS and NDA papers;
- the list of files kept for offline use.

A new file that the page loads must be added to the list in `sw.js`.

## Good to know

- The app does not score personality or predict selection.
- Exam patterns and current affairs change. Check the latest notice on upsc.gov.in and afcat.cdac.in.
- The fonts (Hind, Khand) are under the SIL Open Font License, see `fonts/OFL.txt`.
