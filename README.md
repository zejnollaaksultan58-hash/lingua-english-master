# Lingua English Master v5 — expanded learning platform

Автор: Зейнолла Ақсұлтан

## Included in this build
- Responsive installable PWA-style web app.
- Six learning pathways: IELTS Academic, IELTS General, ҰБТ/ЕНТ English, TOEFL, Cambridge, General English, Travel English and Work English.
- 1,000 lesson pathway with 25 generated practice slots per lesson. Question templates now draw on a built-in English–Kazakh vocabulary set and grammar patterns; this is a large generated practice bank, not 25,000 individually authored and professionally reviewed exam questions.
- Progress dashboard, XP, attempts, accuracy, completed lessons and local browser storage.
- Flashcards, vocabulary matching and a quick vocabulary quiz.
- English–Kazakh mini dictionary (120 curated entries), topic filters, search, pronunciation playback and favourites.
- Timed mini practice exams for IELTS-style, ҰБТ-style and general placement practice. These are learning exercises, not official exam papers or official score predictions.
- Video-learning library links to British Council resources. Videos open on their original sites; they are not copied into this project.
- AI Tutor backend endpoint using the OpenAI Responses API. A server-side `AI_API_KEY` is required; the key must never be placed in public frontend code.
- Optional email/password accounts, hashed passwords, JWT and SQLite progress endpoints. Frontend sync is enabled after successful login; persistent hosting storage is required for durable SQLite data.
- Browser speech recognition / speech synthesis where supported by the browser.

## Run locally
Requires Node.js 18+.

1. Extract the ZIP.
2. Run `npm install`.
3. Set environment variables:
   - `JWT_SECRET` — long random secret.
   - `AI_API_KEY` — API key for the AI provider (server only).
   - Optional: `AI_MODEL`, `DB_PATH`.
4. Run `npm start`.
5. Open `http://localhost:3000`.

## Public deployment
Use a Node.js hosting provider that supports persistent storage. Configure `JWT_SECRET` and `AI_API_KEY` in the provider's private environment-variable settings. Add a persistent disk/volume for the SQLite database. Do not publish secrets or commit them to the ZIP/repository.

## What is not yet a finished commercial product
- The 1,000 lesson pathway and generated questions work as a practice structure, but the content still needs expert review, broader CEFR progression and a much larger independently authored question bank before claiming 25,000 unique validated questions.
- IELTS/ҰБТ pages provide mini practice tests, not full official simulations with every section, authentic licensed content or certified scoring. IELTS Writing/Speaking assessment requires additional validated rubrics and human/AI evaluation work.
- Video content is linked from trusted external learning providers; no video files are hosted in this project.
- AI Tutor only responds after the server is deployed and a valid API key is configured. AI usage may incur provider charges.
- Account and progress sync require a correctly configured persistent database and production security review. This starter still needs email verification, password reset, rate limiting, privacy/consent flow, backups, monitoring, accessibility testing and security review before public launch.
- Speech recognition availability depends on the browser/device. This is not full duplex AI voice conversation or certified pronunciation scoring.


## v5 content expansion
- Added a dedicated Grammar Academy with 30 A1–C1 topic cards and practice questions, answer feedback, XP and completion tracking stored in local progress.
- Added separate practice question pools for IELTS, ҰБТ, TOEFL, Cambridge and General English. Each exam draws from its own pathway-specific bank.
- Expanded the English–Kazakh vocabulary bank with additional academic, travel, workplace and environment terms.
- These are original practice exercises, not official IELTS/TOEFL/Cambridge/ҰБТ papers. The course pools are starter banks and should be expanded and reviewed by qualified teachers before high-stakes use.
