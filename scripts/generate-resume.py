"""Generate an ATS-friendly resume in PDF and DOCX.
Install: pip install reportlab python-docx
Run: python scripts/generate-resume.py
"""

from pathlib import Path
from html import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, HRFlowable, KeepTogether
)

from docx import Document
from docx.shared import Inches, Pt, RGBColor


# ==================================================
# OUTPUT PATH
# ==================================================

OUT = Path(__file__).resolve().parent.parent / "public"
OUT.mkdir(parents=True, exist_ok=True)


# ==================================================
# PERSONAL DETAILS
# ==================================================

NAME = "AMARDIP PREMNARAYAN CHAUDHARI"
TITLE = "FULL-STACK DEVELOPER | ANDROID DEVELOPER | MCA STUDENT"

CONTACT = [
    ("Chikhli, Gujarat, India", None),
    ("amardip1109@gmail.com", "mailto:amardip1109@gmail.com"),
    ("https://amardip.me", "https://amardip.me"),
    ("linkedin.com/in/amardip-chaudhari-688b5432b", "https://www.linkedin.com/in/amardip-chaudhari-688b5432b"),
    ("github.com/Amardip0", "https://github.com/Amardip0"),
]

SUMMARY = (
    "MCA student and developer focused on full-stack web applications and native Android development. "
    "Experienced in building production-ready systems using React, Node.js, Express, MongoDB, PHP, "
    "MySQL, Kotlin and Java with REST APIs, JWT authentication, role-based access, Socket.IO real-time "
    "features and offline SQLite storage. Completed BCA with a 7.45 CGPA and a 120-hour UI/UX internship."
)


# ==================================================
# TECHNICAL SKILLS
# ==================================================

SKILLS = [
    ("Programming Languages", "JavaScript, PHP, Python, Kotlin, Java, SQL"),
    ("Frontend & UI/UX", "HTML, CSS, React, Vite, jQuery, Bootstrap, Figma, UI/UX"),
    ("Backend Development", "Node.js, Express.js, REST APIs, JWT, Socket.IO"),
    ("Databases", "MongoDB, MySQL, SQLite, Firebase"),
    ("Android Development", "Kotlin, Java, Jetpack Compose, XML Layouts, Android Studio"),
    ("Tools & Platforms", "Git, GitHub, VS Code, Vercel"),
]


# ==================================================
# INTERNSHIP
# ==================================================

EXPERIENCE = [
    {
        "role": "Web Design / UI/UX Intern",
        "company": "Preyan Technosys",
        "location": "Chikhli, Gujarat",
        "duration": "Nov 2025 – Jan 2026 | 120 Hours",
        "details": [
            "Designed responsive web interfaces, wireframes and layout systems in Figma.",
            "Built and refined website templates with a focus on typography, spacing and usability.",
        ],
    }
]


# ==================================================
# PROJECTS
# ==================================================

