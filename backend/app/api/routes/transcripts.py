from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models.transcript_segment import TranscriptSegment

router = APIRouter()

@router.get("/{meeting_id}")
def get_transcript(meeting_id: str, db: Session = Depends(get_db)):
    return db.query(TranscriptSegment).filter(TranscriptSegment.meeting_id == meeting_id).order_by(TranscriptSegment.start_time).all()
