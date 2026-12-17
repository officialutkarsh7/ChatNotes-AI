# ChatNotesAI

**Knowledge, distilled.** — Learn deeper. Remember longer.

An AI-powered study workspace that transforms YouTube captions and manual transcripts into structured notes, interactive quizzes, FAQs and flashcards.

## Features

- English and Hindi YouTube captions, with manual transcript fallback.
- Long lecture support up to 500,000 characters using chunked summarization.
- Interactive MCQs with instant feedback, progress, scoring and reset.
- Expandable FAQs and active-recall flashcards.
- Full Markdown guide and download.
- Original Obsidian Dark and Paper & Ink Light themes, persistent appearance and responsive layout.

## Screenshots

### Obsidian Dark
![Dark homepage](docs/screenshots/homepage-dark.webp)

### Paper & Ink Light
![Light homepage](docs/screenshots/homepage-light.webp)

### Learning workspace

| Study notes | Interactive quiz |
| --- | --- |
| ![Notes](docs/screenshots/study-notes.webp) | ![Quiz](docs/screenshots/mcq-quiz.webp) |
| **FAQs** | **Flashcards** |
| ![FAQs](docs/screenshots/faqs.webp) | ![Flashcards](docs/screenshots/flashcards.webp) |

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS, Lucide |
| Backend | Python, Flask REST API |
| AI | Google Gemini API |
| Transcript extraction | youtube-transcript-api |
| Testing | pytest, ESLint, TypeScript |

## Architecture

```mermaid
flowchart TD
    A[Next.js study workspace] --> B[Next.js API route]
    B --> C[Flask REST API]
    C --> D[Extract and validate transcript]
    D --> E{Long transcript?}
    E -->|Yes| F[Summarize chunks]
    F --> G[Gemini study guide generation]
    E -->|No| G
    G --> C
    C --> B
    B --> A
```

The Gemini key stays on the Python backend. Transcripts over 80,000 characters are split near word boundaries and summarized before final generation.

## Getting started

Requires Python 3.11 and a compatible Node.js version (20.9+; use a supported LTS release).

```powershell
git clone https://github.com/officialutkarsh7/ChatNotes-AI.git
cd ChatNotes-AI
py -3.11 -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Configure GEMINI_API_KEY and an available GEMINI_MODEL in .env. Obtain a key from [Google AI Studio](https://aistudio.google.com/apikey). Never commit credentials.

Start Flask with `python app.py`. In a second terminal from the repository root:

```powershell
cd frontend
npm ci
npm run dev
```

Open http://localhost:3000. See [RUN_GUIDE.md](RUN_GUIDE.md) for production mode and troubleshooting.

## API

- Flask GET /health — health check.
- Flask POST /generate — JSON with url and transcript strings; manual transcript takes precedence.
- Next.js POST /api/generate — server-side proxy to Flask.
- Success returns material (Markdown); failures return error.

## Quality checks

```powershell
python -m pytest -q
cd frontend
npm run lint
npx tsc --noEmit
npm run build
```

Backend tests mock external AI calls. Real generation requires a valid key and available quota.

## Limitations

YouTube caption availability varies. Long lectures may encounter quota or timeout limits. AI summaries can omit details or contain errors. Interactive modules depend on generated Markdown structure; the original full guide remains available as fallback. Sessions are not stored in a database. The earlier Streamlit dashboard is retained as a legacy interface.

Public deployment is not configured.

**Author:** [Utkarsh Shukla](https://github.com/officialutkarsh7)
