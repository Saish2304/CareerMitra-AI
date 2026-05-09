from fpdf import FPDF
import os

pdf = FPDF()
pdf.add_page()
pdf.set_font("Arial", size=12)
pdf.cell(200, 10, txt="John Doe", ln=1, align='C')
pdf.cell(200, 10, txt="Software Engineer", ln=2, align='C')
pdf.cell(200, 10, txt="Skills: Python, React, SQL, AWS, Docker, Machine Learning", ln=3, align='L')
pdf.cell(200, 10, txt="Experience: Built scalable web applications and worked with data structures.", ln=4, align='L')

output_path = os.path.join(os.path.dirname(__file__), "dummy_resume.pdf")
pdf.output(output_path)
print(f"Created {output_path}")
