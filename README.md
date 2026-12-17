# ChatNotesAI

AI-powered study companion that transforms YouTube captions and manually supplied transcripts into structured learning material.

## Features

- YouTube caption extraction in English and Hindi, with manual transcript fallback.
- Study notes, MCQs with answers, FAQs and flashcards.
- Long transcript support up to 500,000 characters.
- Separate study sections and complete Markdown guide download.
- Dark navy Streamlit dashboard.
- Input validation and API error handling.

## Technology stack

Python · Flask · Streamlit · Gemini API · youtube-transcript-api · pytest

## Architecture

```mermaid
flowchart TD
    A[YouTube URL or manual transcript] --> B[Streamlit dashboard]
    B --> C[Flask REST API]
    C --> D[Extract and validate transcript]
    D --> E{Over 80000 characters?}
    E -->|Yes| F[Split and summarize segments]
    F --> G[Combine summaries with Gemini]
    E -->|No| G
    G --> H[Study guide and Markdown download]
```

Long transcripts are split near word boundaries, summarized individually, then combined into a coherent study guide. No transcript is deliberately truncated.

## Local setup (Windows PowerShell)

```powershell
git clone https://github.com/officialutkarsh7/ChatNotes-AI.git
cd ChatNotes-AI
py -3.11 -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Get an API key from [Google AI Studio](https://aistudio.google.com/apikey). Set GEMINI_API_KEY and an available GEMINI_MODEL in your local .env file. Never commit credentials.

Start the backend with `python app.py`. In a second activated terminal run `python -m streamlit run dashboard.py`. Open http://localhost:8501.

See [RUN_GUIDE.md](RUN_GUIDE.md) for additional instructions.

## API

- GET /health — health check.
- POST /generate — accepts a JSON object containing url or transcript; returns generated material or an error.

## Testing

```powershell
python -m pytest -q
```

Tests cover health, URL validation, manual generation, caption failure, long transcript handling, limits and chunking. External AI calls are mocked in automated tests.

## Limitations

Caption availability depends on YouTube. Long videos require multiple API calls and may encounter quota or timeout limits. Summarization can omit details, and AI-generated content may contain errors. Section tabs use Markdown heading detection; the full guide remains available if detection fails.

This is a local portfolio project; public deployment is not configured.
