import schoolSphereImg from "../assets/projects/schoolsphere.jpg";
import lifeFlowImg from "../assets/projects/lifeflow.jpg";
import newsHubImg from "../assets/projects/newshub.jpg";

/* ================= PERSONAL PROFILE ================= */

const GH = "https://github.com/Amardip0";

export const PROFILE = {
  name: "Amardip",
  surname: "Chaudhari",
  city: "Chikhli, Gujarat, India",
  email: "amardip1109@gmail.com",
  github: GH,
  linkedin: "https://www.linkedin.com/in/amardip-chaudhari-688b5432b",
  site: "https://amardipchaudhari.vercel.app",
  resume: "/Amardip_Chaudhari_Resume.pdf",
  resumeDocx: "/Amardip_Chaudhari_Resume.docx",

  roles: [
    "Full-Stack Developer",
    "Android App Developer",
    "MCA Student",
    "Curious Builder",
  ],

  tagline: "I turn ideas into useful web applications and Android experiences.",

  lead:
    "Hey, I'm Amardip — an MCA student from Chikhli, Gujarat, " +
    "and a developer who enjoys building things that solve real problems. " +
    "I work across the MERN stack, PHP and MySQL, and native Android " +
    "development with Kotlin and Java. From management systems and " +
    "real-time web apps to custom Android interfaces, I like taking an " +
    "idea from the first sketch to a working product.",
};

/* ================= ABOUT ================= */

export const ABOUT = [
  [
    "01 / CURRENT CHAPTER",
    "MCA Student",
    "Currently pursuing MCA at Uka Tarsadia University, Bardoli. Learning by building full-stack applications and Android projects.",
  ],
  [
    "02 / WHERE IT STARTED",
    "BCA Graduate · 7.45 CGPA",
    "Completed BCA at the College of Applied Sciences and Professional Studies, affiliated with VNSGU.",
  ],
  [
    "03 / REAL-WORLD EXPOSURE",
    "Preyan Technosys",
    "Completed a 120-hour web design and UI/UX internship in Chikhli, Gujarat (Nov 2025 – Jan 2026).",
  ],
  [
    "04 / WHAT I ENJOY",
    "Web + Android",
    "I enjoy building functional back ends, thoughtful interfaces and minimal Android experiences inspired by Nothing OS.",
  ],
];

/* ================= STATS ================= */

export const STATS = [
  [6, "Featured Projects"],
  [3, "Android Projects"],
  [6, "Programming Languages"],
  [7.45, "BCA CGPA", 2],
];

/* ================= SKILLS ================= */

export const SKILLS = [
  [
    "Full-Stack Development",
    "Building complete web applications.",
    ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT"],
  ],
  [
    "Programming Languages",
    "Languages used across web and mobile projects.",
    ["JavaScript", "PHP", "Python", "Kotlin", "Java", "SQL"],
  ],
  [
    "Android Development",
    "Native applications and custom interfaces.",
    [
      "Kotlin",
      "Java",
      "Jetpack Compose",
      "XML Layouts",
      "SQLite",
      "Android Studio",
    ],
  ],
  [
    "Web Development",
    "Responsive interfaces and application integration.",
    ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap", "REST APIs"],
  ],
  [
    "Databases & Tools",
    "Data storage, version control and deployment.",
    [
      "MongoDB",
      "MySQL",
      "SQLite",
      "Firebase",
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
    ],
  ],
];

/* ================= JOURNEY ================= */

export const JOURNEY = [
  [
    "FOUNDATION",
    "BCA · CASPS, VNSGU",
    "Completed BCA with a 7.45 CGPA, building a foundation in programming, databases and application development.",
  ],
  [
    "PRACTICAL EXPOSURE",
    "Preyan Technosys",
    "Completed a 120-hour web design and UI/UX internship in Chikhli, Gujarat (Nov 2025 – Jan 2026).",
  ],
  [
    "FIRST BIG PROJECTS",
    "PHP, MySQL & Android",
    "Worked on a dynamic news portal and academic Android applications, including student information and food ordering.",
  ],
  [
    "CURRENT CHAPTER",
    "MCA · Uka Tarsadia University",
    "Exploring full-stack architecture, real-time web applications and polished mobile experiences.",
  ],
  [
    "WHAT COMES NEXT",
    "Better products, stronger fundamentals",
    "Keep building projects, deepen backend knowledge and grow as a full-stack and Android developer.",
  ],
];

/* ================= SERVICES ================= */

export const SERVICES = [
  [
    "Full-Stack Web Apps",
    "React interfaces, Express APIs and MongoDB-backed applications with authentication and practical workflows.",
    ["React", "Node.js", "Express", "MongoDB"],
  ],
  [
    "Native Android Apps",
    "Android applications with Kotlin or Java, local storage, useful navigation and carefully designed interfaces.",
    ["Kotlin", "Java", "SQLite", "Jetpack Compose"],
  ],
  [
    "Backend & Real-Time Features",
    "REST APIs, role-based access, authentication and event-driven features.",
    ["REST APIs", "JWT", "Socket.IO", "Databases"],
  ],
  [
    "UI Implementation",
    "Responsive web pages and consistent mobile screens with attention to typography, spacing and usability.",
    ["Responsive UI", "CSS", "Android UI", "Animation"],
  ],
];

/* ================= PROCESS ================= */

export const PROCESS = [
  [
    "Understand",
    "Understand the problem, requirements and people using the application.",
  ],
  [
    "Design",
    "Plan the layout, navigation and user experience before implementation.",
  ],
  ["Build", "Develop the application and test features as they are added."],
  [
    "Ship",
    "Prepare the application for deployment, validate it and improve it.",
  ],
];

