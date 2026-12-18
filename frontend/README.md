# ChatNotesAI — Frontend

A Next.js and TypeScript workspace for generating study notes, quizzes, FAQs and flashcards through the Flask backend. Includes responsive dark and light themes and Markdown export.

## Local development

Start the Python backend from the repository root using the [local run guide](../RUN_GUIDE.md). Then, in this directory:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The server-side API route forwards generation requests to Flask at `http://127.0.0.1:5000` by default. Set `CHATNOTES_API_URL` in `frontend/.env.local` only if the backend URL differs. Keep Gemini credentials on the Python backend.

## Quality checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

See the [project README](../README.md) for features, screenshots and architecture, and the [local run guide](../RUN_GUIDE.md) for full setup and troubleshooting.
