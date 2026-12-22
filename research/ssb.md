# SSB screening and Stage 2: what the real tests look like (research notes, 22 Dec 2026)

Purpose: help an offline practice app match the real SSB, mainly the OIR (reasoning) part.
Method: official UPSC and Join Indian Army documents, coaching sites, and the transcripts of 8 YouTube videos.
- The transcripts were fetched free with the open-source `youtube-transcript-api` tool, run through `uvx`. They are Hindi auto-captions.
- 3 of the videos solve "original DIPR" OIR booklets (DIPR is the Defence Institute of Psychological Research, which writes the SSB tests).
- One SSBCrack book of 20 OIR sets (about 1,000 items) was turned into text, and its question wording was counted.
- Reddit cannot be reached by these tools. No Quora thread turned up. The web-search budget ran out near the end, so two last checks were not done (see section 7).
- joinindianarmy.nic.in returned HTTP 503 when fetched. Claims from its PDFs come from search-result summaries only.

## 0. Source key (cited below as [ID])

| ID | Source (date) |
|---|---|
| UPSC27 | UPSC CDS-I 2027 notice, issued 02.12.2026, "Intelligence and Personality Test", p.24: https://upsc.gov.in/uploads/2026/09/Notif-CDSE-I-27-Engl-02122027.pdf (read in full) |
| JIA-AFSB | AFSB call-up letter instructions (older NDA courses): https://joinindianarmy.nic.in/writereaddata/Portal/Images/pdf/CALL_UP_LETTER_3_AFSB_GANDHINAGAR_FOR_NDA_151_COURSE.pdf, plus the Varanasi NDA-157 letter (search summary only, site gave 503) |
| JIA-SCN | Selection Centre North call-up letter (NDA-157): https://joinindianarmy.nic.in/writereaddata/Portal/Images/pdf/CALL_UP_LETTER_SCN_JALANDHAR_FOR_NDA_(MEN)_157_COURSE.pdf (search summary) |
| NAVY | https://www.joinindiannavy.gov.in/en/page/selection-procedure.html (search summary: Stage I = "Intelligence Test, Picture Perception and Discussion test") |
| SC26 | SSBCrack, 22 Apr 2026, computer-based Stage 1 by year end: https://www.ssbcrack.com/2026/04/computer-based-stage-1-test-to-be-introduced-by-year-end-army-plans-major-ssb-reforms-to-reduce-overcrowding.html |
| SCE-CSSS | SSBCrackExams, 4 Apr 2026, CSSS and OPAM explained: https://ssbcrackexams.com/what-is-csss-and-opam-in-ssb-interview-new-screening-test-explained/ |
| SCE-REF | SSBCrackExams, 23 Apr 2026, Army SSB reforms: https://ssbcrackexams.com/indian-army-introduces-reforms-in-services-selection-board-process-for-enhanced-recruitment-efficiency/ |
| PW-NEW | Physics Wallah, 5 May 2026: https://www.pw.live/defence/exams/ssb-interview-new-pattern-2026 |
| DDE | Defence Direct Education, 5 Aug 2026: https://defencedirecteducation.com/2026/08/05/ssb-new-screening-process-explained/ |
| DR-CB | DefenceRoad (2026, no exact date), computer-based Stage 1: https://defenceroad.com/ssb/computer-based-stage-1 |
| NDD | NDD Academy blog (says "as of 6 Nov 2026"; search summary only, the fetch failed): https://nddacademy.com/blogs/ssb-stage-1-screening-in-2026/ |
| NCA | New Careers Academy, 30 Apr 2026: https://ncaacademy.com/ssb-oir-test-complete-guide/ |
| CAV | Cavalier, screening (2026): https://www.cavalier.in/screening-test |
| CAV5 | Cavalier, 5-day process, 27 Sep 2025: https://www.cavalier.in/post/ssb-interview-process-2026-complete-5-days-selection-explained |
| PW-OIR | Physics Wallah, 16 Jan 2025: https://www.pw.live/defence/exams/what-is-oir-test-in-ssb |
| SCE-OIR | SSBCrackExams OIR guide, updated 20 Jun 2025: https://ssbcrackexams.com/complete-guide-on-how-to-prepare-for-officers-intelligence-rating-oir-test-in-ssb-interview/ |
| SC15 | SSBCrack, "OIR test in a nutshell", 2015: https://www.ssbcrack.com/2015/08/oir-test-in-a-nutshell.html |
| SC-VERB | SSBCrack, verbal test syllabus (updated 2022): https://ssbcrack.com/2013/01/verbal-intelligence-test-syllabus.html |
| SC-TRICK | SSBCrack, tricky questions, 2011: https://ssbcrack.com/2011/07/few-tricky-questions-in-verbal-and-non.html |
| SC-BOOK | SSBCrack "OIR Test – 20 sets, 50 questions each", mirrored at https://aim-olive-ssb.vercel.app/SSB-Interview-main/Stage%20I/OIR/OIR%20Test%2005%20By%20SSBCrack.pdf (product page: https://ssbcrack.com/2022/08/1000-questions-oir-test-ssb-interview-20-oir-sets.html) |
| YT34 | "OIR – DIPR 34 Complete Solution" (dated Jul 2026 in search results): https://www.youtube.com/watch?v=2FsmopC_RJY (transcript read in full) |
| YT-TYPES | "Type of questions asked in SSB OIR, original DIPR questions": https://www.youtube.com/watch?v=f1-qzM2lXz8 (transcript read) |
| YT-SETS | "Complete O.I.R sets solutions for SSB screening", a long chapter-wise video: https://www.youtube.com/watch?v=bsZ88UXb8k8 (transcript sampled by keyword) |
| YT-ORIG | "SSB OIR original DIPR questions": https://www.youtube.com/watch?v=-8nxIjBy6yk (transcript skimmed) |
| WIKI | https://en.wikipedia.org/wiki/Services_Selection_Board (mostly unsourced; tagged "needs citations" since 2016) |
| SC-PPDT | SSBCrack PPDT basics, 2015: https://www.ssbcrack.com/2015/03/basics-of-picture-perception-and-discussion-test.html |
| SC-SCR | SSBCrack screening, updated 2022: https://ssbcrack.com/2013/07/how-to-crack-screening-test-in-ssb.html |
| SC-TOP10 | SSBCrack, top 10 screen-out reasons, 2022: https://www.ssbcrack.com/2022/04/top-ten-reasons-for-getting-screened-out.html |
| DR-PPDT | DefenceRoad PPDT (2026): https://defenceroad.com/ssb/ppdt |
| DR-SSB | DefenceRoad SSB overview (2026): https://defenceroad.com/ssb |
| PPDT-DECK | Scribd PPDT slide deck (user upload): https://www.scribd.com/document/866724713/PowerPoint-Presentation |
| SC-PSY | SSBCrack psychology tests, updated Feb 2023: https://www.ssbcrack.com/2022/12/all-about-psychology-tests-in-ssb-interview.html |
| SC-GPE | SSBCrack GPE procedure, 2021: https://www.ssbcrack.com/2021/09/group-planning-exercise-at-ssb-interview-full-procedure.html |
| SCE-GTO | SSBCrackExams GTO tasks, 13 Feb 2024: https://ssbcrackexams.com/what-are-gto-tasks-in-ssb/ |
| LECT | Lecturette: https://ssbcrack.com/2013/07/golden-tips-for-lecturette-in-gto-task.html and https://www.talkdrill.com/blog/exams/upsc-interview/ssb-lecturette-and-gd-topics/ (search summaries) |
| SC-RF | SSBCrack, 10 rapid-fire questions, 2023: https://www.ssbcrack.com/2023/03/how-to-answer-the-10-rapid-fire-ssb-interview-questions.html |
| RF2 | https://ssbcrackexams.com/what-are-rapid-fire-questions-in-ssb-interview-and-how-to-face-them and https://defencedirecteducation.com/2021/08/25/ssb-rapid-fire-questions/ (search summaries) |
| BYJU | https://byjusexamprep.com/officer-intelligence-rating-oir-test-for-ssb-interview-i (search summary; the same table is in SC-BOOK) |

