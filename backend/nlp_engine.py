import fitz  # PyMuPDF
import spacy
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import re

# Load NLP model
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    print("Downloading en_core_web_sm model...")
    import subprocess
    import sys
    subprocess.check_call([sys.executable, "-m", "spacy", "download", "en_core_web_sm"])
    nlp = spacy.load("en_core_web_sm")

def extract_text_from_pdf(file_bytes: bytes) -> str:
    """Extracts text from a PDF file."""
    doc = fitz.open(stream=file_bytes, filetype="pdf")
    text = ""
    for page in doc:
        text += page.get_text()
    
    # Basic cleaning
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def extract_skills(text: str) -> list:
    """
    Extracts skills from text using NLP and a simple dictionary approach.
    """
    doc = nlp(text.lower())
    
    # A sample dictionary of skills for demonstration
    skill_dictionary = {
        "python", "java", "sql", "javascript", "react", "git", "docker", 
        "algorithms", "data structures", "c++", "c#", "aws", "azure", 
        "linux", "bash", "kubernetes", "ci/cd", "jenkins", "terraform",
        "machine learning", "deep learning", "pandas", "numpy", "scikit-learn",
        "tensorflow", "agile", "scrum", "communication", "leadership", 
        "product strategy", "r", "statistics", "data analysis", "html", "css",
        "typescript", "node.js", "express"
    }
    
    extracted = set()
    # Token matching
    for token in doc:
        if token.text in skill_dictionary:
            extracted.add(token.text)
            
    # Bigram/Trigram matching (e.g., 'machine learning', 'data structures')
    for chunk in doc.noun_chunks:
        chunk_text = chunk.text.lower()
        if chunk_text in skill_dictionary:
            extracted.add(chunk_text)
            
    return list(extracted)

def match_job_role(resume_skills: list, job_roles: list) -> dict:
    """
    Matches the extracted resume skills against a list of job roles using TF-IDF.
    """
    if not resume_skills or not job_roles:
        return None
        
    resume_text = " ".join(resume_skills)
    documents = [resume_text]
    
    for role in job_roles:
        documents.append(" ".join(role["skills"]))
        
    vectorizer = TfidfVectorizer()
    tfidf_matrix = vectorizer.fit_transform(documents)
    
    # Calculate cosine similarity between resume (index 0) and all job roles (index 1 to N)
    cosine_similarities = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:]).flatten()
    
    best_match_idx = cosine_similarities.argmax()
    best_score = cosine_similarities[best_match_idx]
    
    matched_role = job_roles[best_match_idx]
    
    # Calculate missing skills
    role_skills_set = set(matched_role["skills"])
    resume_skills_set = set(resume_skills)
    missing_skills = list(role_skills_set - resume_skills_set)
    
    return {
        "job_role_id": matched_role["id"],
        "job_title": matched_role["title"],
        "similarity_score": round(best_score * 100, 2),
        "missing_skills": missing_skills
    }

def generate_roadmap(missing_skills: list, job_title: str) -> list:
    """Generates a simple roadmap based on missing skills."""
    roadmap = []
    
    if not missing_skills:
        roadmap.append({"title": "You are ready!", "description": f"You have all the required skills for {job_title}."})
        return roadmap
        
    roadmap.append({
        "title": "Foundation Phase",
        "description": f"Start by getting familiar with the core missing concepts for {job_title}.",
        "skills_to_learn": missing_skills[:2] if len(missing_skills) > 0 else []
    })
    
    if len(missing_skills) > 2:
        roadmap.append({
            "title": "Intermediate Phase",
            "description": "Deepen your knowledge with hands-on projects.",
            "skills_to_learn": missing_skills[2:5]
        })
        
    if len(missing_skills) > 5:
        roadmap.append({
            "title": "Advanced Phase",
            "description": "Master the remaining technologies to become highly competitive.",
            "skills_to_learn": missing_skills[5:]
        })
        
    return roadmap
