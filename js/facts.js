// What the official notices and the research of 22-23 Dec 2026 say. When a new notice comes out, change the dates and numbers here.
// Full notes with every source: research/exams.md and research/ssb.md.
const FACTS = {
  checked: '2026-12-23',
  dates: [ // [exam, name, written exam date, note, notice]
    ['afcat', 'AFCAT 01/2027', '2027-01-31', 'Sunday, 10:00 to 12:00, online. Admit card from 27 Jan; answer-key objections 3 to 5 Feb.', 'https://afcat.edcil.co.in/assets/images/news/Notification%20for%20AFCAT%2001%20of%202027%20Final.pdf'],
    ['cds', 'CDS (I) 2027', '2027-04-11', 'Applications close on 24 Dec 2026, 6 PM (extended).', 'https://upsc.gov.in/uploads/2026/09/Notif-CDSE-I-27-Engl-02122027.pdf'],
    ['cds', 'CDS (II) 2027', '2027-09-19', 'Notice expected on 12 May 2027, as reported from the UPSC calendar.', '']
  ],
  plan: [ // how a trainer would use this app, from the research notes
    ['Every day, 2 hours', 'The three parts on Today: screening 30 minutes, after screening 30, written 60. A day moves on only when all three are done, so no topic is quietly dropped.'],
    ['Every day, 10 minutes', 'Current affairs: read the defence and India items on the News page, and turn two of them into questions with Make a question. They then come up in your practice.'],
    ['Once a week', 'One whole past paper in the real time, on a fixed day. Before the next day starts, go through every wrong and left question in the review.'],
    ['When you are stuck', 'Give a question its share of the time (CDS maths: about 70 seconds), mark it for review and move on; the palette shows what is marked. Come back at the end. Afterwards read the solution; past papers have only the answer key, so look the topic up and redo it from the mistake notebook.'],
    ['Guessing', 'CDS takes a third of the marks for a wrong answer, AFCAT one mark of three. A blind guess gains nothing on average, but once you can rule out one option a guess pays. OIR has no negative marking: answer everything.'],
    ['Mistakes', 'Every wrong, left or peeked question goes to the mistake notebook. It comes back the next day, then at longer gaps, until you get it right three times. A question you have met before carries a Revision tag.'],
    ['Last four weeks', 'A full paper every two or three days, the mistake notebook in between. No new topics in the last week: revise formulae and sleep at the hours of the exam.'],
    ['SSB', 'Fill in the PIQ truthfully; the interview is built on it. Write TAT, WAT and SRT every day in the after screening part, and read them back the next day: are they things you would really do?']
  ],
  exams: [
    {
      id: 'cds', name: 'CDS',
      rows: [
        ['Papers', 'English 120 questions, General Knowledge 120, Elementary Mathematics 100. Each 2 hours and 100 marks. OTA candidates write English and GK only.'],
        ['Marking', 'A wrong answer loses one third of that question\'s marks. A blank scores 0. No calculator.'],
        ['To qualify', 'At least 20% in every paper, then the cut-off. SSB marks equal the written maximum: 300 (IMA, INA, AFA) or 200 (OTA).'],
        ['Written cut-offs, IMA', '132 (I 2023), 120 (I 2024), 117 (II 2024), 120 (I 2025), 124 (II 2025), out of 300. AFA runs higher, INA lower.'],
        ['Safe target', '135 of 300 for IMA and AFA, 100 of 200 for OTA, with 20% or more in every paper.'],
        ['2026 trends', 'Maths is the hardest paper; geometry and mensuration rose to 40 questions in CDS II 2026. GK has more statement questions (36 to 39 of 120) and more science. English in 2026 was heavy on vocabulary.']
      ],
      practice: [['exam', { sec: 'eng', n: 30, mark: 'cds' }, 'English, 30'], ['exam', { sec: 'gk', n: 30, mark: 'cds' }, 'GK, 30'], ['exam', { sec: 'math', n: 25, mark: 'cds' }, 'Maths, 25']]
    },
    {
      id: 'afcat', name: 'AFCAT',
      rows: [
        ['Paper', '100 questions, 300 marks, 2 hours, online, in English only.'],
        ['Sections', 'Verbal ability in English 30, General awareness 25, Numerical ability 20, Reasoning and military aptitude 25.'],
        ['Marking', '+3 for a right answer, −1 for a wrong one, 0 for a blank.'],
        ['EKT', 'Not in the 01/2026, 02/2026 or 01/2027 notices. Treat it as dropped.'],
        ['Cut-offs', '135 (2/2026), 110 (1/2026), 140 (2/2025), 121 (1/2025), out of 300. The IAF shows them only on scorecards, so these are as reported.'],
        ['Safe target', '150 of 300: about 55 right with no more than 15 wrong.']
      ],
      practice: [['mock', { n: 50 }, 'Half mock, 50'], ['mock', { n: 100 }, 'Full mock, 100'], ['exam', { sec: 'num', n: 20, mark: 'afcat' }, 'Numerical, 20'], ['exam', { sec: 'rma', n: 30, mark: 'afcat' }, 'Reasoning, 30']]
    }
  ],
  ssb: {
    news: 'Stage 1 is still the OIR tests plus PP&DT (UPSC notice of 2 Dec 2026), and anyone screened out goes home the same day. The Army has announced computer-based screening (CSSS, about 70 thinking-speed items; OPAM, about 120 personality items), but no board is confirmed to use it yet. Days 2 to 5 are unchanged.',
    tests: [ // [test, what happens at the board, practice button]
      ['oir', '2 booklets of about 40 to 55 questions, 15 to 20 minutes each. No negative marking, no watch allowed. Rated 1 (best) to 5.', ['Full 50', { n: 50 }]],
      ['ppdt', 'Picture for 30 s, 1 min for the character box, 3 to 4 min for the story. Then 1 min narration each and a 10 to 20 min group discussion.', ['One picture', {}]],
      ['tat', '12 pictures, the last one blank. 30 s to look, 4 min to write each.', ['Full 12', { n: 12, blank: 1 }]],
      ['wat', '60 words, 15 s each, back to back.', ['Full 60', { n: 60 }]],
      ['srt', '60 situations in 30 minutes.', ['Full 60', { n: 60 }]],
      ['sdt', '15 minutes: what your parents, teachers, friends and you think of you, often plus what you want to improve.', ['15 minutes', {}]],
      ['gd', '2 rounds on topics. No conclusion is needed.', ['One discussion', {}]],
      ['gpe', '5 min to study the model, 10 min to write your plan, 20 min group discussion, then one candidate presents.', ['One plan', {}]],
      ['pgt', 'The whole group, about 4 obstacles, with a plank, a log and a rope.', ['Progressive Group Task', { kind: 'Progressive Group Task' }]],
      ['lect', 'Pick 1 of 4 topics, about 3 min to prepare, 3 min to speak. Bell at 2:30.', ['One topic', {}]],
      ['int', 'One to one with the interviewing officer, 30 to 60 minutes, built on your PIQ form, often with a rapid-fire chain of questions.', ['12 questions', { n: 12 }]],
      ['conf', 'Day 5, 3 to 10 minutes before the whole board.', ['4 questions', { n: 4 }]]
    ],
    mistakes: [
      ['OIR', 'Spending too long on one question. With no negative marking, leave nothing blank.'],
      ['OIR', 'Misreading the instruction: "the second letter", "the last letter", "write two numbers", Yes or No.'],
      ['OIR', 'Skipping figure and cube practice, and treating the practice set casually. There is no watch, so build a sense of pace.'],
      ['PP&DT', 'Seeing things that are not in the picture, or hedging in the character box ("1 or 2").'],
      ['PP&DT', 'A passive hero, several heroes, or a negative story. The story needs a past, a present and an outcome.'],
      ['PP&DT', 'Narrating past 1 minute, or to the assessors instead of the group. In the discussion: staying silent, or talking over others.']
    ]
  },
  notes: [['CDS and AFCAT: pattern, topic weights, question styles', 'research/exams.md'], ['SSB: what the real tests look like', 'research/ssb.md']]
};
