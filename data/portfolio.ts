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
  /** City and country, shown in the Connect card. Optional. */
  location?: string;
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

export type Certification = { name: string; issuer?: string };

export type Experience = {
  company: string;
  role: string;
  /** e.g. "Remote" or "On-site". Optional. */
  location?: string;
  period: string;
  /** Employment type shown under the dates, e.g. "Internship". Optional. */
  type?: string;
  highlights: string[];
  /** Skills shown as chips under the bullets. Optional. */
  skills?: string[];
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
    "I build LLM applications, AI agents and RAG systems in Python, focused on what makes generative AI work in production: retrieval, tool calling, testing and guardrails.",
  quote: "If you have an idea, I can turn it into a working AI product.",
  linkedin: "https://www.linkedin.com/in/hazamliaqat",
  github: "https://github.com/Hazammm",
  location: "Jhelum, Punjab, Pakistan",
  email: "bscsf23m01@gmail.com",
  resumeUrl: "/Hazam_Liaqat_Resume.pdf",
};

export const about: string[] = [
  "I’m an AI engineer who builds LLM applications, AI agents and RAG systems in Python. I turn messy data into clear answers, and I focus on the parts that make generative AI work in production: retrieval, tool calling, testing and guardrails.",
  "I started working as a machine learning engineer after my fourth semester of Computer Science at the University of the Punjab, which gave me strong foundations in problem-solving and software development. My first startup is SYNK AI, an agentic AI workspace designed to replace Slack, Jira, Notion and Toggl, so startups pay for one subscription instead of four. I built its LangGraph agent, which uses tool calling to create tickets, assign work and write docs.",
  "I’m also a Certified Ethical Hacker (CEH), and I love contributing to open source, where my work has been recognised by XERJ. I’m open to AI Engineer and Machine Learning Engineer roles. If you’re building with LLMs or AI agents, let’s connect.",
];

