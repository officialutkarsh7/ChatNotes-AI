# Run ChatNotesAI on Windows

From the repository root in PowerShell:

## First setup

```powershell
py -3.11 -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Get a Gemini API key at https://aistudio.google.com/apikey and put it in the local .env file. Never commit the key. Model availability and quota depend on your account; change GEMINI_MODEL if needed.

## Every time you run

Terminal 1 (repository root):

```powershell
.\.venv\Scripts\Activate.ps1
python app.py
```

Terminal 2 (same repository root):

```powershell
.\.venv\Scripts\Activate.ps1
python -m streamlit run dashboard.py
```

Open http://localhost:8501. If activation is blocked, repeat the process-scoped policy command. Stop both servers with Ctrl+C.

## Tests

```powershell
python -m pytest -q
```

These tests mock AI generation; manually verify real generation using a short transcript. If captions are unavailable, use manual transcript mode.
