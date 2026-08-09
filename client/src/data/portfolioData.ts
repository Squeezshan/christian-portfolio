export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  features: string[];
  challenges: string[];
  solutions: string[];
  github: string;
  live: string;
  featured: boolean;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  location: string;
  type: string;
  description: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const NAV_ITEMS = ["Home", "Projects", "About", "Skills", "Contact"];

export const PROJECTS: Project[] = [
  {
    id: "stay-hydrated",
    title: "Stay Hydrated Baby — Hydration Tracker & AI Chatbot",
    shortDescription: "Modern hydration tracker backed by Supabase with passwordless name sessions, daily analytics, and an integrated Groq AI chatbot.",
    fullDescription: "Stay Hydrated Baby is a responsive web application designed for tracking daily water and beverage consumption. It features passwordless name-based sessions backed by Supabase, custom goal calculations, streak tracking, historical analytics, and an integrated AI chatbot powered by the Groq API to provide personalized hydration advice and wellness tips.",
    tags: ["JavaScript", "HTML5", "CSS3", "Supabase", "Groq API", "AI Chatbot"],
    features: [
      "Integrated Groq AI Chatbot providing real-time personalized hydration tips and wellness advice",
      "Passwordless name-based session management connecting seamlessly to Supabase",
      "Dynamic daily hydration logging with custom beverage types and container sizes",
      "Automated daily reset and historical streak tracking calculated from database logs"
    ],
    challenges: [
      "Integrating low-latency LLM responses from Groq API directly into a lightweight frontend application",
      "Managing robust relational state across daily logs, individual water entries, and achievements"
    ],
    solutions: [
      "Implemented asynchronous API fetching with robust error handling for real-time Groq chatbot interactions",
      "Engineered a name-lookup session flow stored in sessionStorage linked to PostgreSQL tables"
    ],
    github: "https://github.com/Squeezshan",
    live: "",
    featured: true
  },
  {
    id: "ricesight",
    title: "RiceSight — Rice Leaf Disease Classifier",
    shortDescription: "Progressive Web App (PWA ) that classifies rice leaf diseases using a Roboflow deep learning model and a Flask backend.",
    fullDescription: "RiceSight is a web-based Progressive Web App (PWA) designed to assist farmers and agronomists by classifying rice leaf diseases from uploaded or captured images. It utilizes a Roboflow-trained deep learning model across 5 disease classes, coupled with an integrated real-time camera interface and image validation logic.",
    tags: ["Python", "Flask", "TensorFlow", "JavaScript", "HTML/CSS", "PWA"],
    features: [
      "Classifies rice leaf diseases across 5 distinct disease categories using deep learning",
      "Real-time camera interface with image capture and instant validation logic",
      "Progressive Web App (PWA) support for seamless mobile and desktop usage",
      "Flask backend API handling image preprocessing and model inference"
    ],
    challenges: [
      "Optimizing image upload and real-time capture performance across mobile browsers",
      "Ensuring high inference accuracy with deep learning models in field conditions"
    ],
    solutions: [
      "Integrated lightweight client-side image validation and compression before server submission",
      "Deployed a robust Flask backend combined with a responsive JavaScript/HTML/CSS frontend"
    ],
    github: "https://github.com/Squeezshan",
    live: "",
    featured: true
  },
  {
    id: "essaylens",
    title: "EssayLens — AI-Powered Essay Reviewer",
    shortDescription: "Flask web application that scans and evaluates student essays using Tesseract OCR and custom scoring criteria.",
    fullDescription: "EssayLens is an AI-powered essay reviewing platform that scans and analyzes handwritten or printed student essays using Tesseract OCR for text extraction. It features a custom rule-based scoring engine that evaluates essays across 5 key criteria: length, structure, vocabulary, coherence, and sentence variety, providing actionable improvement recommendations.",
    tags: ["Python", "Flask", "Tesseract OCR", "AI/ML", "JavaScript", "TailwindCSS"],
    features: [
      "Tesseract OCR integration for scanning and extracting text from student essays",
      "Custom rule-based scoring engine evaluating 5 criteria: length, structure, vocabulary, coherence, and sentence variety",
      "Comprehensive results dashboard displaying scores out of 100 and grade breakdowns",
      "Actionable AI-driven improvement recommendations for students and educators"
    ],
    challenges: [
      "Accurately extracting text from varied essay formats and scanned documents using OCR",
      "Designing a fair multi-criteria scoring algorithm that reliably reflects essay quality"
    ],
    solutions: [
      "Implemented pre-processing filters for Tesseract OCR to enhance text extraction clarity",
      "Engineered a modular evaluation pipeline calculating weighted scores across all 5 criteria"
    ],
    github: "https://github.com/Squeezshan",
    live: "",
    featured: true
  }
];

export const EXPERIENCES: Experience[] = [];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "HTML", "CSS"]
  },
  {
    title: "Frameworks & Libraries",
    skills: ["Flask", "TensorFlow", "Keras", "TailwindCSS"]
  },
  {
    title: "Databases & AI/ML",
    skills: ["Supabase", "PostgreSQL", "Groq API", "Roboflow", "LLM APIs", "Deep Learning"]
  },
  {
    title: "Tools & Core Concepts",
    skills: ["Git", "GitHub", "VS Code", "REST APIs", "Data Structures", "OOP", "Debugging"]
  }
];

export const SOCIAL_LINKS = {
  github: "https://github.com/Squeezshan",
  linkedin: "https://www.linkedin.com/in/sarmiento-christian-0-3874a6413/",
  email: "mailto:ychansarmiento@gmail.com",
};