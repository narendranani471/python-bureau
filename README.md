# Python Bureau

A responsive, detective-themed practice website with 900 runnable case files:

- Python Academy: 300 cases, 100 at each difficulty.
- Data Analysis Lab: 300 SQL, pandas, NumPy, Matplotlib, and Seaborn cases, 100 at each difficulty.
- Data Science & ML: 300 statistics, preprocessing, modeling, and evaluation cases, 100 at each difficulty.

## Animated learning studio

The site includes 119 guided lessons: 49 Python, 30 data analysis, and 40 data science / machine learning lessons. All 900 practice cases are linked to a relevant lesson. Lessons are organized into beginner, intermediate, and advanced levels and can be searched by topic.

The learning studio opens at Beginner and shows three explicit stages: 36 beginner, 39 intermediate, and 44 advanced lessons across the divisions. Stage cards show completion counts, and the suggested next lesson uses saved progress. Each division follows Beginner → Intermediate → Advanced; lesson pages link back to their level and name the next level when the current stage ends. All levels remain available for review or direct access.

Every lesson opens in **Simple story** mode: familiar objects, short captions, one small action at a time, a plain-language glossary, and an easy question. All 119 stories have four scenes; the longest caption is 22 words. Stable object identities let toys, apples, cards, and other familiar objects move between groups. The first scene stays still until the learner acts. Playback is gentle by default, with pause, back, next, replay, a slider, extra-slow speed, and reduced-motion support.

The story’s main idea is summarized in a few sentences. An optional explanation connects the analogy to the real concept and its limits. **Code walkthrough** keeps the original technical explanations, code examples, and quizzes available. Story quiz answers have separate storage, while completing either explanation contributes to the same lesson progress. Both are included in progress backups.

Each lesson includes concepts, learning objectives, a code example, four narrated visual steps, a multiple-choice check, and related practice cases. The player supports play/pause, replay, individual steps, a seek slider, and speed selection. Tables, values, bar charts, scatter plots, and flows illustrate the examples; highlighted code lines connect each step to its implementation. Negative bar values use a zero baseline. Reduced-motion preferences are respected, and playback stops when navigating away or hiding the page.

These are guided teaching animations, not execution traces of arbitrary user code. The linked practice workspace runs real Python. Lesson completion is saved locally, separately from case progress, and included in the existing progress export/import. Existing case IDs, drafts, and solved records are preserved.

## Run locally

Install Node.js, then run `node serve.cjs` from this folder. Open http://127.0.0.1:4173.

The site is buildless. Production files are in `dist/`; `.openai/hosting.json` declares the Sites deployment.

## Learning features

Each case includes a brief, starter code, a worked solution, a hint, embedded datasets, and executable assertions. Real Python runs inside a Web Worker through Pyodide 0.27.7. Scientific packages load on demand; Seaborn 0.13.2 installs through micropip. Charts appear in the result console. A submission timeout terminates long-running workers without blocking navigation.

Progress, drafts, and earned XP are stored locally in the browser. Export/import from My progress backs up this data. There is no account system or cross-device synchronization. An internet connection is needed to load the runtime, packages, and fonts on first use.

## Validation

Run `node verify-curriculum.cjs` to verify all 900 records, unique IDs and titles, required content, and exact per-division and per-level totals. Reference solutions and starter rejection are checked separately through the production browser worker before release.

Run `node verify-lessons.cjs` to check lesson schema, all 476 frames, code-line references, quiz structure, and exact coverage of the 900 problems. All 119 lesson code examples executed successfully using Pyodide 0.27.7 and the production execution harness, including 12 rendered plots. DOM interaction checks cover all 119 routes, 476 frames, quizzes, filters, pagination, playback controls, completion, backup restoration, and preservation of existing drafts. The lesson release has not yet had a live visual browser review.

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
