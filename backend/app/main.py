from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import auth, meetings, transcripts, summaries, export
from app.api.websockets import stt_stream
from app.core.db import engine, Base
from app.models.user import User
from app.models.meeting import Meeting
from app.models.transcript_segment import TranscriptSegment
from app.models.summary import Summary
from app.models.folder import Folder

@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield

app = FastAPI(
    title="Bangla STT SaaS API",
    description="AI-powered Bangla Speech-to-Text platform",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(meetings.router, prefix="/api/meetings", tags=["Meetings"])
app.include_router(transcripts.router, prefix="/api/transcripts", tags=["Transcripts"])
app.include_router(summaries.router, prefix="/api/summaries", tags=["Summaries"])
app.include_router(export.router, prefix="/api/export", tags=["Export"])
app.include_router(stt_stream.router, tags=["WebSocket"])

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "bangla-stt-saas"}