Trust levels:
- **Official:** UPSC27, JIA-*, NAVY.
- **Everything else:** coaching sites or YouTube. Treat these as candidate reports, not rules.

---

## 1. Screening (Stage 1)

### 1.1 Official position (as of Dec 2026)
- Stage I is the OIR tests plus PP&DT. Candidates are "shortlisted based on combination of performance in OIR Test and PP&DT". Only those who clear Stage I sit Stage II, which runs over 4 days: Interview, GTO tasks, psychology tests and the Conference [UPSC27]. This notice was issued on 02.12.2026 for the April 2027 exam and still names OIR and PP&DT. **It does not mention computer-based screening.**
- **Failed candidates go home the same day.** Stage I happens on the day of reporting, and anyone screened out is sent back that afternoon. AFSB letters say results come by 1400 hrs on Day 1 [JIA-SCN], [JIA-AFSB].
- **Air Force flying branch:** CPSS (the Computerised Pilot Selection System) is separate from Stage I. A candidate takes it only once in a lifetime, and failing it bars the flying branch [JIA-AFSB], [UPSC27].
- **Navy:** the Navy also lists Stage I as an intelligence test plus picture perception and discussion [NAVY].

### 1.2 OIR format (no official numbers are published; sources disagree)

| Item | What sources say |
|---|---|
| Number of tests | 2 booklets everywhere [NCA], [CAV], [SCE-OIR], [SC15], [WIKI] |
| Verbal vs non-verbal | **Disputed.** Booklet 1 verbal and booklet 2 non-verbal [NCA], [CAV]. Each booklet mixes verbal and non-verbal [SC15]. The SSBCrack sets and the DIPR 34 booklet are mixed, about 44% figure items per 50 [SC-BOOK], [YT34]. Probably different DIPR booklet versions are in use, so mixed booklets should be supported. |
| Questions per booklet | 40–50 [SCE-OIR], [CAV], [SC15]; ~50 [WIKI]; 50–55 [NCA]; "approximately 54–55" [SC-BOOK]; 55–60 verbal [SC-VERB]; the DIPR 34 booklet had 40 [YT34] |
| Time per booklet | ~17 min [NCA], [CAV]; 17–20 min [SCE-OIR]; ~40 min for both together [SC15]; ~15 min for 55–60 verbal items [SC-VERB]; 22 min verbal / 17 min non-verbal (Byju's, via search); 30–40 min per paper [CAV5] (outlier). **Best estimate: about 15–20 min per booklet, about 18–20 s per item.** Staff state the exact numbers on the day. |
| Practice items | A practice set of ~10–15 items with the answers shown comes first [SC15] |
| Marking | No negative marking [NCA], [CAV], [SC-BOOK] |
| Watch | Not allowed in the test hall [SC-BOOK] |
| Medium | Pen and paper with an OMR sheet [NCA], [CAV], [DR-CB]. Many DIPR items still say "write the number / write Yes or No / write the second letter on the answer sheet" [SC-BOOK], [YT34]. |
| Options | 4 or 5 options; some items need two answers ("which two figures belong to Class A") or a written letter, number or Yes/No [SC-BOOK], [YT34] |
| Difficulty | Single items are easy to moderate: "Class 10" [CAV], "Class 8–9 arithmetic" [NCA], "comparatively easy vs bank/SSC, the major factor is time" [SC-BOOK]. Speed is the real hurdle [SCE-OIR], [NCA]. The DIPR booklets get reused: YT34 claims set 34 was seen at AFSBs 1–5 and many Army SSBs within about 6 months (unverified). |
| Board differences | None documented. NCA says the format is the same at all centres and entries, and the question booklets rotate. No source gives a 2024–26 difference between Army SSBs, NSBs and AFSBs. **Unconfirmed.** |

### 1.3 How the OIR rating is used
- Raw score becomes an **OIR rating of 1 to 5, where 1 is best** [SCE-OIR], [PW-OIR], [SC-BOOK], [NCA]. The candidate is never told the grade (search summary of defencestudy/opencanvas pages).
- **The screening decision combines the rating with PP&DT grades.** In one unofficial model, each of the 3 assessors (psychologist, GTO, IO) gives Y, D (doubtful) or N for PP&DT, and that is combined with the OIR rating [SC-BOOK], [BYJU]. Their examples:
  - OIR 1 with D/N/N can still be screened in.
  - OIR 5 needs Y from all three assessors.
- Others call it a "weighted matrix" of OIR and PP&DT, where a strong OIR does not rescue a poor PP&DT [CAV]. Grade 3 is said to be the typical minimum or a grey zone [NCA].
- **OIR is also said to matter after screening**, for the merit list and recommendation [SC15]. Not official.
- Screened-in rate: ~30% [CAV]; 25–40% (60–75% fail Day 1) [SC-BOOK]; 40–50% [DR-SSB]. These are estimates only.

### 1.4 Planned computer-based screening ("CSSS" and "OPAM")

| Point | Detail |
|---|---|
| Origin | Indian Army video and statements in about Mar–Apr 2026. Stage 1, in use since 1998, is to become computer-based "by the end of 2026" [SC26], [SCE-REF]. A briefing officer said "next one or two months" [DR-CB]. |
| CSSS (cognitive) | About 70 items over 9–10 sub-tests: map memory, working memory, selective attention, auditory discrimination, space perception (2D/3D), visualization, form perception, perceptual speed, linguistic ability, sustained attention [PW-NEW], [DR-CB], [SCE-CSSS] |
| OPAM (personality) | About 120 self-report items with options A–E, mapped to the 15 OLQs (the Officer-Like Qualities the SSB assesses). PW-NEW expands the name as "Objective Personality Assessment Measure"; SCE-CSSS says "Officer Potential Assessment Model". |
| Total and time | About 190 items in about 1.5 h [PW-NEW]; "about 30 minutes, instant result" [DDE] (conflict) |
| Test rules | Some sub-tests time each question, and an answer cannot be changed after moving on. Others time the whole test and allow arrow-key navigation. An unscored practice comes before each sub-test [DR-CB], [PW-NEW]. |
| Status (22 Dec 2026) | **Not confirmed live anywhere.** DDE (Aug 2026) says it is not implemented, with trials at "some SSB/AFSB boards", and OIR/PP&DT remain official. NDD (6 Nov 2026) says reports come only from coaching sites, and the NDA-II/CDS-II 2026 SSBs (Dec 2026–Jan 2027) are expected on the old format. UPSC27 (2 Dec 2026) still says OIR plus PP&DT. One blog's claim that it was "active at all centres by July 2026" is contradicted by these. |
| Days 2–5 | Unchanged under the plan [DR-CB], [SCE-CSSS] |

Other reported 2026 reforms (Army, unofficial reports) [SC26], [SCE-REF]:
- Candidates may choose their SSB dates and centre.
- A UPSC "CDSTE" exam for TGC and SSC(Tech) entries from 2027.
- New shortlisting for NCC entry.
- TES entry to merge into the NDA written exam.
- Note: Selection Centre North moved from Kapurthala to Jalandhar [CAV5].

---

## 2. OIR question types: frequency, difficulty and original examples

### 2.1 What a real DIPR booklet looks like (the most useful finding)
**Real DIPR-style booklets are not RS-Aggarwal bank-exam reasoning.** Heavy topics like blood relations, seating or coding are rare in them. They lean on fast "rule spotting" with unusual answer instructions.

Item mix of one complete 50-item set (SSBCrack Set 1 [SC-BOOK]). All 20 sets follow almost the same order of templates:

| Count | Item type |
|---|---|
| 9 | Figure classification, "Group A / Class A" (often "which **two** belong to Class A") |
| 7 | Figure series ("write the number of the figure which will come next") |
| 4 | Figure analogy / pattern |
| 2 | Cubes alike (Yes/No) |
| 6 | Dictionary order ("which comes LAST") |
| 4 | Jumbled word or sentence: "write the SECOND letter of the rearranged word" or "the LAST letter of the rearranged sentence" |
| 5 | Odd one out (3 words, 1 number group, 1 letter group) |
| 3 | Word analogy ("A is to B as C is to __", 5 options) |
| 2 | Series: "which two numbers / letter groups come next" |
| 2 | Add / Subtract with missing digits |
| 2 | "Write the number of the correct choice": a digit-counting or arithmetic word problem |
| 1 | Statement True / Probable / False / Absurd |
| 1 | Statement–justification (choose the best of 4 reasons) |
| 1 | "Which item stands in the middle" when arranged in logical order |
| 1 | Choose one word from each of 3 lines to make a true sentence |

That is about 22 figure items and 28 verbal or number items out of 50.

Template counts over all 20 sets (≈1,000 items):

| Count | Template |
|---|---|
| 139 | Figure series |
| ~160 | Class A / Group A |
| ~119 | Dictionary |
| 100 | Odd one out |
| ~78 | Rearranged word or sentence |
| ~76 | Word analogy |
| 40 | Cubes alike |
| 40 | Number or letter series |
| 40 | Correct-choice arithmetic / counting |
| 40 | Add / subtract |
| 20 | True/False/Absurd |
| 20 | Justification |
| 20 | Middle item |
| 20 | One word per line |

The DIPR 34 booklet (40 items) [YT34] is a different version:
- Many "find if the two cubes are alike, write Yes/No" items, plus Group-A cube items.
- Statement True/False/Probable/Absurd, statement–justification and proverb meaning.
- Synonyms of an underlined word in a sentence.
- "Write the last digit of the smallest number" (traps: numbers with different digit counts) and "how many 4s come just after 9".
- Dictionary order.
- Two arithmetic chain problems (ink-pot = books = wages; change and tip in paise).
- Clock: both hands moved 90°, and the angle at 6:15 is 97.5°.

The long chapter-wise video [YT-SETS] covers these chapters: group cubes, cubes and dice alike, statement and justification, statement True/False/Absurd (including GK statements), addition and subtraction with missing digits, mathematical operations, pattern completion, jumbled sentences, meaningful words, proverbs, sequence ("which is in the middle"), relation (analogy, verbal and non-verbal), series (verbal and non-verbal), synonyms and antonyms, odd one out, clock, mirror image, paper cutting.

YT-TYPES adds:
- Odd number out (not a multiple of 7, and similar).
- Series with rising differences (+7, +10, +13, +16).
- GK-flavoured analogies (producer : photosynthesis :: consumer : diet).
- Logical order of words (galaxy, universe, world, Asia, India).
- Assertion with a science reason (lightning is seen before thunder).
- Letter series with +1/+2/+3 steps.
- Dictionary order, called "the easiest and 4–6 per paper".

### 2.2 Frequency and difficulty by type
Key for frequency:
- **C** (common): in most booklets.
- **S** (sometimes): in some booklets, or 1–2 items.
- **R** (rare): mostly in coaching syllabi, little direct evidence.

Difficulty is as candidates and coaches report it. Speed adds to all of them.

| Type | Freq. | Reported difficulty | Evidence |
|---|---|---|---|
| Figure classification, Group A/B and "which two belong to Class A" | C | moderate; rule discovery is the hard part | SC-BOOK, YT34, YT-SETS |
| Figure (non-verbal) series | C | easy–moderate; 2 elements moving differently is hard | SC-BOOK, YT-SETS, NCA |
| Dictionary order | C | easy (long shared prefixes slow you down) | SC-BOOK, YT34, YT-TYPES |
| Odd one out (word, number, letter group) | C | easy–moderate | SC-BOOK, NCA, SC-VERB |
| Word analogy (incl. GK, antonym, sound, product) | C | easy–moderate; vocabulary-dependent | SC-BOOK, YT-TYPES |
| Jumbled word or sentence, then extract a letter | C | easy; the instruction trap is the risk | SC-BOOK, YT-SETS |
| Number or letter series (incl. "two next", interleaved, two-rule) | C | moderate; two-rule and interleaved ones are the hardest verbal items | SC-BOOK, YT-TYPES, NCA |
| Cubes and dice alike (Yes/No), cube group | C | hardest non-verbal for most; "needs a lot of practice" | YT34, SC-TRICK, testbook via search |
| Arithmetic word problems (chain equivalence, money, time, ages, legs/heads, digits in page numbers) | C (2–4 per booklet) | easy–moderate, Class 8–9 | YT34, SC-BOOK, NCA |
| Statement True/Probable/False/Absurd (incl. science and GK) | S–C | moderate; False vs Absurd is the trap | SC-BOOK, YT34, YT-SETS |
| Statement–justification (best or incorrect reason) | S–C | easy–moderate | SC-BOOK, YT34 |
| Logical order, "which comes in the middle" | S–C | easy | SC-BOOK, YT-TYPES |
| Add / subtract with missing digits | S | easy–moderate | SC-BOOK, YT-SETS |
| Digit or letter counting under conditions; "last digit of smallest" | S | easy; reading trap | SC-BOOK, YT34 |
| Choose one word per line to form a sentence | S | easy–moderate | SC-BOOK |
| Synonym / antonym (often an underlined word in a sentence) | S | moderate (vocabulary) | YT34, YT-SETS, SC-VERB |
| Proverb meaning | S | easy–moderate | YT34, YT-SETS |
| Coding–decoding | S | moderate | SC-VERB, SC-BOOK samples, PW-OIR, NCA |
| Mathematical operations / sign interchange / missing signs | S | moderate | SC-VERB, YT-SETS |
| Clock (angle, hands moved, mirror clock) | S | moderate | YT34, testbook sample via search |
| Blood relations | S | moderate | SC-VERB, PW-OIR, NCA |
| Directions (incl. shadow) | S | moderate | SC-VERB, PW-OIR, CAV |
| Figure analogy / pattern completion / figure matrix | S | moderate | SC-BOOK, YT-SETS, NCA |
| Mirror image | S | easy–moderate | NCA, CAV, YT-SETS |
| Paper folding and cutting | S | moderate | NCA, CAV, YT-SETS |
| Ranking / ordering (taller-shorter, position in row) | S–R | easy–moderate | SC-BOOK syllabus, CAV |
| Embedded (hidden) figures | S–R | moderate | NCA, PW-OIR, SCE-OIR (listed; no DIPR item seen) |
| Water image | R | easy | PW-OIR, CAV (listed) |
| Counting figures (triangles, squares) | R | moderate | NCA (listed) |
| Word building / word formation / spelling | R | easy | SC-VERB, SC-TRICK |
| Alphabet test (position, pairs) | R | moderate | SC-BOOK syllabus ("identification of letters") |
| Calendar | R | moderate | no direct DIPR evidence |
| Seating arrangement | R | moderate–hard | NCA mentions it; no DIPR item seen |
| Syllogism / logical Venn diagram | R | moderate | CAV, SC-BOOK syllabus |
| Inequalities, statement–conclusion/assumption | R | moderate | no DIPR evidence (bank-exam types) |
| Dot situation | R | moderate | not seen in any source; keep as variety only |

### 2.3 Original example questions (written for this file; answers checked with a script where numeric)
Answer format used below: **A:** answer, then the reason.
Figure items are given as text specs the app can draw.

**Number series**
1. 4, 6, 12, 14, 28, 30, ? **A: 60.** The steps alternate +2 and ×2.
2. 2, 9, 28, 65, 126, ? **A: 217.** Each term is n³ + 1.
3. Which two come next: 5, 20, 8, 17, 11, 14, ?, ? **A: 14, 11.** These are two series interleaved: odd places go +3 (5, 8, 11, 14) and even places go −3 (20, 17, 14, 11).
4. Find the wrong term: 3, 8, 15, 24, 34, 48. **A: 34.** The rule is n² − 1, so that term should be 35.

**Letter / alphanumeric series**
1. AZ, CX, FU, JQ, ? **A: OL.** First letters go +2, +3, +4, +5 and second letters go −2, −3, −4, −5.
2. Z1A, X3D, V6G, T10J, ? **A: R15M.** Letters go −2, numbers go +2, +3, +4, +5, and the last letters go +3.

**Coding–decoding**
1. If GARDEN is written HZSCFM, how is FLOWER written? **A: GKPVFQ.** Letters alternate +1 and −1.
2. "sky is blue" = ta pa ki, "blue water flows" = ki mo ru, "water is cold" = ru pa so. What is the code for "sky"? **A: ta.** blue = ki, is = pa and water = ru come from the shared words, which leaves ta.
3. CAT = 24 and DOG = 26. What is BIRD? **A: 33.** Add the alphabet positions: 2 + 9 + 18 + 4.
4. Each letter is replaced by its opposite letter (A↔Z, B↔Y, …). What is LIGHT? **A: ORTSG.** Each letter's position becomes 27 − its position.

**Analogy (word, number, letter)**
1. Seismograph : earthquake :: anemometer : ? (rain / wind speed / humidity / pressure) **A: wind speed.** Each instrument measures that thing.
2. 7 : 50 :: 11 : ? **A: 122.** The rule is n² + 1.
3. ACE : BDF :: PRT : ? **A: QSU.** Each letter moves +1.

**Odd one out**
1. 4523, 6341, 2714, 8053, 3092 **A: 8053.** Its digit sum is 16; all the others sum to 14.
2. BDGK, CEHL, DFIM, EGJO, FHKO **A: EGJO.** The others step +2, +3, +4; this one ends with +5.
3. Mercury, Venus, Titan, Mars, Saturn **A: Titan.** It is a moon; the rest are planets.

**Blood relations**
1. Pointing to a photo, Ravi says, "Her mother is the only daughter of my mother." What is Ravi to the girl? **A: maternal uncle.** The only daughter of Ravi's mother is Ravi's sister, who is the girl's mother.
2. Code: A+B means A is mother of B, A−B means A is brother of B, A×B means A is father of B. What does P × Q − R + S mean? **A: P is S's maternal grandfather.** P is father of Q, Q is brother of R (so P is R's father), and R is mother of S.