/* ================= FAQ ================= */

export const FAQ = [
  [
    "Are you open to internships?",
    "Yes, I'm open to internships, collaborations and web or Android development opportunities.",
  ],
  [
    "Which technologies do you use?",
    "React, Node.js, Express, MongoDB, PHP, MySQL, Kotlin, Java and SQLite.",
  ],
  [
    "What are your main projects?",
    "SchoolSphere ERP, LifeFlow, NewsHub India, Student Information App, YummCart and Music Player.",
  ],
  [
    "Where are you based?",
    "Chikhli, Gujarat, India. I am pursuing MCA at Uka Tarsadia University.",
  ],
  [
    "How can I contact you?",
    "Email me at amardip1109@gmail.com or connect with me on LinkedIn.",
  ],
];

/* ================= PROJECTS ================= */

export const PROJECTS = [
  {
    title: "SchoolSphere ERP",
    tag: "A unified digital campus for Chetwode Crest Academy connecting admins, teachers, students and parents.",
    kind: "Full-stack web app",
    v: "web",
    img: schoolSphereImg,
    lang: "JavaScript",
    team: "Personal project",
    role: "Full-stack developer",
    built: "React + Vite, Express API, MongoDB and Socket.IO",
    pts: [
      "Role-based access for Admin, Teacher, Student and Parent",
      "Attendance, results, notes, timetable, admissions, fees and library tracking",
      "Live campus chat and real-time dashboard updates with Socket.IO",
      "JWT authentication and secure account recovery",
    ],
    tech: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "JWT",
    ],
    live: "https://school.amardip.me/",
    code: `${GH}/SchoolSphere`,
  },

  {
    title: "LifeFlow",
    tag: "Real-time blood donation, live donor matching across 1,450+ cities and emergency dispatch network.",
    kind: "Full-stack web app",
    v: "web",
    img: lifeFlowImg,
    lang: "JavaScript",
    team: "Personal project",
    role: "Full-stack developer",
    built: "React, Express, Mongoose and Socket.IO",
    pts: [
      "Verified donor matching across 1,450+ cities and 360+ hospital blood banks",
      "Interactive live map and instant emergency blood request tracking",
      "Cookie-based JWT authentication and email OTP password reset",
      "Real-time stock and request updates powered by Socket.IO",
    ],
    tech: ["React", "Express", "MongoDB", "Mongoose", "Socket.IO", "JWT"],
    live: "https://lifeflow.amardip.me/",
    code: `${GH}/blood-donation`,
  },

  {
    title: "NewsHub India",
    tag: "A dynamic verified news portal covering World, Business, Technology, Health and Sports.",
    kind: "Web app",
    v: "web",
    img: newsHubImg,
    lang: "PHP, JavaScript, SQL",
    team: "Academic project, BCA",
    role: "Full-stack developer",
    built: "PHP application with MySQL database",
    pts: [
      "Multi-role workflows for Admin, Author and Reader accounts",
      "Live instant article search and category filtering across 6+ beats",
      "Guest reading pass system with 24-hour free article quota",
      "AJAX interactions, rich-text article editor and email workflows",
    ],
    tech: ["PHP", "MySQL", "AJAX", "HTML", "CSS"],
    live: "https://news.amardip.me/",
    code: `${GH}/news-portal`,
  },

  {
    title: "Student Information App",
    tag: "An offline Android app for managing student records.",
    kind: "Android app",
    v: "students",
    lang: "Kotlin",
    team: "Academic practical, CS7035",
    role: "Android developer",
    built: "Native Android app with XML layouts and SQLite",
    pts: [
      "Add, view, update and delete student records",
      "Validated enrolment number, date of birth and contact",
      "Course and semester selection",
      "Offline storage using SQLiteOpenHelper",
    ],
    tech: ["Kotlin", "XML layouts", "SQLite", "Android Studio"],
    live: "",
    code: `${GH}/StudentInformation`,
  },

  {
    title: "YummCart",
    tag: "A food ordering Android app with a clean mobile experience.",
    kind: "Android app",
    v: "food",
    lang: "Java",
    team: "Academic practicals, CS7035",
    role: "Android developer",
    built: "Native Android app with programmatic UI and SQLite",
    pts: [
      "Sign in, registration, food categories and cart",
      "Order confirmation and local database storage",
      "Airplane Mode broadcast receiver",
      "ContentProvider for order data",
    ],
    tech: ["Java", "SQLite", "Android Studio", "ContentProvider"],
    live: "",
    code: `${GH}/YummCart`,
  },

  {
    title: "Music Player",
    tag: "A minimal Android music player with a monochrome interface.",
    kind: "Android app",
    v: "music",
    lang: "Kotlin",
    team: "Personal project",
    role: "Designer & developer",
    built: "Native Android app with a minimal monochrome UI",
    pts: [
      "Minimal interface inspired by Nothing design",
      "Playback controls and now-playing view",
      "Built in Android Studio",
    ],
    tech: ["Kotlin", "Android", "Android Studio"],
    live: "",
    code: GH,
  },
];

/* ================= MARQUEE ================= */

export const MARQUEE = [
  "REACT",
  "NODE.JS",
  "MONGODB",
  "✦",
  "KOTLIN",
  "JETPACK COMPOSE",
  "PHP",
  "✦",
  "JAVA",
  "MYSQL",
  "EXPRESS.JS",
  "✦",
];

/* ================= GITHUB USER ================= */

export const GH_USER = "Amardip0";
