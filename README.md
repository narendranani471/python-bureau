# Python Bureau

A responsive, detective-themed practice website with 900 runnable case files:

- Python Academy: 300 cases, 100 at each difficulty.
- Data Analysis Lab: 300 SQL, pandas, NumPy, Matplotlib, and Seaborn cases, 100 at each difficulty.
- Data Science & ML: 300 statistics, preprocessing, modeling, and evaluation cases, 100 at each difficulty.

## Lesson library

[Open the lesson library](https://python-bureau-nanda.frillyflare8.chatgpt.site/#lessons). New learners can start with one of three track introductions, covering a first Python program, reading a dataset, or checking a prediction.

The library opens on 900 individually titled topic lessons, one for each practice problem. There are 100 beginner, 100 intermediate, and 100 advanced topics in each track. Search by technique, library, or case name, or filter by track and difficulty. Each topic has a shareable address such as `#topic/py-002`.

A topic explains the method, traces a worked example, asks a prediction question, and gives the reasoning behind the answer. Students can read the code, open the matching practice workspace, and mark the topic as studied. Selected introductory lessons include experiments with packing, SQL ordering, and sampling variability. Short vocabulary definitions are available where relevant.

The 119 animated chapters group related topics. They include 49 Python chapters, 30 data analysis chapters, and 40 data science and machine learning chapters. Students can step through a chapter's example on a topic page or open the full chapter for its code, quiz, and practice links. Chapter links open the technical walkthrough. Earlier picture stories remain available as an optional explanation.

Topic study records, chapter completions, and problem progress are stored in the browser and included in progress exports. Run `node verify-classroom.cjs` to check that every case has a heading, explanation, worked example, prediction question, and answer.

## Run locally

Install Node.js, then run `node serve.cjs` from this folder. Open http://127.0.0.1:4173.

The site is buildless. Production files are in `dist/`; `.openai/hosting.json` declares the Sites deployment.

## Learning features

Each case includes a brief, starter code, a worked solution, a hint, embedded datasets, and executable assertions. Real Python runs inside a Web Worker through Pyodide 0.27.7. Scientific packages load on demand; Seaborn 0.13.2 installs through micropip. Charts appear in the result console. A submission timeout terminates long-running workers without blocking navigation.

Progress, drafts, and earned XP are stored locally in the browser. Export/import from My progress backs up this data. There is no account system or cross-device synchronization. An internet connection is needed to load the runtime, packages, and fonts on first use.

## Validation

Run `node verify-curriculum.cjs` to verify all 900 records, unique IDs and titles, required content, and exact per-division and per-level totals. Reference solutions and starter rejection are checked separately through the production browser worker before release.

Run `node verify-lessons.cjs` to check lesson schema, all 476 frames, code-line references, quiz structure, and exact coverage of the 900 problems. All 119 lesson code examples executed successfully using Pyodide 0.27.7 and the production execution harness, including 12 rendered plots. DOM interaction checks cover all 119 routes, 476 frames, quizzes, filters, pagination, playback controls, completion, backup restoration, and preservation of existing drafts.

Run `node verify-stories.cjs` for complete story coverage, caption lengths, scene shapes, unique object identities, and quiz structure. Separate DOM checks cover the 119 simple stories, all 476 scenes, both explanation modes, object motion, playback, reduced motion, and backup restoration.

The 900-problem release passed all 1,800 browser execution checks: all 900 reference solutions passed, and all 900 unfinished starter submissions were rejected. Analysis validation produced 121 chart images. Page navigation, division/topic filters, searches, mobile layout, and access to the final case were checked with the full library.

Cases are ordered by difficulty, with 12 problems per page and a page selector. Division pages support topic search; the complete case library also filters by division. Original case IDs and stored learner progress are preserved.

## Source files

- `dist/app.js`: navigation, cards, editor, and progress management.
- `dist/styles.css`: responsive styling.
- `dist/python-cases.js`: Python curriculum.
- `dist/data-cases.js`: analysis and machine learning curriculum.
- `dist/python-extra.js`, `dist/analysis-extra.js`, `dist/ml-extra.js`: expanded problem catalogs.
- `dist/runtime-worker.js`: Python execution and plot capture.
- `dist/python-lessons.js`, `dist/analysis-lessons.js`, `dist/ml-lessons.js`: lesson curriculum and animation states.
- `dist/lessons.js`, `dist/lessons.css`: learning studio, player, quizzes, and lesson progress.
- `dist/python-stories.js`, `dist/analysis-stories.js`, `dist/ml-stories.js`: simple stories, scene objects, easy definitions, and quizzes.
- `dist/simple-learning.js`, `dist/simple-learning.css`: default story player and the switch to the code walkthrough.

Original branding and exercises inspired by the learn-by-investigating format of SQL Police Department.
