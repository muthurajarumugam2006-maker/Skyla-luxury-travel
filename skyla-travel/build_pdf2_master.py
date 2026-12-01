"""
Master Orchestration Script to build PDF 2: Complete Project Interview & Viva Guidance (in Tanglish).
"""

import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate
from generate_pdf2 import NumberedCanvasTanglish, get_tanglish_styles, create_callout_box, create_code_block, create_qa_block
from pdf2_content_part1 import add_cover_and_toc, add_section1, add_section2, add_section3, add_section4, add_section5, add_section6_7_8
from pdf2_content_part2 import add_section9_questions, add_section9_questions_part2, add_section10_11_12

def build_pdf2(filename="SKYLA_Project_Interview_Viva_Preparation_Guide_Tanglish.pdf"):
    pdf_path = os.path.join(r"C:\Users\saroo\.gemini\antigravity\scratch\skyla-travel", filename)
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )

    styles = get_tanglish_styles()
    story = []

    print("Building Section 0: Cover & Table of Contents...")
    add_cover_and_toc(story, styles)

    print("Building Section 1: Project Introduction...")
    add_section1(story, styles)

    print("Building Section 2: Complete Project Walkthrough...")
    add_section2(story, styles)

    print("Building Section 3: Frontend Technologies...")
    add_section3(story, styles)

    print("Building Section 4: Backend Technologies...")
    add_section4(story, styles)

    print("Building Section 5: Relational Database & ORM...")
    add_section5(story, styles)

    print("Building Sections 6, 7 & 8: Working, Concepts, Presentation...")
    add_section6_7_8(story, styles)

    print("Building Section 9 Part 1: Technical Questions Q1 to Q34...")
    add_section9_questions(story, styles, create_qa_block)

    print("Building Section 9 Part 2: Technical Questions Q35 to Q105...")
    add_section9_questions_part2(story, styles, create_qa_block)

    print("Building Sections 10, 11 & 12: Code Walkthrough, Difficult Scenarios, Checklist...")
    add_section10_11_12(story, styles, create_code_block)

    print(f"Compiling PDF document with ReportLab to: {pdf_path}...")
    doc.build(story, canvasmaker=NumberedCanvasTanglish)
    print(f"PDF 2 generated successfully at: {pdf_path}")
    return pdf_path

if __name__ == "__main__":
    build_pdf2()