PROJECTS = [
    {
        "name": "SchoolSphere ERP — Chetwode Crest Academy",
        "tech": "React, Vite, Node.js, Express, MongoDB, Socket.IO, JWT",
        "live": "https://school.amardip.me",
        "code": "https://github.com/Amardip0/SchoolSphere",
        "code_label": "github.com/Amardip0/SchoolSphere",
        "details": [
            "Built a unified digital campus ERP with role-based access for Admin, Teacher, Student and Parent.",
            "Implemented attendance, results, notes, timetable, admissions, fees, library tracking and live campus chat.",
        ],
    },
    {
        "name": "LifeFlow — Real-Time Blood Donation & Emergency Network",
        "tech": "React, Node.js, Express, MongoDB, Mongoose, Socket.IO, JWT",
        "live": "https://lifeflow.amardip.me/",
        "code": "https://github.com/Amardip0/blood-donation",
        "code_label": "github.com/Amardip0/blood-donation",
        "details": [
            "Developed a real-time donor matching platform spanning 1,450+ cities and 360+ hospital blood banks.",
            "Added interactive live map, emergency blood request tracking, cookie JWT auth and email OTP reset.",
        ],
    },
    {
        "name": "NewsHub India (News Portal)",
        "tech": "PHP, MySQL, JavaScript, AJAX, HTML, CSS",
        "live": "https://news.amardip.me",
        "code": "https://github.com/Amardip0/news-portal",
        "code_label": "github.com/Amardip0/news-portal",
        "details": [
            "Built a dynamic news portal with Admin, Author and Reader roles, rich-text editor and email workflows.",
            "Added live instant search, category filtering across 6+ beats and a 24-hour guest reading pass quota.",
        ],
    },
    {
        "name": "Student Information App",
        "tech": "Kotlin, SQLite, XML Layouts, Android Studio",
        "live": "",
        "code": "https://github.com/Amardip0/StudentInformation",
        "code_label": "github.com/Amardip0/StudentInformation",
        "details": [
            "Built an offline Android app for student CRUD operations using SQLiteOpenHelper with enrolment validation.",
        ],
    },
    {
        "name": "YummCart — Food Ordering App",
        "tech": "Java, SQLite, Android Studio, ContentProvider",
        "live": "",
        "code": "https://github.com/Amardip0/YummCart",
        "code_label": "github.com/Amardip0/YummCart",
        "details": [
            "Created a native Android food-ordering app with cart, order history, BroadcastReceiver and ContentProvider.",
        ],
    },
    {
        "name": "Music Player",
        "tech": "Kotlin, Android, Android Studio",
        "live": "",
        "code": "https://github.com/Amardip0",
        "code_label": "github.com/Amardip0",
        "details": [
            "Designed a minimal monochrome Android music player interface with playback controls and now-playing view.",
        ],
    },
]


# ==================================================
# EDUCATION
# ==================================================

EDUCATION = [
    {
        "degree": "Master of Computer Applications (MCA)",
        "institute": "Uka Tarsadia University, Bardoli, Gujarat",
        "duration": "2026–2028 | Pursuing",
    },
    {
        "degree": "Bachelor of Computer Applications (BCA)",
        "institute": "College of Applied Sciences and Professional Studies (CASPS), affiliated with VNSGU",
        "duration": "2023–2026 | CGPA: 7.45",
    },
]


# ==================================================
# ADDITIONAL INFORMATION
# ==================================================

LANGUAGES = "Hindi, Gujarati, English"
INTERESTS = "Full-stack web architecture, native Android development, UI/UX design, open-source software"
STRENGTHS = "Problem-solving, fast learning, clean UI execution, attention to detail"


# ==================================================
# PDF GENERATOR
# ==================================================

