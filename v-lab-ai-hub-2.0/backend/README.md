# Backend API

## Local setup
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Health endpoint: `GET http://localhost:8000/api/health`

Do not put Gemini or other provider API keys in frontend environment variables. Add AI provider credentials to backend environment configuration when the AI integration phase begins.
