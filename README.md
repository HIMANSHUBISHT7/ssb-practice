# Chest number: daily SSB practice

An offline app for one hour of SSB practice a day: OIR, PP&DT, TAT, WAT, SRT, SDT, group discussion, group planning, Lecturette, obstacle planning, interview and conference. Physical tasks are not included.

## Start

Download the folder and double-click `index.html` (Chrome or Edge). There is nothing to install and no internet is needed.

On a phone, open https://himanshubisht7.github.io/ssb-practice/ in Chrome or Safari and add it to the home screen. After the first visit it also opens without internet.

## Your data

Answers and progress are saved in the browser, not in this folder and not on GitHub. To keep them safe or move to another computer, use Settings to download a backup, then restore it there.

## Your own pictures

Put practice pictures in `pictures/` as `1.jpg`, `2.jpg` and so on. The app finds them by itself. This repository and its website are public, so push only pictures that anyone may see.

## Files

| File | What it holds |
|---|---|
| `js/bank.js` | Words, situations, topics, interview questions, defence quiz |
| `js/oir.js` | Reasoning question generator |
| `js/gto.js` | Planning exercises and obstacle courses |
| `js/scenes.js` | Drawn pictures for PP&DT and TAT |
| `js/core.js` | Saving, sound, microphone, timed exam room |
| `js/mirror.js` | Compares what you write, say and do |
| `js/tests.js` | Each exercise, step by step |
| `js/app.js` | Daily plan and pages |
| `sw.js`, `app.webmanifest` | Offline use and home-screen icon for the web version |

## After changing the code

Run `node check.js`. It checks the generated questions, planning exercises, obstacle courses and the list of files kept for offline use. A new file that the page loads must be added to the list in `sw.js`.

## Good to know

- The app does not score personality or predict selection.
- The defence quiz and board timings have not been checked against official sources.
- The fonts (Hind, Khand) are under the SIL Open Font License, see `fonts/OFL.txt`.
