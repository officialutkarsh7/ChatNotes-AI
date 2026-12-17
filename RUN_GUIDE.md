# ChatNotesAI — Local run guide

## First setup (Windows PowerShell)

From the repository root:

```powershell
py -3.11 -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
cd frontend
npm ci
cd ..
```

Only copy the environment template if .env does not already exist. Set GEMINI_API_KEY and an available GEMINI_MODEL in .env using Google AI Studio. Keep the key private.

## Everyday startup

Terminal 1 — repository root:

```powershell
.\.venv\Scripts\Activate.ps1
python app.py
```

Terminal 2 — repository root:

```powershell
cd frontend
npm run dev
```

Open http://localhost:3000. Check Flask at http://127.0.0.1:5000/health. Both servers must run for generation. Streamlit is not required.

## Update code

From the root run `git pull origin main`. Run `npm ci` inside frontend if dependencies changed. Restart Flask if Python files changed.

## Production build

Stop the Next.js dev server, then in frontend:

```powershell
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

Keep Flask running. Stop servers with Ctrl+C.

## Backend tests

From the root with the virtual environment active:

```powershell
python -m pytest -q
```

## Troubleshooting

- Activation blocked: repeat the process-scoped RemoteSigned command.
- API connection failure: verify Flask health and port 5000. The optional server-side CHATNOTES_API_URL can be set in frontend/.env.local if the backend address differs.
- Gemini error: verify local credentials, model availability and quota.
- Captions unavailable: paste a manual transcript.
- Long lecture: generation can take several minutes.
- Interactive section missing: use Full guide; AI formatting may vary.
- Port 3000 busy: stop the previous Next.js server.

The earlier Streamlit dashboard is optional legacy code, not needed for the Next.js workspace.
