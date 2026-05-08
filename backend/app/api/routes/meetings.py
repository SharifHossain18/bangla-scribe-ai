from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models.meeting import Meeting
from app.models.user import User
import uuid

router = APIRouter()

@router.get("/")
def get_meetings(user_id: int, db: Session = Depends(get_db)):
    return db.query(Meeting).filter(Meeting.user_id == user_id).order_by(Meeting.created_at.desc()).all()

@router.post("/")
def create_meeting(user_id: int, title: str = None, db: Session = Depends(get_db)):
    meeting = Meeting(id=uuid.uuid4(), user_id=user_id, title=title)
    db.add(meeting)
    db.commit()
    return {"id": str(meeting.id), "title": meeting.title}

@router.get("/{meeting_id}")
def get_meeting(meeting_id: str, db: Session = Depends(get_db)):
    meeting = db.query(Meeting).filter(Meeting.id == meeting_id).first()
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    return meeting