**Directions**
1. Walk 10 km north, turn right and walk 4 km, turn right and walk 16 km, then turn left and walk 4 km. Where are you from the start? **A: 10 km south-east.** The final offset is 8 km east and 6 km south.
2. Soon after sunrise, Ram and Shyam face each other, and Ram's shadow falls exactly to his right. Which way is Shyam facing? **A: north.** The shadow falls west, so Ram faces south, and Shyam faces Ram.

**Ranking / order**
1. In a row of 40, Asha is 14th from the left and Neha is 17th from the right. How many people stand between them? **A: 9.** Neha is 24th from the left, so 24 − 14 − 1 = 9.
2. Q is taller than P but shorter than T. R is the tallest. S is shorter than P. Who is third tallest? **A: Q.** The order is R > T > Q > P > S.

**Seating arrangement**
1. A–F sit in a row facing north. B is at the left end, with D next to B. F is at the right end. C sits between A and E. A is not next to D. Who is third from the right? **A: C.** The order is B D E C A F.
2. P, Q, R, S, T sit in a circle facing the centre. Q is immediately left of P, R is second to the right of P, and T is not next to Q. Who is immediately right of P? **A: T.** Going clockwise the order is P, Q, S, R, T. (Facing the centre, your left is clockwise.)

**Calendar**
1. 15 Aug 2026 is a Saturday. What day is 15 Aug 2027? **A: Sunday.** The year in between has 365 days, which adds 1 odd day.
2. 1 Jan 2026 was a Thursday. What day is 1 Jan 2027? **A: Friday.** 2026 is not a leap year.

