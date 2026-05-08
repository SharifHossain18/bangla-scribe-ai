from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models.transcript_segment import TranscriptSegment
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from docx import Document
import io

router = APIRouter()

@router.get("/pdf/{meeting_id}")
def export_pdf(meeting_id: str, db: Session = Depends(get_db)):
    segments = db.query(TranscriptSegment).filter(TranscriptSegment.meeting_id == meeting_id).all()
    buffer = io.BytesIO()
    p = canvas.Canvas(buffer, pagesize=letter)
    y = 750
    for seg in segments:
        p.drawString(100, y, f"{seg.speaker_label}: {seg.text}")
        y -= 20
        if y < 50:
            p.showPage()
            y = 750
    p.save()
    buffer.seek(0)
    return {"pdf": buffer.read()}

@router.get("/docx/{meeting_id}")
def export_docx(meeting_id: str, db: Session = Depends(get_db)):
    segments = db.query(TranscriptSegment).filter(TranscriptSegment.meeting_id == meeting_id).all()
    doc = Document()
    for seg in segments:
        doc.add_paragraph(f"{seg.speaker_label}: {seg.text}")
    buffer = io.BytesIO()
    doc.save(buffer)
    buffer.seek(0)
    return {"docx": buffer.read()}
