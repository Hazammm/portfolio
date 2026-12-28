/**
 * All of the site’s content lives in this file.
 * Edit the values below and the whole site updates; no component changes needed.
 */

export type Link = { label: string; href: string };

export type Profile = {
  name: string;
  /** Rotating titles shown under the name in the hero. */
  roles: string[];
  headline: string;
  quote: string;
  linkedin: string;
  github: string;
  /** Optional. Shown in the Connect card and Contact section when set. */
  email?: string;
  /** Optional. Path to a PDF in /public (e.g. "/resume.pdf"). Adds a "Download CV" button. */
  resumeUrl?: string;
};

export type FocusArea = { title: string; description: string };

export type Education = {
  degree: string;
  school: string;
  period: string;
  details?: string[];
};

export type Certification = { name: string; issuer: string };

export type Experience = {
  company: string;
  role: string;
  /** e.g. "Remote" or "On-site". Optional. */
  location?: string;
  period: string;
  /** Employment type shown under the dates, e.g. "Internship". Optional. */
  type?: string;
  highlights: string[];
};

export type ProjectGroup = "genai" | "ml" | "vision" | "software";

export type Project = {
  title: string;
  group: ProjectGroup;
  /** Short category line shown under the title. */
  label: string;
  /** Month the project started, as YYYY-MM. Optional. */
  started?: string;
  summary: string;
  highlights: string[];
  tags: string[];
  /** GitHub repository. Optional for private or client work. */
  repo?: string;
  demo?: string;
};

export type SkillCategory = { title: string; skills: string[] };

/** A "Core Proficiencies" bar. `level` is a self-assessed 0–100 score. */
export type Proficiency = { label: string; level: number; color: string };

export type Achievement = { title: string; detail: string; href?: string };

export const profile: Profile = {
  name: "Hazam Liaqat",
  roles: ["AI Engineer", "Machine Learning Engineer", "Certified Ethical Hacker"],
  headline:
    "I build custom machine learning models and AI-powered products that work on real, messy data and can actually be deployed.",
  quote: "If you have an idea, I can turn it into a working AI product.",
  linkedin: "https://www.linkedin.com/in/hazamliaqat",
  github: "https://github.com/Hazammm",
  email: "bscsf23m01@gmail.com",
  resumeUrl: "/Hazam_Liaqat_Resume.pdf",
};

export const about: string[] = [
  "I’m an AI engineer and Computer Science student at the University of the Punjab. I build clean, reliable and scalable AI systems that solve real-world problems, and I care about the whole path from raw data to something people can use, not only the model in the middle.",
  "At FlyRank AI I built LLM and RAG systems, and the APIs that serve them, on a live production application. In my own work I build LLM agents and developer tools: an AI teammate that acts inside a team workspace under the same permissions as people, a pipeline that repairs code broken by dependency updates, and an API that turns rough prompts into sharp ones.",
  "I’m also a Certified Ethical Hacker (CEH). At IT Pinch I worked on incident response, network traffic analysis and vulnerability assessments, so security is part of how I design every system. I’m open to freelance projects and new roles.",
];

export const focusAreas: FocusArea[] = [
  {
    title: "LLM Agents & RAG",
    description: "Tool-calling agents, RAG pipelines and LLM-powered developer tools built with LangGraph, FastAPI and Gemini.",
  },
  {
    title: "Machine & Deep Learning",
    description: "Custom models for vision, speech and tabular data in PyTorch and scikit-learn, with honest evaluation.",
  },
  {
    title: "Cybersecurity",
    description: "Incident response, vulnerability assessment and network traffic analysis with Kali Linux, Wireshark and Nmap.",
  },
  {
    title: "APIs & Deployment",
    description: "RESTful APIs with FastAPI, containerised with Docker and run on Linux in production.",
  },
];

/** Shown in the About section, newest first. `details` are joined with a middle dot. */
export const education: Education[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "University of the Punjab",
    period: "2023 – Present",
    details: ["GPA: 3.63 / 4.0"],
  },
  {
    degree: "Intermediate in Computer Science",
    school: "Punjab College",
    period: "2021 – 2023",
    details: ["Batch Topper"],
  },
];

