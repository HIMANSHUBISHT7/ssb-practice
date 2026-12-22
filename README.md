# Chest number: daily SSB and written-exam practice

An offline app for daily practice in three parts. Take each part at any time of day, and in any order:

| Part | Time | What it holds |
|---|---|---|
| Screening | about 30 min | Officer Intelligence Rating (OIR) and Picture Perception and Discussion Test (PP&DT), as on the first day at the board |
| After screening in | about 30 min | TAT, WAT, SRT, SDT, group tasks, lecturette, interview and conference, one or two a day |
| Written exams | about 60 min | CDS and AFCAT: English, general knowledge, maths, reasoning, defence and current affairs |

Physical tasks are not included. A part you leave halfway waits for you.

## Start

Download the folder and double-click `index.html` (Chrome or Edge). There is nothing to install and no internet is needed.

On a phone, open https://himanshubisht7.github.io/ssb-practice/ in Chrome or Safari and add it to the home screen. After the first visit it also opens without internet.

## Seeing how you did

- **Today → Today's results, question by question:** every question of the day, with your answer, the right one and why. Tick "Show only wrong and left" to see just the mistakes.
- **Progress → Day by day:** each day's percentage, with arrows against the last comparable day.
- **Progress → Sections:** the last 7 days against the 7 before, seconds per question, and your weakest topic.

## Where the questions come from

- **Reasoning:** generated, 31 question types. Each test uses the types in about the proportions of the real OIR booklets.
- **Maths:** generated, 44 CDS and AFCAT topics, weighted like the CDS paper.
- **English, general knowledge, defence and current affairs:** 2,812 questions written for this app in the styles of recent papers. Current affairs cover January 2025 to December 2026.
- **Real past papers:** these are not part of the website. See below.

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

CDS and NDA papers are UPSC's; the AFCAT papers are memory-based papers from coaching sites. They are kept for personal study only, in `private/` on this computer. That folder is never committed or published. Each paper's name says when its key is provisional or unofficial.

To use them, open Practice → Load past-papers files and select all the files in `private/` in one go (you can also pick them a few at a time). On a phone, copy the files to the phone first. The papers then stay on that device.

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
| `sw.js`, `app.webmanifest` | Offline use and home-screen icon for the web version |

## After changing the code

Run `node check.js`. It checks:
- the generated reasoning and maths questions;
- every question in the banks;
- the planning exercises and obstacle courses;
- the list of files kept for offline use.

A new file that the page loads must be added to the list in `sw.js`.

## Good to know

- The app does not score personality or predict selection.
- Exam patterns and current affairs change. Check the latest notice on upsc.gov.in and afcat.cdac.in.
- The fonts (Hind, Khand) are under the SIL Open Font License, see `fonts/OFL.txt`.
