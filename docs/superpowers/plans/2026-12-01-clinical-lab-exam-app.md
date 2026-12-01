# Clinical Lab Technologist Exam Practice App — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a static React web app that lets a user practice original 임상병리사 국가고시 (Korean Clinical Laboratory Technologist National Exam) multiple-choice questions, with a large, author-written question bank, subject filtering, random quiz generation, scoring, and per-question explanations.

**Architecture:** Vite + React + TypeScript single-page app. The question bank is authored data (TypeScript modules, one file per subject) bundled at build time — no runtime API or backend. Quiz selection/scoring logic lives in small pure functions with unit tests (Vitest). UI is built per the `frontend-design` skill's guidance for a distinctive visual identity (custom CSS, no generic UI-kit defaults). Deployed via GitHub Actions to GitHub Pages on every push to `main`.

**Tech Stack:** Vite, React 18, TypeScript, Vitest, plain CSS (custom properties, no Tailwind/UI kit), GitHub Actions (`actions/deploy-pages`).

**Spec:** This plan's spec is the approved chat design (no separate doc): author ~200+ original questions across 7 subjects (임상화학, 임상혈액학/수혈의학, 임상미생물학, 조직·세포병리학, 임상생리학, 공중보건학, 의료관계법규), each with 4 choices, one correct answer, and an explanation; subject filter; random quiz of 10/20/50/all questions; scoring with reviewable wrong answers; deployed to GitHub Pages as a new public repo `korea-exam-clinical-lab`.

## Global Constraints

- No runtime external API calls or secrets — all content ships in the build.
- Questions are original compositions (not reproductions of real exam items), written by Claude acting as item author.
- Each question: exactly 4 choices, exactly one correct index, non-empty explanation, assigned to one of the 7 subjects.
- Deploy target: GitHub Pages via GitHub Actions, repo `korea-exam-clinical-lab` under the authenticated `gh` account.
- Site must work as a GitHub Pages *project* site (correct Vite `base` path).

## Review Focus

- Empty question pool after filtering (user picks a subject/count combo with fewer available questions than requested) — must not crash; should cap to available count.
- Duplicate questions appearing in the same quiz run — random selection must sample without replacement.
- Quiz with 0 answered questions submitted early — scoring must handle partial completion without dividing by zero.
- Malformed question data (missing explanation, wrong choice count, correct index out of range) — a validation step must catch this at build/test time, not at runtime.
- Narrow/mobile viewport during a long quiz — layout must stay usable per `frontend-design` responsive guidance, checked manually in the browser.

---

