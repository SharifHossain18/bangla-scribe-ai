from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.sql import func
from sqlalchemy.dialects.postgresql import UUID, JSON
from app.core.db import Base

class Summary(Base):
    __tablename__ = "summaries"
    id = Column(Integer, primary_key=True)
    meeting_id = Column(UUID(as_uuid=True), ForeignKey("meetings.id"), nullable=False)
    key_points = Column(JSON, nullable=True)
    action_items = Column(JSON, nullable=True)
    ai_title = Column(String, nullable=True)
    tags = Column(JSON, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