**Clock**
1. What is the angle between the hands at 7:20? **A: 100°.** |30×7 − 5.5×20| = 100.
2. When are the hands together between 4 and 5? **A: 21 9/11 minutes past 4.** That is 240/11 minutes.
3. A clock seen in a mirror shows 3:40. What is the real time? **A: 8:20.** Subtract from 12:00.

**Mathematical operations / signs**
1. If + means ×, × means −, − means ÷ and ÷ means +, find 18 − 6 + 4 × 2 ÷ 5. **A: 15.** It becomes 18 ÷ 6 × 4 − 2 + 5.
2. Which two signs must be swapped to make 12 × 4 + 6 ÷ 2 − 3 = 12 true? **A: × and ÷.** That gives 12 ÷ 4 + 6 × 2 − 3 = 12, and no other single swap works.

**Missing-digit addition / subtraction (DIPR "Add:" and "Subtract:")**
1. 4_7 + 38_ = 843. What is the sum of the missing digits? **A: 11.** The sum is 457 + 386.
2. 7_2 − 28_ = 446. What are the missing digits? **A: 3 and 6.** The sum is 732 − 286, with borrowing.

**Dictionary order**
1. Which comes LAST: Plantation, Planetary, Plaintive, Plankton, Plaster? **A: Plaster.** After "pla", s is the highest letter.
2. Which is in the MIDDLE: Recommend, Recompense, Reconcile, Recollect, Recommence? **A: Recommend.** The order is Recollect, Recommence, Recommend, Recompense, Reconcile.