export const certifications: Certification[] = [{ name: "Certified Ethical Hacker (CEH)", issuer: "EC-Council" }];

export const experience: Experience[] = [
  {
    company: "FlyRank AI",
    role: "Machine Learning Engineer (Internship)",
    location: "Remote",
    period: "Jun 2026 – Sep 2026",
    type: "Internship",
    highlights: [
      "Developed scalable AI systems using Large Language Models and RAG pipelines for production applications",
      "Designed and integrated RESTful APIs to support dynamic frontend functionality and AI model serving",
      "Debugged and resolved application issues in Linux-based development and deployment environments",
      "Delivered features iteratively within an agile team on a live production application",
    ],
  },
  {
    company: "IT Pinch",
    role: "CHFI (Computer Hacking Forensic Investigator)",
    location: "On-site",
    period: "Mar 2026 – May 2026",
    highlights: [
      "Assisted in incident response: threat containment, eradication and system recovery",
      "Monitored network traffic with Wireshark and identified anomalous patterns and intrusion attempts",
      "Conducted vulnerability assessments on internal systems and documented findings for remediation",
      "Implemented access control lists (ACLs) and managed user privilege policies",
    ],
  },
  {
    company: "Fiverr",
    role: "Project Manager (Freelance)",
    period: "Nov 2023 – Apr 2026",
    type: "Freelance",
    highlights: [
      "Managed end-to-end delivery of technical projects, coordinating timelines, requirements and client deliverables",
      "Communicated with international clients to gather specifications and keep every project aligned",
    ],
  },
];

export const projectGroups: { id: ProjectGroup; title: string }[] = [
  { id: "genai", title: "Generative AI" },
  { id: "ml", title: "Machine Learning" },
  { id: "vision", title: "Computer Vision & Speech" },
  { id: "software", title: "Software Engineering" },
];

