from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import JobRole, Resume, AnalysisResult
from nlp_engine import extract_text_from_pdf, extract_skills, match_job_role, generate_roadmap

router = APIRouter()

@router.post("/api/analyze")
async def analyze_resume(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
        
    try:
        # Read file
        file_bytes = await file.read()
        
        # 1. Parse PDF
        text = extract_text_from_pdf(file_bytes)
        
        # 2. Extract Skills
        resume_skills = extract_skills(text)
        
        # 3. Match Job Role
        # Fetch all job roles from DB
        db_roles = db.query(JobRole).all()
        if not db_roles:
            raise HTTPException(status_code=500, detail="No job roles found in database. Please seed the database.")
            
        job_roles_list = [{"id": r.id, "title": r.title, "skills": [s.strip() for s in r.required_skills.split(",")]} for r in db_roles]
        
        match_result = match_job_role(resume_skills, job_roles_list)
        
        if not match_result:
            raise HTTPException(status_code=400, detail="Could not match a job role.")
            
        # 4. Generate Roadmap
        roadmap = generate_roadmap(match_result["missing_skills"], match_result["job_title"])
        
        # Save results to DB
        db_resume = Resume(filename=file.filename, extracted_text=text)
        db.add(db_resume)
        db.flush() # To get resume ID
        
        db_analysis = AnalysisResult(
            resume_id=db_resume.id,
            job_role_id=match_result["job_role_id"],
            similarity_score=match_result["similarity_score"],
            extracted_skills=",".join(resume_skills),
            missing_skills=",".join(match_result["missing_skills"])
        )
        db.add(db_analysis)
        db.commit()
        
        return {
            "status": "success",
            "data": {
                "extracted_skills": resume_skills,
                "matched_role": match_result["job_title"],
                "similarity_score": match_result["similarity_score"],
                "missing_skills": match_result["missing_skills"],
                "roadmap": roadmap
            }
        }
        
    except Exception as e:
        print(f"Error during analysis: {e}")
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