**Jumbled word / sentence, then extract a letter**
1. Rearrange TNMEERNVOG into a word and write its 4th letter. **A: E.** The word is GOVERNMENT.
2. "river the crossed boat soldiers by the": write the LAST letter of the sentence. **A: T.** The sentence is "The soldiers crossed the river by boat."

**Word formation**
1. Which word cannot be made from CONSTITUTION: TUITION, NOTION, CONTOUR, COUNTS? **A: CONTOUR.** There is no R.
2. Which letter can go in front of EAT, OUR, ARK, INK to make new words? **A: P** (PEAT, POUR, PARK, PINK).

**Alphabet test**
1. The second half of the alphabet (N–Z) is written in reverse. What is the 5th letter to the right of the 10th letter from the left? **A: Y.** That is position 15, and the order after M runs Z, Y, …
2. In SECTOR, how many pairs of letters have as many letters between them in the word as in the alphabet? **A: 2** (S–O and T–R).

**Counting / instruction-following (DIPR)**
1. In 3 7 4 1 3 7 9 3 7 2 7 3 7 8 6 3 7, how many 7s come right after a 3 and right before an even number? **A: 3.**
2. Write the last digit of the second-largest of 70913, 79013, 709130, 71903, 709031. **A: 1.** Only two of these numbers have six digits, and 709031 is the smaller of them.
3. How many digits are needed to number pages 1 to 250? **A: 642.** That is 9 + 180 + 453.

