# CareerMitra AI 🚀

An AI-Powered Career Intelligence Platform designed to bridge the gap between job seekers' current skills and market demands. Upload your resume, and let our AI engine analyze your profile, identify skill gaps, and provide a personalized learning roadmap alongside real-time matching job opportunities.

## 📋 Table of Contents
1. [Project Title](#careermitra-ai-)
2. [Description](#description)
3. [Features](#features)
4. [Tech Stack](#tech-stack)
5. [Installation](#installation)
6. [Usage](#usage)
7. [Screenshots](#screenshots)
8. [Future Scope](#future-scope)
9. [Contributors](#contributors)
10. [License](#license)

## 📖 Description
CareerMitra AI is a full-stack platform that helps professionals navigate their career development journey. By leveraging Natural Language Processing (NLP) and Machine Learning, the platform extracts skills from a user's uploaded PDF resume, matches those skills against current industry job roles using TF-IDF and Cosine Similarity, and generates a personalized, actionable roadmap to help the user acquire missing skills. Furthermore, the platform integrates with live job boards to immediately show the user open, remote positions that fit their exact skill profile.

## ✨ Features
* **Intelligent Resume Parsing:** Securely upload PDF resumes. The backend utilizes Spacy NLP to extract core competencies and technical skills.
* **Skill Gap Analysis:** Your skills are compared against a database of modern job roles. The system identifies exactly what technologies you are missing.
* **Personalized Learning Roadmaps:** Generates a phased, step-by-step roadmap tailored to help you master your missing skills.
* **Real-Time Job Board:** Integrates with the Remotive API to fetch live remote job listings that specifically match your extracted skill set.
* **Direct Applications:** No fake data—click "Apply Now" to be redirected straight to the employer's official application portal.
* **Interactive Dashboard:** Beautiful glassmorphism UI built with React and Tailwind CSS, featuring radar charts and progress tracking.

## 💻 Tech Stack
**Frontend:**
* React.js (Vite)
* Tailwind CSS
* Lucide React (Icons)
* Chart.js (Data Visualization)
* React Router DOM

**Backend:**
* Python (FastAPI)
* SQLAlchemy (ORM)
* Spacy (NLP Engine)
* Scikit-Learn (Machine Learning / TF-IDF Vectorization)
* PyMuPDF (PDF Parsing)
* SQLite / PostgreSQL (Database)

## 🛠️ Installation

### Prerequisites
* Node.js (v18+)
* Python (3.9+)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/careermitra-ai.git
cd careermitra-ai
```

### 2. Backend Setup
```bash
cd backend

# Create a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Seed the database with initial job roles
python seed.py

# Start the FastAPI server
uvicorn main:app --reload
```
*The backend will be running at `http://localhost:8000`*

### 3. Frontend Setup
```bash
# Open a new terminal
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```
*The frontend will be running at `http://localhost:5173`*

## 🚀 Usage
1. Open your browser and navigate to `http://localhost:5173`.
2. On the home page, click to upload your PDF resume.
3. Wait for the AI to analyze your document. Once finished, review your **Skill Distribution**, **Match Score**, and **Skill Gaps**.
4. Navigate to the **Jobs** tab. The platform will automatically query real-time remote jobs based on the skills it found in your resume.
5. Click **Apply Now** on a job card to be taken directly to the real application page.

## 📸 Screenshots

*(Note: Ensure you place your screenshot images in a `screenshots/` folder at the root of your repository before pushing to GitHub to make these links active!)*

### 1. AI Resume Upload
![Upload Resume](./screenshots/upload.png)

### 2. Analysis Results & Skill Gaps
![Analysis Results](./screenshots/analysis.png)

### 3. Interactive Dashboard
![Dashboard](./screenshots/dashboard.png)

### 4. Real-time Skill-Matched Jobs
![Jobs Portal](./screenshots/jobs.png)

## 🔮 Future Scope
* **Skill Assessment Quizzes:** Interactive, AI-generated quizzes to validate user skills and boost their match confidence scores.
* **OAuth Authentication:** Allow users to create accounts using Google, GitHub, or LinkedIn to save their progress across sessions.
* **Expanded Job Integrations:** Integration with additional premium job board APIs (e.g., LinkedIn, Indeed) via enterprise partner access.
* **AI Cover Letter Generator:** Automatically generate tailored cover letters based on the user's resume and the specific job description they are applying for.

## 🤝 Contributors
* **Saish Gaikawad** - *Full Stack Developer & AI Integration* - [GitHub](https://github.com/Saish2304)

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
