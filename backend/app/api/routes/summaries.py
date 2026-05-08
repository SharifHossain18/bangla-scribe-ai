from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models.summary import Summary
from app.models.transcript_segment import TranscriptSegment
from app.services.gemini_service import gemini_service

router = APIRouter()

@router.post("/generate/{meeting_id}")
def generate_summary(meeting_id: str, db: Session = Depends(get_db)):
    # 1. Fetch all transcript segments for this meeting
    segments = db.query(TranscriptSegment).filter(TranscriptSegment.meeting_id == meeting_id).order_by(TranscriptSegment.start).all()
    
    if not segments:
        raise HTTPException(status_code=404, detail="No transcript found for this meeting.")

    # 2. Combine text
    full_transcript = "\n".join([f"{s.speaker}: {s.text}" for s in segments])

    # 3. Generate Intelligence via Gemini
    intel = gemini_service.generate_meeting_intelligence(full_transcript)

    # 4. Save to DB
    # Check if summary already exists
    existing = db.query(Summary).filter(Summary.meeting_id == meeting_id).first()
    if existing:
        existing.ai_title = intel["ai_title"]
        existing.key_points = intel["key_points"]
        existing.action_items = intel["action_items"]
        existing.tags = intel["tags"]
        summary = existing
    else:
        summary = Summary(
            meeting_id=meeting_id,
            ai_title=intel["ai_title"],
            key_points=intel["key_points"],
            action_items=intel["action_items"],
            tags=intel["tags"]
        )
        db.add(summary)
    
    db.commit()
    db.refresh(summary)
    return summary

@router.get("/{meeting_id}")
def get_summary(meeting_id: str, db: Session = Depends(get_db)):
    return db.query(Summary).filter(Summary.meeting_id == meeting_id).first()