**Arithmetic word problems**
1. Speed: a convoy covers 120 km at 40 km/h, then 120 km at 60 km/h. What is the average speed? **A: 48 km/h.** 240 km takes 5 h.
2. Work: A digs a trench in 12 days and B in 18. They work together for 4 days, then A leaves. How many more days does B need? **A: 8.** 5/9 is done, and B needs 4/9 ÷ 1/18.
3. Age: 5 years ago a father was 7 times his son's age, and in 5 years he will be 3 times. What are their ages now? **A: 40 and 10.**
4. Percentage: a price rises 20% and then falls 20%. **A: 4% net fall.**
5. Ratio: boys to girls is 5 : 3. After 12 more girls join, it is 5 : 4. How many boys? **A: 60.**
6. Profit: goods are marked 25% above cost and sold at 10% off. **A: 12.5% profit.**
7. Chain (DIPR style): 3 pens cost as much as 2 notebooks, 5 notebooks as much as 4 geometry boxes, and a box costs ₹75. What does a pen cost? **A: ₹40.**
8. Change (DIPR style): a ₹500 note pays for 3 items at ₹85, and ₹225 comes back. What was the tip? **A: ₹20.** The change due was ₹245.
9. Legs and heads: among cows and hens, the legs are 14 more than twice the heads. How many cows? **A: 7.**

**Statement True / Probable / False / Absurd (DIPR)**
1. "A man on the deck of a moving ship drops a coin, and it lands near his feet." **A: True.** The coin shares the ship's motion.
2. "The river flowed uphill because the villagers were thirsty." **A: Absurd.** The cause makes no sense. **False** is for a meaningful but wrong statement, such as "Ice sinks in water."
3. "It will rain in Chennai next July." **A: Probable.**

**Statement–justification**
1. "Soldiers on long marches are told to drink water at intervals because…" (1) water is free (2) it stops hunger (3) it prevents dehydration and fatigue (4) officers insist. **A: 3.**
2. "Night driving on hill roads is discouraged because…" (1) shops are shut (2) visibility is poor and the bends are sharp (3) fuel use rises (4) police check more. **A: 2.**

**Proverb meaning**
1. "Still waters run deep." **A:** A quiet person may have deep knowledge or feelings.
2. "Don't count your chickens before they hatch." **A:** Don't rely on a result before it happens.

**Synonym / antonym (underlined word in a sentence)**
1. "The commander's TERSE reply ended the debate": (1) rude (2) brief and to the point (3) lengthy (4) confused. **A: 2.**
2. What is the antonym of FRUGAL: thrifty, careful, extravagant, modest? **A: extravagant.**

**Logical order, "which comes in the middle"**
1. Brigade, Company, Platoon, Battalion, Section **A: Company.** From smallest to largest: Section, Platoon, Company, Battalion, Brigade.
2. Harvest, Sowing, Ploughing, Irrigation, Marketing **A: Irrigation.** The order is Ploughing, Sowing, Irrigation, Harvest, Marketing.

**One word per line**
1. "A [compass / barometer / thermometer / speedometer] shows [direction / pressure / height / colour] using a [magnetised / heated / painted / frozen] needle." **A: 1, 1, 1.**
2. "A [doctor / pilot / farmer / tailor] uses a [plough / scalpel / runway / needle] to [stitch / harvest / till / land] the soil." **A: farmer, plough, till.**

**Inequality (coded)**
1. P ≥ Q > R, R = S < T. Conclusions: I. P > S. II. T > Q. **A: only I.** T cannot be compared with Q.
2. X ≥ Y = Z, Z ≤ W. Conclusions: I. X > Z. II. X = Z. **A: either I or II.**

**Syllogism**
1. All pilots are officers. Some officers are swimmers. Conclusions: I. Some pilots are swimmers. II. Some swimmers are officers. **A: only II.**
2. No cadet is lazy. All athletes are cadets. Conclusions: I. No athlete is lazy. II. Some lazy people are athletes. **A: only I.**

**Statement–assumption / course of action**
1. "Carry an umbrella; the forecast says heavy rain tonight." Assumptions: I. Forecasts are generally reliable. II. An umbrella gives some protection. **A: both are implicit.**
2. "Several students fainted at a summer morning assembly." Actions: I. Shorten the assembly or move it to shade. II. Ban assemblies for good. **A: only I.**

**Missing number in figures / matrices**
1. Rows: [3, 4, 25], [5, 12, 169], [6, 8, ?] **A: 100.** The third number is a² + b².
2. Opposite sectors of a wheel: 2–12, 3–27, 4–48, 5–? **A: 75.** The rule is 3n².

**Figure series** (text spec)
1. A square holds an arrow and dots. The arrow points up, right, down, left (90° clockwise each step), and the dot count is 1, 2, 3, 4. What is next? **A: arrow up with 5 dots.**
2. A circle moves one corner clockwise each step and a triangle moves two corners anticlockwise. The steps are: (circle TL, triangle BR), (TR, TL), (BR, BR), (BL, TL). What is next? **A: circle TL, triangle BR.**

**Figure analogy**
1. Big square with a small circle inside : big circle with a small square inside :: big triangle with a small star inside : ? **A: big star with a small triangle inside.**
2. A line with 3 ticks above : the same line with 4 ticks below :: a line with 5 ticks above : ? **A: 6 ticks below.**

**Figure classification / Group A (DIPR)**
1. Odd figure out: triangle with 1 dot, square with 2, pentagon with 3, hexagon with 5, heptagon with 5. **A: the hexagon.** The rule is dots = sides − 2, so it should have 4.
2. Group A is a shaded small shape inside a large unshaded shape with the same number of sides. Group B is anything else. Which **two** belong to Group A?
   - (1) shaded hexagon inside a hexagon
   - (2) shaded square inside a circle
   - (3) unshaded triangle inside a triangle
   - (4) shaded rectangle inside a square

   **A: 1 and 4.**