def build_pdf():
    charcoal = colors.HexColor("#111827")
    cobalt = colors.HexColor("#2563EB")
    slate = colors.HexColor("#52525B")
    rule = colors.HexColor("#CBD5E1")

    name_style = ParagraphStyle(
        "ResumeName",
        fontName="Helvetica-Bold",
        fontSize=17.5,
        leading=20,
        textColor=charcoal,
        spaceAfter=2,
    )

    title_style = ParagraphStyle(
        "ResumeTitle",
        fontName="Helvetica-Bold",
        fontSize=9.5,
        leading=12,
        textColor=cobalt,
        spaceAfter=4,
    )

    contact_style = ParagraphStyle(
        "Contact",
        fontName="Helvetica",
        fontSize=8.4,
        leading=11,
        textColor=slate,
    )

    heading_style = ParagraphStyle(
        "SectionHeading",
        fontName="Helvetica-Bold",
        fontSize=10,
        leading=12.5,
        textColor=charcoal,
        spaceBefore=5,
        spaceAfter=1.5,
        keepWithNext=True,
    )

    body_style = ParagraphStyle(
        "Body",
        fontName="Helvetica",
        fontSize=8.9,
        leading=11,
        textColor=charcoal,
        spaceAfter=2,
    )

    meta_style = ParagraphStyle(
        "Metadata",
        fontName="Helvetica",
        fontSize=8.2,
        leading=10.2,
        textColor=slate,
        spaceAfter=1,
    )

    bullet_style = ParagraphStyle(
        "Bullet",
        fontName="Helvetica",
        fontSize=8.7,
        leading=10.6,
        textColor=charcoal,
        leftIndent=10,
        firstLineIndent=-6,
        spaceAfter=1,
    )

    contact_markup = " &nbsp;|&nbsp; ".join(
        f'<a href="{escape(url)}" color="#2563EB">{escape(label)}</a>'
        if url
        else escape(label)
        for label, url in CONTACT
    )

    story = [
        Paragraph(escape(NAME), name_style),
        Paragraph(escape(TITLE), title_style),
        Paragraph(contact_markup, contact_style),
        HRFlowable(
            width="100%",
            thickness=1.1,
            color=charcoal,
            spaceBefore=4,
            spaceAfter=2,
        ),
    ]

    def section(title):
        story.append(Paragraph(escape(title.upper()), heading_style))
        story.append(
            HRFlowable(
                width="100%",
                thickness=0.6,
                color=rule,
                spaceAfter=3,
            )
        )

    def bullet(text):
        return Paragraph("&#8226;&nbsp; " + escape(text), bullet_style)

    # Summary
    section("Professional Summary")
    story.append(Paragraph(escape(SUMMARY), body_style))

    # Skills
    section("Technical Skills")
    for label, value in SKILLS:
        story.append(
            Paragraph(
                f"<b>{escape(label)}:</b> {escape(value)}",
                body_style,
            )
        )

    # Experience
    section("Experience")
    for item in EXPERIENCE:
        heading = (
            f"<b>{escape(item['role'])}</b> | "
            f"{escape(item['company'])}, {escape(item['location'])} | "
            f"{escape(item['duration'])}"
        )
        block = [Paragraph(heading, body_style)]
        block.extend(bullet(x) for x in item["details"])
        story.append(KeepTogether(block))

    # Projects
    section("Selected Projects")
    for project in PROJECTS:
        links = []
        if project["live"]:
            links.append(
                f'Live: <a href="{escape(project["live"])}" color="#2563EB">'
                f'{escape(project["live"])}</a>'
            )
        links.append(
            f'Code: <a href="{escape(project["code"])}" color="#2563EB">'
            f'{escape(project["code_label"])}</a>'
        )
        meta_line = (
            f'<font color="#111827"><i>{escape(project["tech"])}</i></font>'
            f' &nbsp;|&nbsp; ' + " &nbsp;|&nbsp; ".join(links)
        )
        block = [
            Paragraph(f"<b>{escape(project['name'])}</b>", body_style),
            Paragraph(meta_line, meta_style),
        ]
        block.extend(bullet(x) for x in project["details"])
        block.append(Spacer(1, 2))
        story.append(KeepTogether(block))

    # Education
    section("Education")
    for item in EDUCATION:
        block = [
            Paragraph(
                f"<b>{escape(item['degree'])}</b> | {escape(item['duration'])}",
                body_style,
            ),
            Paragraph(escape(item["institute"]), meta_style),
        ]
        story.append(KeepTogether(block))

    # Additional details
    section("Additional Information")
    for label, value in [
        ("Languages", LANGUAGES),
        ("Interests", INTERESTS),
        ("Strengths", STRENGTHS),
    ]:
        story.append(
            Paragraph(
                f"<b>{escape(label)}:</b> {escape(value)}",
                body_style,
            )
        )

    pdf = SimpleDocTemplate(
        str(OUT / "Amardip_Chaudhari_Resume.pdf"),
        pagesize=A4,
        leftMargin=14 * mm,
        rightMargin=14 * mm,
        topMargin=11 * mm,
        bottomMargin=10 * mm,
        title="Amardip Chaudhari - Resume",
        author=NAME,
    )

    pdf.build(story)


# ==================================================
# EDITABLE WORD DOCX GENERATOR
# ==================================================