export const focusAreas: FocusArea[] = [
  {
    title: "LLM Agents & RAG",
    description: "Tool-calling agents, RAG pipelines and MCP integrations built with LangGraph and FastAPI, with testing and guardrails.",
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

export const certifications: Certification[] = [
  { name: "Certified Ethical Hacker (CEH)", issuer: "EC-Council" },
  { name: "Model Context Protocol: Advanced Topics" },
  { name: "AI Fluency: Framework & Foundations" },
  { name: "Practical Cloud Computing" },
  { name: "Introduction to Dark Web, Anonymity, and Cryptocurrency" },
];

export const experience: Experience[] = [
  {
    company: "SYNK",
    role: "AI Engineer",
    location: "United States · Remote",
    period: "Sep 2026 – Nov 2026",
    type: "Full-time",
    highlights: [
      "Built the LangGraph agent for SYNK AI, an agentic workspace designed to replace Slack, Jira, Notion and Toggl for startups",
      "Used tool calling so the agent creates tickets, assigns work and writes docs",
      "Worked on AI that generated interactive virtual worlds with avatars and spatial audio",
    ],
    skills: ["Generative AI", "Performance Benchmarking"],
  },
  {
    company: "FlyRank AI",
    role: "Machine Learning Engineer",
    location: "United States · Remote",
    period: "Jun 2026 – Sep 2026",
    type: "Internship",
    highlights: [
      "Developed scalable AI systems using Large Language Models and RAG pipelines for production applications",
      "Designed and integrated RESTful APIs to support dynamic frontend functionality and AI model serving",
      "Debugged and resolved application issues in Linux-based development and deployment environments",
      "Delivered features iteratively within an agile team on a live production application",
    ],
    skills: ["Retrieval-Augmented Generation (RAG)", "Large Language Models (LLM)"],
  },
  {
    company: "chimpgroup",
    role: "Generative AI Engineer",
    period: "Jun 2026",
    type: "Volunteer",
    highlights: [
      "Volunteered as a Gen AI engineer and quality assurance specialist for QDrive, an AI-powered vehicle rental platform",
      "Tested features, reported defects and validated bug fixes",
      "Contributed to AI-powered features that improved reliability, functionality and the overall user experience",
    ],
  },
  {
    company: "IT Pinch",
    role: "CHFI (Computer Hacking Forensic Investigator)",
    location: "Jhelum · On-site",
    period: "Feb 2026 – May 2026",
    highlights: [
      "Assisted in incident response: threat containment, eradication and system recovery",
      "Monitored network traffic with Wireshark and identified anomalous patterns and intrusion attempts",
      "Conducted vulnerability assessments on internal systems and documented findings for remediation",
      "Implemented access control lists (ACLs) and managed user privilege policies",
    ],
    skills: ["Incident Response", "Social Engineering"],
  },
  {
    company: "Fiverr",
    role: "Project Manager",
    period: "Nov 2023 – Apr 2026",
    type: "Freelance",
    highlights: [
      "Managed end-to-end delivery of technical projects, coordinating timelines, requirements and client deliverables",
      "Communicated with international clients to gather specifications and keep every project aligned",
    ],
    skills: ["Project Planning", "Freelancing"],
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
    title: "SYNK AI",
    group: "genai",
    label: "Agentic AI / Startup Workspace",
    started: "2026-10",
    summary:
      "An agentic AI workspace designed to replace Slack, Jira, Notion and Toggl, so startups pay for one subscription instead of four.",
    highlights: [
      "Built the LangGraph agent, which uses tool calling to create tickets, assign work, write docs and search the workspace",
      "Added a confirmation step before the agent edits existing data, using LangGraph interrupts with a field-by-field preview",
      "Enforced one permission function for people and the agent; the agent holds no credentials and gets a 5-minute signed token per turn",
      "Delivered live chat over Socket.IO that re-checks each recipient’s access at publish time, with revocable sessions",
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
      "Automated program repair for Python projects broken by dependency updates, from detection to a documented pull request.",
    highlights: [
      "Scanned requirements.txt, pyproject.toml, setup.cfg, setup.py and Pipfile, then checked metadata and changelogs for breaking updates",
      "Located every affected call with LibCST, tracking imports and aliases while preserving the original formatting",
      "Generated fixes with an LLM, validated syntax and diff size with automatic retries, and opened pull requests",
      "Built a React and Vite dashboard for real-time pipeline monitoring and evaluation tracking",
    ],
    tags: ["Python", "FastAPI", "LibCST", "LLMs", "React", "Vite"],
    repo: "https://github.com/Hazammm/Api-Doctor",
  },
  {
    title: "AI Prompt Optimizer API",
    group: "genai",
    label: "LLM API / Prompt Engineering",
    started: "2026-02",
    summary: "Rough prompt in, sharp prompt out: a REST API that rewrites vague prompts for a chosen goal and explains every change.",
    highlights: [
      "Built a FastAPI service that rewrites prompts for 5 goals: clarity, concise, detailed, coding and creative",
      "Implemented a scoring and rewriting pipeline that rates each prompt before and after and explains every change",
      "Designed a PostgreSQL schema for prompt history, optimisation metrics and user sessions",
      "Ran Hugging Face transformer models locally, so it costs nothing by default and needs no API key",
    ],
    tags: ["Python", "FastAPI", "LLMs", "PostgreSQL", "Hugging Face", "Docker"],
    repo: "https://github.com/Hazammm/AI-prompt-optimizer-api",
  },
  {
    title: "CodeLens Pro",
    group: "genai",
    label: "AI Code Review / Developer Tool",
    started: "2026-05",
    summary:
      "An AI code review platform with instant feedback on bugs, security and performance, plus side-by-side refactors and benchmarks.",
    highlights: [
      "Engineered prompt templates for structured reviews covering security, performance and best practices",
      "Built a Monaco editor with a split diff view and a timeline slider through security, performance and readability refactors",
      "Measured complexity and maintainability locally with radon before any LLM call",
      "Benchmarked original against refactored code in the browser with Pyodide (WebAssembly) and Web Workers",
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
      "A neural network in plain NumPy that trains live in the browser and shows which layer lost the signal when training breaks.",
    highlights: [
      "Implemented the forward pass, backpropagation and gradient descent in NumPy only, running in the browser through Pyodide",
      "Added 5 one-click failure modes: vanishing and exploding gradients, all-zero weights, dying ReLUs and tiny steps",
      "Mapped 10,080 training runs across 224 learning-rate and initialisation mixes to chart where deep networks keep learning",
      "Reached 99.5% accuracy on unseen points separating two spirals with 8 ReLU layers",
    ],
    tags: ["Python", "NumPy", "Deep Learning", "Pyodide", "JavaScript"],
    repo: "https://github.com/Hazammm/Neural-network-from-scratch",
  },
  {
    title: "AuraSMS",
    group: "ml",
    label: "ML-Powered Web App / EdTech",
    started: "2026-05",
    summary:
      "An AI-powered academic companion for students with GPA analytics, course recommendations and a burnout-aware study planner.",
    highlights: [
      "Built a course recommender with TF-IDF and cosine similarity in scikit-learn",
      "Visualised weighted GPA, grade distribution and trends in Chart.js dashboards",
      "Added an adaptive schedule optimiser, deadline alerts, study streaks and weekly reports",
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
    summary: "A decision-tree classifier that identifies iris species from 4 measurements, packaged as a reusable class.",
    highlights: [
      "Encapsulated loading, training, evaluation and prediction in one object-oriented IrisClassifier class",
      "Trained on an 80/20 train-test split and reported accuracy with a full classification report",
    ],
    tags: ["Python", "scikit-learn", "OOP"],
    repo: "https://github.com/Hazammm/IRIS-classifier",
  },
  {
    title: "Smart Parking Monitor",
    group: "vision",
    label: "Computer Vision / RAG Assistant",
    started: "2026-06",
    summary: "An end-to-end AI app that watches a parking lot, tracks occupancy, forecasts demand and answers questions about it.",
    highlights: [
      "Detected cars, trucks and buses with a PyTorch MobileNetV3 SSD and mapped them onto parking slots with OpenCV",
      "Logged every slot change with Pandas and forecast the next 24 hours of occupancy with a random forest",
      "Built a Gemini RAG assistant that answers with the lot’s live numbers and its rules",
      "Shipped a Streamlit dashboard with a fast simulated mode for machines without a GPU",
    ],
    tags: ["Python", "PyTorch", "OpenCV", "scikit-learn", "Pandas", "Gemini", "RAG", "Streamlit"],
    repo: "https://github.com/Hazammm/Automated-Parking-Lot-Monitor",
  },
  {
    title: "Speech Emotion Recognition",
    group: "vision",
    label: "Speech AI / Deep Learning",
    started: "2026-06",
    summary: "Classifies 7 emotions from raw audio with a CNN + BiLSTM hybrid, with a web demo to upload a clip or record your voice.",
    highlights: [
      "Trained on the RAVDESS and TESS speech datasets with 5× augmentation from noise, pitch shifting and time stretching",
      "Engineered 368-dimensional features from MFCCs, chroma, mel spectrograms, zero-crossing rate, RMS and spectral shape",
      "Compared CNN, BiLSTM and CNN + BiLSTM hybrid architectures in PyTorch",
      "Built a Gradio demo and a one-command pipeline from download to evaluation",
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
      "Built interactive Leaflet maps, photo galleries and AJAX search that filters without reloading the page",
      "Created a secure admin CMS for destinations, categories, site content and image uploads",
      "Developed with Laravel 10, PHP 8.3 and MySQL, bundled with Vite and deployed on Railway",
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
      "Built admin login, customer records, standard and luxury cab booking, and hotel packages",
      "Generated billing receipts and persisted records with file handling",
      "Applied object-oriented design with classes, inheritance and static members",
    ],
    tags: ["C++", "OOP", "File Handling"],
    repo: "https://github.com/Hazammm/PakRus-Travels",
  },
  {
    title: "DigClock",
    group: "software",
    label: "Low-Level / 8086 Assembly",
    started: "2026-03",
    summary: "A retro digital clock in 8086 Assembly that draws the system time as large ASCII digits.",
    highlights: [
      "Read the real system time through DOS interrupt INT 21h",
      "Redrew only when the time changed, so the display never flickers",
      "Wrote it in pure 8086 Assembly with no libraries, running in emu8086",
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
    group: "genai",
    label: "Generative AI / QA Testing",
    started: "2026-06",
    summary:
      "An AI-powered vehicle rental platform with search, reservations and customer-facing workflows, built with chimpgroup.",
    highlights: [
      "Volunteered as a Gen AI engineer and QA specialist, contributing to the platform’s AI-powered features",
      "Performed functional, regression and integration testing to validate features and identify defects",
      "Tested AI-driven functionality, evaluating behaviour, accuracy and edge cases across the platform",
      "Reported defects and validated bug fixes with the engineering team to improve reliability",
    ],
    tags: ["Generative AI", "QA Testing", "Regression Testing", "Integration Testing", "AI Evaluation"],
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
      "AI Agents",
      "Tool Calling",
      "MCP (Model Context Protocol)",
      "Generative AI",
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
      "Social Engineering",
      "Ethical Hacking",
    ],
  },
  {
    title: "Databases",
    skills: ["MySQL", "PostgreSQL", "Oracle", "SQLite", "Prisma"],
  },
  {
    title: "DevOps & Tools",
    skills: ["Git", "GitHub", "Docker", "Linux (Ubuntu/Debian)", "Bash Scripting", "Performance Benchmarking", "Vercel"],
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
    detail: "Built SYNK AI, my first startup’s agentic workspace, from first commit to release between October and December 2026.",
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
