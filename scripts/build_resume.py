#!/usr/bin/env python3
"""Generate the one-page public, selectable-text software internship resume."""
import argparse
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, HRFlowable

navy = colors.HexColor('#142740')
muted = colors.HexColor('#4d5b6e')
styles = {
    'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=17.4, leading=20.5, alignment=TA_CENTER, textColor=navy, spaceAfter=4),
    'role': ParagraphStyle('role', fontName='Helvetica', fontSize=9.7, leading=12, alignment=TA_CENTER, textColor=muted, spaceAfter=5),
    'contact': ParagraphStyle('contact', fontName='Helvetica', fontSize=8.2, leading=11.1, alignment=TA_CENTER, textColor=navy, spaceAfter=3),
    'section': ParagraphStyle('section', fontName='Helvetica-Bold', fontSize=10, leading=12.3, textColor=navy, spaceBefore=10.5, spaceAfter=3),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=9.05, leading=12.6, spaceAfter=3.4),
    'project': ParagraphStyle('project', fontName='Helvetica-Bold', fontSize=9.25, leading=12, textColor=navy, spaceBefore=5.3, spaceAfter=2),
    'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=8.9, leading=12.1, leftIndent=10, firstLineIndent=-9, spaceAfter=3),
    'small': ParagraphStyle('small', fontName='Helvetica', fontSize=8.55, leading=11.9, spaceAfter=2.6),
}

def create_resume(filename):
    path = Path(filename)
    path.parent.mkdir(parents=True, exist_ok=True)
    document = SimpleDocTemplate(str(path), pagesize=A4, topMargin=32, bottomMargin=32,
                                 leftMargin=45, rightMargin=45, title='Muhammad Maarij Iqbal - Software Developer Resume',
                                 author='Muhammad Maarij Iqbal', pageCompression=1)
    story = []
    def add(style, value): story.append(Paragraph(value, styles[style]))
    def heading(value):
        add('section', value)
        story.append(HRFlowable(width='100%', thickness=.6, color=colors.HexColor('#b7c6d7'), spaceAfter=5))
    def link(href, value): return f'<link href="{href}" color="#183952">{value}</link>'

    add('name', 'MUHAMMAD MAARIJ IQBAL')
    add('role', 'Software Developer Internship | Computer Science Undergraduate')
    add('contact', 'Lahore, Pakistan | ' + link('mailto:maarijiqbal40@gmail.com', 'maarijiqbal40@gmail.com'))
    add('contact', link('https://www.linkedin.com/in/maarij-iqbal-6b0426332', 'linkedin.com/in/maarij-iqbal-6b0426332') + ' | ' + link('https://github.com/L1F24BSCS0236', 'github.com/L1F24BSCS0236'))
    add('contact', link('https://l1f24bscs0236.github.io/maarij-iqbal-portfolio/', 'Portfolio: l1f24bscs0236.github.io/maarij-iqbal-portfolio'))

    heading('PROFESSIONAL SUMMARY')
    add('body', 'BS Computer Science student at the University of Central Punjab (CGPA: 3.55) seeking a software developer internship. Experience building academic Android and React applications, with a foundation in Python, SQL, C, C++, object-oriented programming, data structures, and AI API integration.')

    heading('TECHNICAL SKILLS')
    for entry in [
        '<b>Languages:</b> Python, C, C++, SQL, Kotlin, JavaScript, TypeScript',
        '<b>Development:</b> Android, Jetpack Compose, React, HTML, CSS, Tailwind CSS, Vite',
        '<b>Data and tools:</b> SQLite, Room, Git, GitHub, Android Studio, Visual Studio, JUnit',
        '<b>Core:</b> OOP, Data Structures and Algorithms, CRUD, File Handling, REST APIs, Gemini API integration',
    ]: add('small', entry)

    heading('SELECTED PROJECTS')
    projects = [
        ('StudyMate AI - Android Study Companion | Kotlin, Jetpack Compose, Room, Gemini API', [
            '- Developed an academic Android productivity prototype with notes, attendance tracking, flashcards, study planning, quizzes, and Pomodoro sessions.',
            '- Integrated Gemini API features for learning explanations, summaries, and quiz generation; maintained local study records with Room.',
        ]),
        ('GHSS Smart Result Manager | Kotlin, Jetpack Compose, Room', [
            '- Built an Android student-results project supporting class records, exam marks, grades, ranking logic, CSV exports, and shareable result cards.',
        ]),
        ('Life Care Pharmacy - Frontend Prototype | React, TypeScript, Vite, Tailwind CSS', [
            '- Created a responsive pharmacy management prototype with medicine inventory, billing, sales reports, and medicine-expiry alerts using browser-local demo data.',
        ]),
        ('Additional Academic Projects | C++, OOP, File Handling, AI Concepts', [
            '- Developed coursework systems for banking, student records, and hotel management; explored an AI shortest-route navigator for logistics workflows.',
        ]),
    ]
    for name, bullets in projects:
        add('project', name)
        for bullet in bullets: add('bullet', bullet)

    heading('EDUCATION')
    add('body', '<b>University of Central Punjab, Lahore</b> | Bachelor of Science in Computer Science | 2024-Present<br/>CGPA: 3.55 | Currently in 5th semester')

    heading('LEADERSHIP')
    add('body', '<b>Group Leader and Developer | Academic Projects | 2024-Present</b><br/>Coordinated team tasks and contributed to C++ software projects involving OOP, data structures, and file handling.')

    heading('CERTIFICATIONS')
    for entry in [
        '<b>AI For Everyone</b> - DeepLearning.AI / Coursera | June 2025',
        '<b>Prompt Engineering for ChatGPT</b> - Vanderbilt University / Coursera | June 2025',
        '<b>Linux Essentials</b> - NDG / Cisco Networking Academy | October 2026',
    ]: add('small', entry)

    document.build(story)
    print(f'Created {path}: {path.stat().st_size} bytes')

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--output', default='docs/assets/maarij-iqbal-resume.pdf')
    args = parser.parse_args()
    create_resume(args.output)