def build_docx():
    doc = Document()
    sec = doc.sections[0]

    sec.top_margin = Inches(0.42)
    sec.bottom_margin = Inches(0.42)
    sec.left_margin = Inches(0.6)
    sec.right_margin = Inches(0.6)

    charcoal = (17, 24, 39)
    cobalt = (37, 99, 235)
    slate = (82, 82, 91)

    normal = doc.styles["Normal"]
    normal.font.name = "Arial"
    normal.font.size = Pt(9.2)
    normal.font.color.rgb = RGBColor(*charcoal)
    normal.paragraph_format.space_after = Pt(1)

    def add_para(
        text="",
        bold=False,
        size=None,
        color=None,
        before=0,
        keep=False,
    ):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(before)
        p.paragraph_format.space_after = Pt(1)
        p.paragraph_format.keep_with_next = keep

        run = p.add_run(text)
        run.bold = bold
        if size:
            run.font.size = Pt(size)
        if color:
            run.font.color.rgb = RGBColor(*color)
        return p

    def heading(text):
        add_para(
            text.upper(),
            bold=True,
            size=9.5,
            color=charcoal,
            before=5,
            keep=True,
        )

    def bullet(text):
        p = doc.add_paragraph(style="List Bullet")
        p.paragraph_format.space_after = Pt(0)
        p.paragraph_format.left_indent = Inches(0.16)
        p.paragraph_format.first_line_indent = Inches(-0.11)
        run = p.add_run(text)
        run.font.size = Pt(8.8)
        run.font.color.rgb = RGBColor(*charcoal)

    # Header
    add_para(NAME, True, 16.5, charcoal)
    add_para(TITLE, True, 9, cobalt)
    add_para(" | ".join(label for label, _ in CONTACT), size=8, color=slate)

    # Summary
    heading("Professional Summary")
    add_para(SUMMARY)

    # Skills
    heading("Technical Skills")
    for label, value in SKILLS:
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(0)
        p.add_run(label + ": ").bold = True
        p.add_run(value)

    # Experience
    heading("Experience")
    for item in EXPERIENCE:
        p = doc.add_paragraph()
        p.paragraph_format.keep_with_next = True
        p.add_run(item["role"]).bold = True
        p.add_run(
            f" | {item['company']}, {item['location']} | {item['duration']}"
        )
        for detail in item["details"]:
            bullet(detail)

    # Projects
    heading("Selected Projects")
    for project in PROJECTS:
        p = doc.add_paragraph()
        p.paragraph_format.keep_with_next = True
        p.add_run(project["name"]).bold = True
        links = []
        if project["live"]:
            links.append(f"Live: {project['live']}")
        links.append(f"Code: {project['code_label']}")
        r_meta = p.add_run(f" | {project['tech']} | {' | '.join(links)}")
        r_meta.font.size = Pt(8.5)
        r_meta.font.color.rgb = RGBColor(*slate)

        for detail in project["details"]:
            bullet(detail)

    # Education
    heading("Education")
    for item in EDUCATION:
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(1)
        p.add_run(item["degree"]).bold = True
        p.add_run(f" | {item['duration']}\n")
        r_inst = p.add_run(item["institute"])
        r_inst.font.color.rgb = RGBColor(*slate)

    # Additional details
    heading("Additional Information")
    for label, value in [
        ("Languages", LANGUAGES),
        ("Interests", INTERESTS),
        ("Strengths", STRENGTHS),
    ]:
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(0)
        p.add_run(label + ": ").bold = True
        p.add_run(value)

    doc.core_properties.title = "Amardip Chaudhari - Resume"
    doc.core_properties.author = NAME

    doc.save(OUT / "Amardip_Chaudhari_Resume.docx")


# ==================================================
# GENERATE BOTH FILES
# ==================================================

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)

    build_pdf()
    build_docx()

    print("Resume generated successfully:")
    print(OUT / "Amardip_Chaudhari_Resume.pdf")
    print(OUT / "Amardip_Chaudhari_Resume.docx")