export const projects: Project[] = [
  {
    title: "Synk",
    group: "genai",
    label: "Agentic AI / Team Workspace",
    started: "2026-10",
    summary:
      "A team workspace where an AI agent does the work instead of describing it. Chat, issue tracking, docs and time tracking share one Next.js backend and one data model.",
    highlights: [
      "Synk AI creates and finds tickets, writes docs and searches the workspace through 5 tools, and asks for confirmation before it changes existing data",
      "One permission function checks people and the agent alike; the agent holds no credentials and gets a short-lived signed token for one user each turn",
      "Live chat over Socket.IO re-checks every recipient’s access at publish time, and every session is revocable",
      "Agent service built with LangGraph and FastAPI in Docker, calling Gemini through LangChain",
    ],
    tags: ["Next.js", "TypeScript", "Python", "LangGraph", "FastAPI", "Gemini", "PostgreSQL", "Prisma", "Socket.IO", "Docker"],
    repo: "https://github.com/Hazammm/SYNK",
  },
  {
    title: "APIDoctor",
    group: "genai",
    label: "LLM Tooling / Program Repair",
    started: "2026-08",
    summary:
      "Automated repair for Python projects broken by dependency updates. It finds breaking API changes, locates the affected code and opens a pull request with a validated fix.",
    highlights: [
      "Reads requirements.txt, pyproject.toml, setup.cfg, setup.py and Pipfile, then checks package metadata and changelogs for breaking updates",
      "Tracks imports and aliases with LibCST to pinpoint the exact lines that use a changed API, keeping the original formatting",
      "Generates patches with an LLM, checks syntax and diff size with automatic retries, then opens a documented pull request",
      "React and Vite dashboard for real-time pipeline monitoring and evaluation tracking",
    ],
    tags: ["Python", "FastAPI", "LibCST", "LLMs", "React", "Vite"],
    repo: "https://github.com/Hazammm/Api-Doctor",
  },
  {
    title: "AI Prompt Optimizer API",
    group: "genai",
    label: "LLM API / Prompt Engineering",
    started: "2026-02",
    summary: "Rough prompt in, sharp prompt out. An API that rewrites vague prompts for the goal you choose and explains every change it makes.",
    highlights: [
      "5 goals to optimise for: clarity, concise, detailed, coding and creative",
      "Scores each prompt before and after, and lists every change with the reason it helps",
      "Keeps a private history of results in PostgreSQL and runs at no cost by default, without an API key",
    ],
    tags: ["Python", "FastAPI", "LLMs", "PostgreSQL", "Hugging Face", "Docker"],
    repo: "https://github.com/Hazammm/AI-prompt-optimizer-api",
  },
  {
    title: "CodeLens Pro",
    group: "genai",
    label: "AI Code Review / Developer Tool",
    started: "2026-05",
    summary: "A code review and benchmarking workspace that turns static analysis and LLM refactoring into an interactive, visual flow.",
    highlights: [
      "Monaco editor with a split diff view and a timeline slider that steps through security, performance and readability refactors",
      "Measures lines of code, complexity rank and maintainability locally with radon before any LLM call",
      "Benchmarks original against refactored code in the browser: Python on Pyodide (WebAssembly), JavaScript in Web Workers",
      "Streams answers over Server-Sent Events and sanitises rendered Markdown with DOMPurify",
    ],
    tags: ["Python", "Flask", "LLMs", "JavaScript", "Monaco Editor", "Pyodide"],
    repo: "https://github.com/Hazammm/Ai-code-reviewer",
  },
  {
    title: "Neural Network From Scratch",
    group: "ml",
    label: "Deep Learning / Interactive Lab",
    started: "2026-12",
    summary:
      "A neural network written in plain NumPy that trains live in the browser. Change one setting and it stops learning, and the page shows which layer lost the signal and why.",
    highlights: [
      "Forward pass, backpropagation and gradient descent in NumPy only, running in the browser through Pyodide",
      "5 one-click ways to break training: vanishing and exploding gradients, all-zero weights, dying ReLUs and steps that are too small",
      "Mapped 10,080 training runs across 224 mixes of learning rate and starting weights to show where deep networks keep learning",
      "8 ReLU layers separate two spirals with 99.5% accuracy on points they have never seen",
    ],
    tags: ["Python", "NumPy", "Deep Learning", "Pyodide", "JavaScript"],
    repo: "https://github.com/Hazammm/Neural-network-from-scratch",
  },
  {
    title: "AuraSMS",
    group: "ml",
    label: "ML-Powered Web App / EdTech",
    started: "2026-05",
    summary: "An AI-powered academic companion for students: GPA analytics, course recommendations and a burnout-aware study planner in one dashboard.",
    highlights: [
      "Course recommender built on TF-IDF and cosine similarity with scikit-learn",
      "Weighted GPA, grade distribution and trend analysis in Chart.js dashboards",
      "Adaptive schedule optimiser, deadline alerts, study streaks and weekly performance reports",
      "Selected by XERJ for its public Corpus Hub in November 2026",
    ],
    tags: ["Python", "FastAPI", "scikit-learn", "SQLite", "JavaScript", "Chart.js"],
    repo: "https://github.com/Hazammm/SMS",
  },
  {
    title: "IRIS Classifier",
    group: "ml",
    label: "Classic ML / Classification",
    started: "2026-08",
    summary: "A decision tree that classifies iris flowers by species from 4 measurements, written as a reusable object-oriented class.",
    highlights: [
      "Wraps loading, training, evaluation and prediction in one IrisClassifier class",
      "80/20 train-test split, scored with accuracy and a full classification report",
    ],
    tags: ["Python", "scikit-learn", "OOP"],
    repo: "https://github.com/Hazammm/IRIS-classifier",
  },
  {
    title: "Smart Parking Monitor",
    group: "vision",
    label: "Computer Vision / RAG Assistant",
    started: "2026-06",
    summary: "An end-to-end AI app that watches a parking lot, tracks which spaces are taken, forecasts demand and answers questions about it.",
    highlights: [
      "Detects cars, trucks and buses with a pre-trained PyTorch MobileNetV3 SSD and maps them onto parking slots with OpenCV",
      "Logs every slot change with Pandas and NumPy, and forecasts the next 24 hours of occupancy with a scikit-learn random forest",
      "RAG chatbot on Gemini that answers with the lot’s live numbers and its rules",
      "Streamlit dashboard with a fast simulated mode for machines without a GPU",
    ],
    tags: ["Python", "PyTorch", "OpenCV", "scikit-learn", "Pandas", "Gemini", "RAG", "Streamlit"],
    repo: "https://github.com/Hazammm/Automated-Parking-Lot-Monitor",
  },
  {
    title: "Speech Emotion Recognition",
    group: "vision",
    label: "Speech AI / Deep Learning",
    started: "2026-06",
    summary: "Classifies 7 emotions from raw audio with a CNN + BiLSTM hybrid, with a web demo where you upload a clip or record your voice.",
    highlights: [
      "368-dimensional features: MFCCs, chroma, mel spectrogram, zero-crossing rate, RMS, spectral centroid and rolloff",
      "5× more training data through noise injection, pitch shifting and time stretching",
      "Compares 3 architectures: CNN, BiLSTM and a CNN + BiLSTM hybrid",
      "Gradio demo and a one-command pipeline from download to evaluation",
    ],
    tags: ["Python", "PyTorch", "Deep Learning", "Librosa", "Gradio"],
    repo: "https://github.com/Hazammm/Speech-emotion-recognition",
  },
  {
    title: "WanderLust Guides",
    group: "software",
    label: "Full-Stack Web / Travel",
    started: "2026-04",
    summary: "A full-stack travel guide platform with curated destinations, interactive maps, culinary guides and instant search.",
    highlights: [
      "Leaflet maps, photo galleries and AJAX search that filters without reloading the page",
      "Secure admin CMS for destinations, categories, site content and image uploads",
      "Built with Laravel 10, PHP 8.3 and MySQL, bundled with Vite and deployed on Railway",
    ],
    tags: ["Laravel", "PHP", "MySQL", "JavaScript", "Vite", "Leaflet"],
    repo: "https://github.com/Hazammm/WanderLust",
  },
  {
    title: "PakRus Travels",
    group: "software",
    label: "C++ / Console Application",
    started: "2026-04",
    summary: "A console travel agency system in C++ for managing customers, hotel bookings, cab hire and billing.",
    highlights: [
      "Admin login, customer records, standard and luxury cab booking, and hotel packages",
      "Generates billing receipts and stores records with file handling",
      "Object-oriented design with classes, inheritance and static members",
    ],
    tags: ["C++", "OOP", "File Handling"],
    repo: "https://github.com/Hazammm/PakRus-Travels",
  },
  {
    title: "DigClock",
    group: "software",
    label: "Low-Level / 8086 Assembly",
    started: "2026-03",
    summary: "A retro digital clock in 8086 Assembly that reads the system time and draws minutes and seconds as large ASCII digits.",
    highlights: [
      "Reads the real system time through DOS interrupt INT 21h",
      "Redraws only when the time changes, so the display never flickers",
      "Pure 8086 Assembly with no libraries, running in emu8086",
    ],
    tags: ["8086 Assembly", "emu8086"],
    repo: "https://github.com/Hazammm/DigitalClock",
  },
  {
    title: "FlyRank Search Intelligence",
    group: "ml",
    label: "Search Ranking / ML Pipeline",
    started: "2026-08",
    summary:
      "Applied ML work from FlyRank’s search intelligence track: what makes content rank and get discovered on Google Search.",
    highlights: [
      "Framed a search-ranking question as an ML task with a written research question and a data contract",
      "Explored an anonymised slice of real FlyRank search data in Python on Google Colab",
      "Built and scored a baseline model, then tied the weekly work together in a capstone notebook",
    ],
    tags: ["Python", "Pandas", "Jupyter", "Google Colab"],
    repo: "https://github.com/Hazammm/flyrank-ml-internship",
  },
  {
    title: "QDrive",
    group: "software",
    label: "AI Platform / QA Testing",
    summary: "An AI-powered vehicle rental platform with search, reservations and customer-facing workflows.",
    highlights: [
      "Performed functional, regression and integration testing to validate features and identify defects",
      "Tested AI-driven functionality, evaluating behaviour, accuracy and edge cases across the platform",
      "Collaborated with engineering teams to debug issues, validate releases and improve reliability",
    ],
    tags: ["QA Testing", "Regression Testing", "Integration Testing", "AI Evaluation", "Web Applications"],
  },
  {
    title: "Portfolio Website",
    group: "software",
    label: "Web / Personal Site",
    started: "2026-12",
    summary: "This site: a fast, accessible portfolio built with the Next.js App Router and deployed on Vercel.",
    highlights: [
      "Built with Next.js 16, React 19, TypeScript and Tailwind CSS v4, prerendered as static pages",
      "Keeps all content in one typed data file, with project filters that sync to shareable URLs",
      "Supports light and dark themes, keyboard navigation and reduced-motion preferences",
      "Ships SEO metadata and a generated social preview image, deployed on every push to main",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    demo: "https://hazamliaqat-portfolio.vercel.app",
  },
];

export const proficiencies: Proficiency[] = [
  { label: "Python", level: 90, color: "#3776ab" },
  { label: "Machine Learning", level: 85, color: "#06b6d4" },
  { label: "LLMs & RAG", level: 85, color: "#8b5cf6" },
  { label: "Deep Learning", level: 80, color: "#ee4c2c" },
  { label: "FastAPI & REST APIs", level: 80, color: "#009688" },
  { label: "Cybersecurity", level: 75, color: "#22c55e" },
  { label: "SQL & Databases", level: 75, color: "#f59e0b" },
  { label: "Docker & Linux", level: 70, color: "#2496ed" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming & Backend",
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "C++", "FastAPI", "Flask", "RESTful APIs", "Node.js"],
  },
  {
    title: "AI / Machine Learning",
    skills: [
      "LLMs",
      "RAG",
      "LangGraph",
      "LangChain",
      "NLP",
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "Hugging Face",
      "Pandas",
      "NumPy",
      "OpenCV",
      "Computer Vision",
      "Speech AI",
    ],
  },
  {
    title: "Cybersecurity",
    skills: [
      "Kali Linux",
      "Wireshark",
      "Nmap",
      "Incident Response",
      "Vulnerability Assessment",
      "Network Traffic Analysis",
      "Access Control (ACLs)",
      "Ethical Hacking",
    ],
  },
  {
    title: "Databases",
    skills: ["MySQL", "PostgreSQL", "Oracle", "SQLite", "Prisma"],
  },
  {
    title: "DevOps & Tools",
    skills: ["Git", "GitHub", "Docker", "Linux (Ubuntu/Debian)", "Bash Scripting", "Vercel"],
  },
  {
    title: "Web & Frameworks",
    skills: ["Next.js", "React", "Tailwind CSS", "Laravel", "Streamlit", "Gradio", "Socket.IO", "Vite"],
  },
];

export const achievements: Achievement[] = [
  {
    title: "Open-Source Work Selected by XERJ",
    detail:
      "AuraSMS was picked for XERJ’s public Corpus Hub in November 2026, an index of working code that AI coding agents check as a worked reference.",
    href: "https://github.com/Hazammm/SMS",
  },
  {
    title: "1,199 Commits in 10 Weeks",
    detail: "Built Synk, a full team workspace with an AI agent, from first commit to release between October and December 2026.",
    href: "https://github.com/Hazammm/SYNK",
  },
  {
    title: "10,080 Training Runs, Mapped",
    detail: "Measured where deep networks keep learning across depths, activations and settings, and turned the results into an in-browser lab.",
    href: "https://github.com/Hazammm/Neural-network-from-scratch",
  },
];

/** Commits across the public project repositories in 2026 (from their git history). */
export const commitsThisYear = "1,400+";
