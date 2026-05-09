from sqlalchemy import Column, Integer, String, Text, ForeignKey, Float, DateTime
from database import Base
from datetime import datetime, timezone

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class Resume(Base):
    __tablename__ = "resumes"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    filename = Column(String)
    extracted_text = Column(Text)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class JobRole(Base):
    __tablename__ = "job_roles"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, unique=True, index=True)
    required_skills = Column(Text) # Comma-separated skills

class AnalysisResult(Base):
    __tablename__ = "analysis_results"
    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"))
    job_role_id = Column(Integer, ForeignKey("job_roles.id"))
    similarity_score = Column(Float)
    extracted_skills = Column(Text) # Comma-separated
    missing_skills = Column(Text) # Comma-separated
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