## Task 1: Project Scaffold, Repo, and Initial Push

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts`, `.gitignore`
- Create: `README.md`

**Interfaces:**
- Produces: a running Vite+React+TS app shell (`App.tsx` renders a placeholder) that `npm run dev` and `npm run build` both succeed on.

- [ ] **Step 1:** Scaffold with `npm create vite@latest . -- --template react-ts` (non-interactive flags), confirm `package.json`/`tsconfig.json`/`vite.config.ts` exist.
- [ ] **Step 2:** Install deps: `npm install` then `npm install -D vitest`.
- [ ] **Step 3:** Set `vite.config.ts` `base: '/korea-exam-clinical-lab/'` for GitHub Pages project-site routing.
- [ ] **Step 4:** Run `npm run build` — Expected: build succeeds, `dist/` produced.
- [ ] **Step 5:** `git init`, add a short `README.md` describing the app, commit everything as `feat: scaffold vite react ts app`.
- [ ] **Step 6:** Create the GitHub repo with `gh repo create korea-exam-clinical-lab --public --source=. --remote=origin` and push `main`.

## Task 2: Question Data Model + Validation

**Files:**
- Create: `src/types.ts`
- Create: `src/data/subjects.ts`
- Create: `src/data/validateBank.ts`
- Test: `src/data/validateBank.test.ts`

**Interfaces:**
- Produces: `type Question = { id: string; subjectId: string; stem: string; choices: [string,string,string,string]; correctIndex: 0|1|2|3; explanation: string }`, `type Subject = { id: string; name: string }`, `SUBJECTS: Subject[]`, `validateBank(bank: Question[]): string[]` (returns list of validation error strings, empty = valid).
- Consumes: nothing (foundational).

- [ ] **Step 1:** Write failing test in `validateBank.test.ts` asserting: a well-formed 2-question fixture bank returns `[]`; a bank with a duplicate `id` returns an error mentioning the id; a bank with `correctIndex` out of range returns an error; a bank with an unknown `subjectId` returns an error.
- [ ] **Step 2:** Run `npx vitest run src/data/validateBank.test.ts` — Expected: FAIL (module not found).
- [ ] **Step 3:** Implement `types.ts`, `subjects.ts` (the 7 subjects: `chemistry`, `hematology`, `microbiology`, `histology`, `physiology`, `publichealth`, `law` with Korean display names), and `validateBank.ts`.
- [ ] **Step 4:** Run tests again — Expected: PASS.
- [ ] **Step 5:** Commit: `feat: add question data model and bank validator`.

## Task 3: Author the Question Bank (7 subject files, ~230 questions)

**Files:**
- Create: `src/data/questions/chemistry.ts`
- Create: `src/data/questions/hematology.ts`
- Create: `src/data/questions/microbiology.ts`
- Create: `src/data/questions/histology.ts`
- Create: `src/data/questions/physiology.ts`
- Create: `src/data/questions/publichealth.ts`
- Create: `src/data/questions/law.ts`
- Create: `src/data/questions/index.ts`
- Test: `src/data/bank.test.ts`

**Interfaces:**
- Consumes: `Question` type and `validateBank` from Task 2.
- Produces: `ALL_QUESTIONS: Question[]` exported from `src/data/questions/index.ts`, aggregating all 7 subject arrays.

- [ ] **Step 1:** Write failing test `bank.test.ts`: `validateBank(ALL_QUESTIONS)` is `[]`, `ALL_QUESTIONS.length >= 200`, and every subject id in `SUBJECTS` has at least 20 questions.
- [ ] **Step 2:** Run test — Expected: FAIL (no data yet).
- [ ] **Step 3:** Author each subject file as `Question[]` (~30–35 original items per subject, each with plausible-but-wrong distractors and a 1–3 sentence Korean explanation), then re-export via `index.ts`.
- [ ] **Step 4:** Run `npx vitest run src/data/bank.test.ts` — Expected: PASS. Fix any validation failures the test reports.
- [ ] **Step 5:** Commit: `feat: author clinical lab exam question bank` (can be split into one commit per subject file if convenient, ending with the aggregator).

## Task 4: Quiz Engine Utilities

**Files:**
- Create: `src/quiz/engine.ts`
- Test: `src/quiz/engine.test.ts`

**Interfaces:**
- Consumes: `Question` type (Task 2).
- Produces: `pickQuiz(bank: Question[], opts: { subjectIds: string[] | 'all'; count: number }): Question[]` (sampling without replacement, capped to available count), `scoreQuiz(questions: Question[], answers: (number|null)[]): { correct: number; total: number; results: {question: Question; given: number|null; correct: boolean}[] }`.

- [ ] **Step 1:** Write failing tests: `pickQuiz` never returns duplicate ids; `pickQuiz` returns `min(count, available)` items when the filtered pool is smaller than requested; `scoreQuiz` with all-null answers returns `correct: 0` and no divide-by-zero; `scoreQuiz` counts only exact `correctIndex` matches as correct.
- [ ] **Step 2:** Run `npx vitest run src/quiz/engine.test.ts` — Expected: FAIL.
- [ ] **Step 3:** Implement `engine.ts`.
- [ ] **Step 4:** Run tests — Expected: PASS.
- [ ] **Step 5:** Commit: `feat: add quiz selection and scoring engine`.

## Task 5: UI — Setup, Quiz, and Result Screens (frontend-design pass)

**Files:**
- Create: `src/App.tsx` (replace placeholder), `src/components/SetupScreen.tsx`, `src/components/QuizScreen.tsx`, `src/components/ResultScreen.tsx`, `src/styles/theme.css`, `src/styles/app.css`

**Interfaces:**
- Consumes: `SUBJECTS` (Task 2), `ALL_QUESTIONS`, `pickQuiz`, `scoreQuiz` (Tasks 3–4).
- Produces: three-screen flow driven by `App.tsx` state: `setup -> quiz -> result -> (restart to setup)`.

- [ ] **Step 1:** Load the `frontend-design` skill and pick a concrete visual direction (typography, color system, layout rhythm) for a Korean study-app audience; note the decision in a one-line comment at the top of `theme.css`.
- [ ] **Step 2:** Build `SetupScreen`: subject multi-select (default all), question-count choice (10/20/50/전체), start button.
- [ ] **Step 3:** Build `QuizScreen`: one question at a time, 4 choices, immediate right/wrong feedback + explanation on answer, next button, progress indicator; must not crash when the picked pool is smaller than the requested count (Review Focus item).
- [ ] **Step 4:** Build `ResultScreen`: score summary, list of missed questions with explanations, "다시 풀기" button back to setup.
- [ ] **Step 5:** Wire it all in `App.tsx`; run `npm run dev`, open the app in the browser tool, click through: pick a subject, run a quiz, confirm scoring and explanations render, resize to a mobile width and confirm layout holds up (Review Focus item).
- [ ] **Step 6:** Run `npm run build` to confirm the production build still succeeds.
- [ ] **Step 7:** Commit: `feat: build quiz UI with subject filter, scoring, and explanations`.

## Task 6: GitHub Pages Deployment

**Files:**
- Create: `.github/workflows/deploy.yml`

**Interfaces:**
- Consumes: the Vite build output (`dist/`) from Tasks 1–5.
- Produces: a live GitHub Pages site at the repo's Pages URL, auto-deployed on push to `main`.

- [ ] **Step 1:** Write `deploy.yml` using `actions/checkout`, `actions/setup-node`, `npm ci`, `npm run build`, `actions/upload-pages-artifact`, `actions/deploy-pages`, triggered on push to `main`.
- [ ] **Step 2:** Commit and push: `ci: add GitHub Pages deploy workflow`.
- [ ] **Step 3:** Enable Pages on the repo to build via GitHub Actions: `gh api repos/{owner}/korea-exam-clinical-lab/pages -X POST -f build_type=workflow` (or via `gh` equivalent if that endpoint needs a different call).
- [ ] **Step 4:** Watch the workflow run with `gh run watch` — Expected: workflow succeeds.
- [ ] **Step 5:** Fetch the Pages URL (`gh api repos/{owner}/korea-exam-clinical-lab/pages --jq .html_url`) and open it in the browser tool to confirm the deployed site loads and a quiz can be completed end to end.
