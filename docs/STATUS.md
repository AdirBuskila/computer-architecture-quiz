# STATUS - computer-architecture

Resume here: live since 2026-12-23 at https://adirbuskila.github.io/computer-architecture-quiz/
Engine: open. Exams 2015-2026, 180 minutes. The app has its own link and is not on the link-tree deck.

- 25 sittings: 18 finals and 7 midterm / sample sets. 252 questions, 1 on hold (`docs/ASK_ADIR.md`).
- Every sitting was solved by an author and re-solved by an independent checker (`tools/raw/_verify_*.json`,
  `tools/verify/<CODE>/check.py` and `refute.py`).
- 5 guided courses, 40 levels, 219 questions; blind re-solve agreed on all 194 course-own answers.
- 15 topic summaries and a cheat sheet, each fact-checked by a second reader (`docs/coverage_*.md`).
- 3 simulators (`sim.js`), tested against the reference model `tools/verify/archlib.py`.

## Rebuild
1. `PYTHONUTF8=1 py tools/gen/gen_<CODE>.py` after editing a generator (never edit `questions.js` by hand)
2. `PYTHONUTF8=1 py tools/build_questions.py`, then `build_learn.py`, then `build_courses.py`
3. `PYTHONUTF8=1 py tools/validate.py`, `node tools/verify_dom.js`, `node tools/verify_learn.js`,
   `node tools/course_lint.js --strict`, `node tools/verify/sim_parity.js`

## Conventions worth knowing
- LRU 0 = most recently used. Pipeline has no forwarding unless the question says so.
- USB: `docs/errors/_usb_convention.md`. Corrections to source solutions: `docs/errors/<CODE>.md`.
