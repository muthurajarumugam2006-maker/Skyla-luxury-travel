"""
Complete Project Interview & Viva Guidance PDF Generator (Tanglish).
Generates SKYLA_Project_Interview_Viva_Preparation_Guide_Tanglish.pdf.
"""

import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfgen import canvas

class NumberedCanvasTanglish(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_decorations(self, page_count):
        if self._pageNumber > 1:
            self.saveState()
            self.setFont('Helvetica-Bold', 8)
            self.setFillColor(colors.HexColor('#0F172A'))
            self.drawString(54, 750, 'SKYLA TRAVEL PLATFORM // MASTER INTERVIEW & VIVA PREPARATION GUIDE')
            self.setFont('Helvetica', 8)
            self.setFillColor(colors.HexColor('#64748B'))
            self.drawRightString(612 - 54, 750, 'TANGLISH TECHNICAL MENTORSHIP')
            self.setStrokeColor(colors.HexColor('#CBD5E1'))
            self.setLineWidth(0.75)
            self.line(54, 742, 612 - 54, 742)

            self.line(54, 45, 612 - 54, 45)
            self.setFont('Helvetica', 8)
            self.setFillColor(colors.HexColor('#64748B'))
            self.drawString(54, 32, 'CONFIDENTIAL — PREPARED FOR CAMPUS PLACEMENT, TECHNICAL INTERVIEWS & ACADEMIC VIVA')
            page_text = f'Page {self._pageNumber} of {page_count}'
            self.drawRightString(612 - 54, 32, page_text)
            self.restoreState()


def get_tanglish_styles():
    styles = getSampleStyleSheet()

    primary = colors.HexColor('#0F172A')
    accent_blue = colors.HexColor('#1E40AF')
    accent_gold = colors.HexColor('#B45309')
    text_dark = colors.HexColor('#1E293B')
    text_muted = colors.HexColor('#475569')

    title_style = ParagraphStyle(
        'DocTitle', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=22, leading=26,
        textColor=primary, spaceAfter=6
    )

    subtitle_style = ParagraphStyle(
        'DocSubtitle', parent=styles['Normal'],
        fontName='Helvetica', fontSize=11, leading=15,
        textColor=accent_blue, spaceAfter=14
    )

    h1_style = ParagraphStyle(
        'ChapH1', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=14, leading=17,
        textColor=primary, spaceBefore=14, spaceAfter=6,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'ChapH2', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=10.5, leading=13.5,
        textColor=accent_gold, spaceBefore=9, spaceAfter=4,
        keepWithNext=True
    )

    h3_style = ParagraphStyle(
        'ChapH3', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=9, leading=12,
        textColor=accent_blue, spaceBefore=6, spaceAfter=2,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'BodyDark', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8.5, leading=12.5,
        textColor=text_dark, spaceAfter=5
    )

    body_tanglish = ParagraphStyle(
        'BodyTanglish', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8.5, leading=12.5,
        textColor=text_dark, spaceAfter=5
    )

    bullet_style = ParagraphStyle(
        'BulletDark', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8, leading=11.5,
        textColor=text_dark, leftIndent=12, spaceAfter=2.5
    )

    code_style = ParagraphStyle(
        'CodeSnippet', parent=styles['Normal'],
        fontName='Courier', fontSize=7.5, leading=9.5,
        textColor=colors.HexColor('#0F172A')
    )

    q_style = ParagraphStyle(
        'QuestionHeader', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=9, leading=12,
        textColor=primary, spaceBefore=6, spaceAfter=2,
        keepWithNext=True
    )

    return {
        'title': title_style,
        'subtitle': subtitle_style,
        'h1': h1_style,
        'h2': h2_style,
        'h3': h3_style,
        'body': body_style,
        'tanglish': body_tanglish,
        'bullet': bullet_style,
        'code': code_style,
        'q': q_style
    }


def create_callout_box(title_text, body_text, border_color='#1E40AF', bg_color='#F1F5F9'):
    styles = getSampleStyleSheet()
    t_style = ParagraphStyle('CalloutTitle', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=8.5, leading=11, textColor=colors.HexColor(border_color))
    b_style = ParagraphStyle('CalloutBody', parent=styles['Normal'], fontName='Helvetica', fontSize=8, leading=11.5, textColor=colors.HexColor('#1E293B'))
    
    data = [
        [Paragraph(f"<b>{title_text}</b>", t_style)],
        [Paragraph(body_text, b_style)]
    ]
    t = Table(data, colWidths=[504])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor(bg_color)),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor(border_color)),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    return t


def create_code_block(code_text, label="CODE SNIPPET"):
    styles = getSampleStyleSheet()
    lbl_style = ParagraphStyle('CodeLbl', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=7.5, leading=9, textColor=colors.HexColor('#D4AF37'))
    c_style = ParagraphStyle('CodeTxt', parent=styles['Normal'], fontName='Courier', fontSize=7, leading=9, textColor=colors.HexColor('#F8FAFC'))
    
    data = [
        [Paragraph(f"<b>// {label}</b>", lbl_style)],
        [Paragraph(f"<pre>{code_text}</pre>", c_style)]
    ]
    t = Table(data, colWidths=[504])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#0B0F19')),
        ('BOX', (0,0), (-1,-1), 0.75, colors.HexColor('#1E293B')),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    return t


import re

def safe_xml(text):
    if not text:
        return ""
    text = str(text)
    placeholders = []
    def save_tag(m):
        placeholders.append(m.group(0))
        return f"___SAFE_TAG_{len(placeholders)-1}___"
    
    text = re.sub(r'</?(?:b|i|br|code|font|strong)(?:\s+[^>]*?)?/?>', save_tag, text)
    text = text.replace('&', '&amp;')
    text = text.replace('<', '&lt;').replace('>', '&gt;')
    for i, tag in enumerate(placeholders):
        text = text.replace(f"___SAFE_TAG_{i}___", tag)
    return text


def create_qa_block(q_num, question, answer_tanglish, technical_why, project_example, key_terms):
    styles = getSampleStyleSheet()
    q_style = ParagraphStyle('QTitle', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=9, leading=12, textColor=colors.HexColor('#0F172A'))
    ans_style = ParagraphStyle('AnsText', parent=styles['Normal'], fontName='Helvetica', fontSize=8, leading=11.5, textColor=colors.HexColor('#1E293B'))
    sub_title = ParagraphStyle('SubLbl', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=7.5, leading=10, textColor=colors.HexColor('#1E40AF'))
    sub_body = ParagraphStyle('SubTxt', parent=styles['Normal'], fontName='Helvetica', fontSize=7.5, leading=10.5, textColor=colors.HexColor('#334155'))

    content = [
        [Paragraph(f"<b>Q{q_num}: {safe_xml(question)}</b>", q_style)],
        [Paragraph(f"<b>Answer (in Tanglish):</b> {safe_xml(answer_tanglish)}", ans_style)],
        [Paragraph(f"<b>Technical Reason (Why this is correct):</b> {safe_xml(technical_why)}", sub_body)],
        [Paragraph(f"<b>SKYLA Project Example:</b> {safe_xml(project_example)}", sub_body)],
        [Paragraph(f"<b>Key Technical Terms to Remember:</b> <font color='#B45309'><b>{safe_xml(key_terms)}</b></font>", sub_body)]
    ]

    t = Table(content, colWidths=[504])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#FFFFFF')),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('LINEBELOW', (0,0), (-1,0), 0.5, colors.HexColor('#E2E8F0')),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
    ]))
    return KeepTogether([t, Spacer(1, 4)])
