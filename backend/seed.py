from database import SessionLocal
from models import JobRole

def seed_db():
    db = SessionLocal()
    roles = [
        {"title": "Software Engineer", "required_skills": "python, java, sql, javascript, react, git, docker, algorithms, data structures"},
        {"title": "Data Scientist", "required_skills": "python, r, sql, machine learning, deep learning, statistics, pandas, numpy, scikit-learn, tensorflow"},
        {"title": "Product Manager", "required_skills": "agile, scrum, communication, leadership, product strategy, market research, user experience, data analysis"},
        {"title": "DevOps Engineer", "required_skills": "linux, bash, python, aws, azure, docker, kubernetes, ci/cd, jenkins, terraform"}
    ]

    for role_data in roles:
        existing_role = db.query(JobRole).filter(JobRole.title == role_data["title"]).first()
        if not existing_role:
            role = JobRole(title=role_data["title"], required_skills=role_data["required_skills"])
            db.add(role)
    
    db.commit()
    db.close()
    print("Database seeded with Job Roles!")

if __name__ == "__main__":
    seed_db()