3. Letter group: Group A is D4, H8, L12, P16. Group B is C4, G6, K12, M14. Which belongs to Group A: T19, W23, R17, U20? **A: W23.** In Group A the letter's alphabet position equals the number.

**Cubes and dice (incl. DIPR "alike")**
1. A cube painted on all faces is cut into 64 equal cubes. How many have exactly 2 painted faces? **A: 24.** It is 12 edges × 2. As follow-ups: 8 cubes have no paint and 24 have one painted face.
2. Two views of one die show the faces 1, 2, 3 and 1, 4, 5. Which face is opposite 1? **A: 6.** Faces 2 to 5 are all next to 1.
3. "Alike?" (all six symbols are different). Cube X shows (top, front, right) = (star, circle, triangle). Cube Y shows (circle, triangle, star). Cube Z shows (star, triangle, circle).
   - **A: X–Y Yes.** Turning the cube about that corner rotates the three faces in a cycle.
   - **A: X–Z No.** Z is the mirror arrangement.

**Mirror / water image**
1. Which word looks unchanged in a vertical mirror: NOON, TOOT, DEED, SOS? **A: TOOT.** It needs letters that are symmetric left-to-right and a palindrome.
2. Which word looks unchanged as a water image: CHOICE, BOAT, DOVE, HOME? **A: CHOICE.** Every letter is symmetric top-to-bottom.

**Embedded figure**
1. Which contains a "+" shape: (1) a square with both diagonals (2) a square with both mid-lines (3) a circle with one diameter (4) a triangle with its medians? **A: 2.**
2. Which contains a small square: (1) a triangle split by its midlines (2) a hexagon with the diagonals from one vertex (3) a large square split into a 2×2 grid (4) a circle with a star inside? **A: 3.**

**Figure completion / matrix**
1. Row 1 is a black circle, white square, grey triangle. Row 2 is a white triangle, grey circle, black square. Row 3 is a grey square, black triangle, ? **A: white circle.** Each row and column has each shape and each shade once.
2. The line counts per cell are 1, 2, 3 / 2, 3, 4 / 3, 4, ? **A: 5 lines.**

**Paper folding / cutting**
1. A square is folded in half left to right, then top to bottom, and one hole is punched in the middle of the folded square. **A: 4 holes**, one in the centre of each quarter.
2. A strip is folded in half 3 times in the same direction and punched once. **A: 8 holes.**

**Counting figures**
1. In a triangle, a line runs from the apex to the base, and a line parallel to the base crosses both sides and that line. How many triangles? **A: 6.** There are 3 apex pairs × 2 bases.
2. How many rectangles, including squares, are in a 2-row × 3-column grid? **A: 18.** It is C(3,2) × C(4,2).

**Dot situation**
1. The dot is inside the circle and the triangle but outside the square. Options:
   - (1) circle and triangle overlap entirely inside the square
   - (2) circle and triangle overlap, with part of the overlap outside the square
   - (3) circle entirely inside the square, with the triangle crossing both

   **A: 2.**
2. Two dots: one inside all three shapes, one in the square only. Choose the option where both regions exist. **A:** the option where all three shapes share a region and part of the square lies outside the other two.

---

## 3. PP&DT procedure

| Step | Timing | Notes and sources |
|---|---|---|
| Picture | 30 s, one hazy picture on a screen | All sources agree [SC-PPDT], [CAV], [DR-PPDT], [WIKI], [PPDT-DECK] |
| Character box | ~1 min after the picture | Record the number of characters, and for each one the age, sex and mood (+ / − / neutral). Mark the main character. Some sheets also ask for the action [WIKI], [DR-PPDT], [PPDT-DECK], [SC-SCR]. Don't hedge (writing "1 or 2") [DR-PPDT]. |
| Story | **Disputed.** About 3 min after the box (about 4 min total writing) [SC-PPDT says "about 3–3.5 min"], [SC-SCR says 4 min total]. Others say 4 min for the story after the 1 min box [DR-PPDT], [CAV], [PPDT-DECK]. | ~70 words [WIKI], 80–110 [DR-PPDT], 100–150 [doondefencedreamers via search]. The story needs a past, a present and an outcome, with a hero who acts. |
| Break | ~5 min to rehearse, or the sheet is returned briefly to recall the story | [SC-SCR], [SC-PPDT] |
| Narration | ~1 min each (45–60 s) | Groups of 8–18 sit in a semicircle; GTO, psychologist and IO watch. Address the group, not the assessors [SC-PPDT], [CAV], [SC-SCR]. |
| Group discussion | 10–20 min. **Disputed:** 10 [PPDT-DECK], 15–20 [CAV], [DR-PPDT], "about 2 min for a common story" [SC-SCR] | Arrive at one common story, often narrated by one candidate. There is no chairperson [CAV]. |
| Result | Same day, ~14:00 | Day 1 is about 5 h including the briefing [CAV], [JIA-AFSB] |

What assessors reportedly look for [CAV], [DR-PPDT], [SC-PPDT], [SC-TOP10]:
- **Accurate perception.** No objects that are not in the picture.
- **A hero who acts**, with a constructive and realistic outcome.
- **Clear, audible narration** within time.
- **In the GD:** initiative (speak within the first 3–4), reasoning, building on others' ideas, cooperation, influence without dominating, and composure.
- About 4–6 quality contributions in the GD [DR-PPDT]. Coaching opinion only.

---

## 4. Stage 2 timings

