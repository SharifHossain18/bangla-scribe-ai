# Deployment Guide - Bangla STT SaaS

## Local Development (Windows PowerShell)

### Prerequisites
- Python 3.11+
- Node.js 20+
- PostgreSQL 16+
- FFmpeg (for audio processing)

### Backend Setup
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your values
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup
```powershell
cd frontend
npm install
npm install -D tailwindcss-animate
npm run dev
```

### Docker Setup
```powershell
docker-compose up --build
```

## Access
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/docs
- WebSocket: ws://localhost:8000/ws/stt/{meeting_id}