| Test | Detail | Sources / conflicts |
|---|---|---|
| TAT | 12 pictures (11 plus 1 blank), each shown 30 s, then 4 min to write | [SC-PSY], [WIKI]. CAV5 gives 4 min writing and leaves out the view time. |
| WAT | 60 words, 15 s each, back to back | [SC-PSY], [DR-SSB], [WIKI] |
| SRT | 60 situations in 30 min (booklet) | [SC-PSY], [DR-SSB], [WIKI]. CAV5's "30 situations" is an outlier. |
| SDT | 15 min. Opinions of parents, teachers or employer, friends or colleagues, and self; many boards add a 5th: qualities you want to develop or future goals | 4 parts [SC-PSY]; 5 [WIKI], [CAV5] |
| Order of psychology tests | TAT, WAT, SRT, SDT on Day 2 | [SC-PSY]. Some boards start the IO interviews from Day 2 [DR-SSB], [CAV5]. |
| GD | 2 rounds on topics; no conclusion needed | [SCE-GTO], [CAV5]. Duration not confirmed (commonly ~15–20 min each). |
| GPE | Model explained, story read; 5 min to study, 10 min written individual plan, 20 min group discussion, then one candidate presents | [SC-GPE]. Some sources say 10 min reading and 15 min discussion. |
| PGT | Whole group, 4 obstacles typical, using a plank, balli (wooden log) and rope; obstacles get harder | [SCE-GTO]. Duration not confirmed (~40–50 min commonly cited). |
| GOR / snake race | 6 obstacles, up to 4 groups racing, carrying the "snake" | [SCE-GTO] |
| HGT | Half the group, 1 obstacle, ~15 min | [SCE-GTO], defenceguru via search |
| Lecturette | Card with 4 topics; pick 1; ~3 min to prepare (some say 1–2), 3 min to speak, bell at 2:30, double bell at 3:00 | [LECT] |
| IO | 10 obstacles in 3 min, each worth 1–10 marks; repeat if time remains | [SCE-GTO] |
| Command task | Candidate leads, picks 2–3 helpers, 1 obstacle; held before FGT | [SCE-GTO]. Time not confirmed (~10–15 min). |
| FGT | Last task, whole group, PGT rules, longer | [SCE-GTO] |
| Order of GTO tasks | Varies by board. Common order: Day 3 GD, GPE, PGT, HGT/GOR, lecturette; Day 4 IO, command task, FGT | [DR-SSB], defenceguru and ssbcrackexams via search |
| Interview | One-on-one with the IO, based on the PIQ (the personal information questionnaire); 30–60 min typical, 40–90 min per DR-SSB. Rapid fire / comprehensive questions: a chain of 6–15 questions to be answered in the same order (city, family, relations, education, teachers, friends, marks trend, sports, activities, experiences) | [SC-RF], [RF2], [DR-SSB] |
| Conference | Day 5; 3–10 min per candidate before the full board; result the same afternoon. All assessors (IO, GTO, psychologist) carry equal weight, with no separate weight per test. | [DR-SSB], [UPSC27] |
| 2024–26 changes to Stage 2 | **None found** in official or coaching sources. The CSSS plan says Days 2–5 are unchanged. | [DR-CB], [SCE-CSSS], [CAV5] |

---

## 5. Common screening mistakes

OIR:
- **Time:** spending too long on one item, which leaves later ones blank [CAV], [SC15], [SCE-OIR]. With no negative marking, leave nothing blank.
- **Instructions:** misreading them. Examples are "the SECOND letter", "the LAST letter", "write two numbers", Yes/No, "the smallest", and numbers with different digit counts [SC-BOOK], [YT34].
- **Preparation:** neglecting non-verbal practice, especially cubes [SCE-OIR], [SC-TRICK], and leaving prep to the last minute [SCE-OIR].
- **Practice set:** treating the practice set casually [SC15].
- **Conduct:** talking or copying in the hall [SC-TOP10]; not following the briefing [SC-TOP10].
- **Speed:** relying on a watch, which is not allowed, so you need an internal sense of pace [SC-BOOK].

PP&DT:
- **Perception:** misreading the picture or inventing elements; hedging in the box [SC-TOP10], [DR-PPDT].
- **Story:** a negative or violent story, or a passive hero; several heroes or subplots; switching tense; a story far over or under length [CAV], [DR-PPDT].
- **Narration:** nervous or mumbled delivery, going over 1 min, looking at the assessors [SC-TOP10], [CAV], [SC-PPDT].
- **Group discussion:** silence, or dominating and talking over others; rigidity; repeating your own story; not listening [SC-TOP10], [SC-SCR], [CAV].

---

## 6. What this means for the app (short)
1. **Add a "DIPR booklet" mode.**
   - About 50 mixed items in about 17–20 min, around 18–20 s per item, with a hidden clock option because no watch is allowed.
   - Use the item mix in section 2.1, including multi-answer, Yes/No, write-a-letter and 5-option items.
   - Run 2 booklets back to back.
2. **Raise difficulty through speed and new rules**, not obscure maths:
   - Group A/B rule discovery.
   - Two-rule and interleaved series.
   - Cube "alike" items.
   - Instruction traps.
   - False vs Absurd statements.
3. **Keep bank-style types** (coding, blood relations, directions, seating, syllogism) at a low share, since the evidence says they are uncommon at SSB. They still help for CDS and AFCAT written-exam practice.
4. **Optional CSSS-style drills**, as the format may change: memory, attention, perceptual speed and spatial items, each timed per item with no going back. Label them as unconfirmed.

## 7. Could not confirm
- **The exact OIR item count and time per booklet** for 2024–26, and whether booklets are split verbal/non-verbal or mixed. Both kinds are reported.
- **Any 2024–26 differences between Army SSBs, NSBs and AFSBs** in screening, including whether any board uses a computer for OIR.
- **Whether CSSS/OPAM is live anywhere.** The trial claims are unverified, and no official notification was found up to 22 Dec 2026.
- **The official OIR to PP&DT combination rule.** The Y/D/N matrix is a coaching claim.
- **PP&DT story time** (3 vs 4 min after the box) and **GD length.**
- **Duration of GD, PGT and command task;** the SD part count (4 vs 5).
- **Candidate first-hand reports from Reddit/Quora**, which these tools could not reach.
- **Joinindianarmy.nic.in PDFs**, which returned 503. The web-search quota was used up before an extra check of PP&DT and OIR timing videos.
