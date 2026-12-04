export type SectorId = 'earth' | 'nebula' | 'saturn' | 'mars' | 'comms';

export interface SectorMeta {
  index: number;
  code: string;
  label: string;
  telemetry: string;
  progress: number;
  anchorId: SectorId;
  coordinate: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  year: string;
  problem: string;
  solution: string;
  impact: string;
  tags: string[];
  visual: 'waveform' | 'route' | 'sphere' | 'chart';
  status: string;
  githubUrl: string | null;
}

export interface CapabilityItem {
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  stack: string[];
}

export interface KpiMetric {
  value: string;
  label: string;
  note?: string;
}

export interface LogEntry {
  id: string;
  category: 'experience' | 'education' | 'certifications';
  period: string;
  org: string;
  role: string;
  mode?: string;
  summary: string;
  tags: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SECTORS: SectorMeta[] = [
  {
    index: 0,
    code: '01',
    label: 'EARTH',
    telemetry: 'SECTOR 01 // LEO 408 KM',
    progress: 0.0,
    anchorId: 'earth',
    coordinate: '28.6139° N · 77.2090° E',
  },
  {
    index: 1,
    code: '02',
    label: 'NEBULA',
    telemetry: 'SECTOR 02 // ORION DRIFT',
    progress: 0.25,
    anchorId: 'nebula',
    coordinate: 'CAPABILITIES // TELEMETRY',
  },
  {
    index: 2,
    code: '03',
    label: 'SATURN',
    telemetry: 'SECTOR 03 // RING PLANE 26.7°',
    progress: 0.5,
    anchorId: 'saturn',
    coordinate: 'SELECTED WORK // 4 PAYLOADS',
  },
  {
    index: 3,
    code: '04',
    label: 'MARS',
    telemetry: 'SECTOR 04 // TRANSFER ORBIT',
    progress: 0.74,
    anchorId: 'mars',
    coordinate: 'FLIGHT LOG // STACK MATRIX',
  },
  {
    index: 4,
    code: '05',
    label: 'COMMS',
    telemetry: 'SECTOR 05 // EVENT HORIZON',
    progress: 0.94,
    anchorId: 'comms',
    coordinate: 'SIGNAL // DIRECT UPLINK',
  },
];

export const PROFILE = {
  monogram: 'HS',
  name: 'Himansh Sharma',
  role: 'Full-Stack & AI Developer',
  status: 'AVAILABLE',
  heroBio:
    'I build practical digital products combining full-stack systems, computer vision pipelines, and applied LLM engineering—shaped until they feel clear, fast, and reliable.',
  aboutBio:
    'My work spans applied AI/ML pipelines, YOLOv8 model optimization, conversational LLM systems, full-stack FastAPI/React applications, and high-retention media leadership.',
  resumeUrl: '/Resume.pdf',
  email: 'himanshsharma046@gmail.com',
  phone: '+91 7678609018',
  whatsappUrl:
    'https://wa.me/917678609018?text=Hi%20Himansh%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
  githubUrl: 'https://github.com/himanshsharmaa',
  linkedinUrl: 'https://linkedin.com/in/himanshsharmaa',
} as const;

export const KPI_METRICS: KpiMetric[] = [
  {
    value: '20%',
    label: 'YOLOV8 LATENCY REDUCTION',
    note: 'Astor AI computer vision pipeline',
  },
  {
    value: '<200ms',
    label: 'AURA VOICE LATENCY',
    note: 'Whisper + Llama 2 + Edge-TTS loop',
  },
  {
    value: '35%',
    label: 'SIMULATED QUERY SPEEDUP',
    note: 'IBM Granite RAG agent (simulated)',
  },
  {
    value: '70%',
    label: 'EXAMIFY ADMIN EFFICIENCY',
    note: 'Automated evaluation workflows',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    code: '01',
    title: 'AI & Computer Vision',
    subtitle: '// YOLOv8 & OpenCV',
    summary:
      'Real-time object detection, facial emotion recognition, and model inference optimization across edge and backend environments.',
    stack: ['YOLOv8', 'OpenCV', 'DeepFace', 'Python'],
  },
  {
    code: '02',
    title: 'LLMs, RAG & Audit Agents',
    subtitle: '// Llama 2 & IBM Granite',
    summary:
      'Conversational retrieval workflows, voice-enabled multimodal assistants, and autonomous database/schema compliance verification agents.',
    stack: ['Llama 2', 'IBM Granite', 'DistilBERT', 'LangChain'],
  },
  {
    code: '03',
    title: 'Full-Stack Web Systems',
    subtitle: '// FastAPI, React & SQL',
    summary:
      'Clean REST architectures pairing Python and PHP backends with structured relational storage in SQLite and MySQL.',
    stack: ['React', 'FastAPI', 'PHP', 'MySQL', 'SQLite'],
  },
  {
    code: '04',
    title: 'Media Strategy & 3D WebGL',
    subtitle: '// IKGPTU & Three.js',
    summary:
      'Technical campaign production and interactive WebGL interfaces with custom GLSL shaders and disciplined typography.',
    stack: ['Three.js', 'GLSL', 'Lenis', 'Motion Media'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aura',
    name: 'AURA',
    tagline: 'VOICE MULTIMODAL COMPANION',
    year: '2026',
    problem: 'Conventional desktop assistants respond mechanically with high turn latency.',
    solution:
      'Integrated Whisper speech recognition, Llama 2 reasoning, Edge-TTS synthesis, and OpenCV + DeepFace emotion cues.',
    impact: 'Sub-200ms response pipeline with conversational tone awareness.',
    tags: ['PYTHON', 'WHISPER', 'LLAMA 2', 'DEEPFACE'],
    visual: 'waveform',
    status: 'PRIVATE REPO',
    githubUrl: null,
  },
  {
    id: 'ghost-audit',
    name: 'GHOST AUDIT AGENT',
    tagline: 'AUTONOMOUS COMPLIANCE AGENT',
    year: '2026',
    problem: 'Manual post-deletion privacy verification across logs and schemas misses silent retention gaps.',
    solution:
      'Engineered an autonomous Python compliance agent performing automated SQLite schema parsing and log auditing via Pandas.',
    impact: "Orchestrate'26 National Competitor autonomous verification system.",
    tags: ['PYTHON', 'SQLITE', 'PANDAS', 'AUDIT LOGS'],
    visual: 'route',
    status: "ORCHESTRATE'26",
    githubUrl: null,
  },
  {
    id: 'sentiment-ai',
    name: 'SENTIMENTAI',
    tagline: 'DUAL NLP ANALYTICS PLATFORM',
    year: '2025',
    problem: 'Single-stage sentiment heuristics fail on sarcasm while heavy transformers add cold overhead.',
    solution:
      'Built a FastAPI + JavaScript web platform executing DistilBERT deep classification alongside VADER lexicon scoring stored in SQLite.',
    impact: 'Real-time dual NLP telemetry dashboard with public source code.',
    tags: ['PYTHON', 'FASTAPI', 'DISTILBERT', 'VADER'],
    visual: 'sphere',
    status: 'GITHUB REPO',
    githubUrl: 'https://github.com/himanshsharmaa/SentimentAI',
  },
  {
    id: 'examify',
    name: 'EXAMIFY',
    tagline: '70% ADMIN EFFICIENCY',
    year: '2025',
    problem: 'Manual classroom test scheduling and grading slow down academic coordination.',
    solution:
      'Developed an RBAC online examination portal using PHP, MySQL, JavaScript, and Tailwind CSS with automated scoring workflows.',
    impact: '+70% increase in administrative efficiency for class exams and grading.',
    tags: ['PHP', 'MYSQL', 'JAVASCRIPT', 'TAILWIND'],
    visual: 'chart',
    status: 'GITHUB REPO',
    githubUrl: 'https://github.com/himanshsharmaa/Examify?tab=readme-ov-file#-examify',
  },
];

export const FLIGHT_LOG: LogEntry[] = [
  {
    id: 'astor-ai',
    category: 'experience',
    period: 'FEB 2026 — JUL 2026',
    org: 'Astor AI',
    role: 'AI Software Intern',
    mode: 'HYBRID',
    summary:
      'Engineered real-time computer vision detection workflows and fine-tuned YOLOv8 traffic vulnerability models, reducing inference latency by 20%.',
    tags: ['YOLOV8', 'OPENCV', 'PYTHON'],
  },
  {
    id: 'keplor-tech',
    category: 'experience',
    period: 'AUG 2025 — JAN 2026',
    org: 'Keplor Tech',
    role: 'Founder / Software Lead',
    mode: 'REMOTE',
    summary:
      'Directed product engineering and rapid AI prototyping—shipping modular full-stack tools with strict attention to clarity and reliability.',
    tags: ['REACT', 'FASTAPI', 'AI SYSTEMS'],
  },
  {
    id: 'gfg-ikgptu',
    category: 'experience',
    period: 'MAY 2025 — MAY 2026',
    org: 'GeeksforGeeks Student Chapter (IKGPTU)',
    role: 'Media Team Head',
    mode: 'CAMPUS',
    summary:
      'Led visual campaigns and event outreach across 3 campus hackathons—scaling organic engagement by 45% and supporting 500+ registrations.',
    tags: ['MEDIA LEAD', '45% ENGAGEMENT', '500+ REG'],
  },
  {
    id: 'ibm-edunet',
    category: 'experience',
    period: 'JUL 2025 — AUG 2025',
    org: 'IBM / Edunet Foundation',
    role: 'AI & Cloud Intern',
    mode: 'VIRTUAL',
    summary:
      'Architected a conversational agent powered by IBM Granite, reducing query resolution time by 35% in simulated evaluation runs.',
    tags: ['IBM GRANITE', 'RAG', 'CLOUD'],
  },
  {
    id: 'btech-ptu',
    category: 'education',
    period: '2024 — EXPECTED JUN 2027',
    org: 'Punjab Technical University (Main Campus)',
    role: 'B.Tech in Computer Science & Engineering',
    summary:
      'Focused on distributed systems, algorithms, relational databases, and applied machine learning engineering.',
    tags: ['B.TECH CSE', 'IKGPTU'],
  },
  {
    id: 'diploma-gpn',
    category: 'education',
    period: '2021 — 2024',
    org: 'Government Polytechnic, Nilokheri',
    role: 'Diploma in Computer Science & Engineering',
    summary:
      'Built strong foundations in systems programming (C, Python), full-stack web workflows (PHP, JS), and SQL architecture.',
    tags: ['DIPLOMA CSE', 'FOUNDATIONS'],
  },
  {
    id: 'cert-orchestrate',
    category: 'certifications',
    period: 'OCT 2026',
    org: "Orchestrate'26",
    role: 'National Competitor — Autonomous Compliance Track',
    summary:
      'Built and presented Ghost Data Deletion Audit Agent for automated privacy deletion verification across SQLite schemas and logs.',
    tags: ['NATIONAL TRACK', 'AGENTIC AI'],
  },
  {
    id: 'cert-ibm-ai',
    category: 'certifications',
    period: 'JUL 2025',
    org: 'IBM SkillsBuild / AI',
    role: 'GenAI, RAG, LangChain & LLMs',
    summary:
      'Verified training covering prompt engineering, retrieval-augmented generation pipelines, and LLM orchestration.',
    tags: ['GENAI', 'RAG', 'LANGCHAIN'],
  },
  {
    id: 'cert-ibm-cloud',
    category: 'certifications',
    period: 'JUL 2025',
    org: 'IBM Cloud',
    role: 'Cloud Fundamentals',
    summary: 'Core cloud deployment patterns, container basics, and managed AI service architecture.',
    tags: ['IBM CLOUD', 'ARCHITECTURE'],
  },
  {
    id: 'cert-aws-ml',
    category: 'certifications',
    period: 'FEB 2024',
    org: 'AWS Academy',
    role: 'Machine Learning Foundations',
    summary: 'Applied ML lifecycle covering preprocessing, supervised pipelines, and model evaluation metrics.',
    tags: ['AWS', 'ML FOUNDATIONS'],
  },
  {
    id: 'cert-dics',
    category: 'certifications',
    period: 'JAN 2023',
    org: 'DICS',
    role: 'Programming in C & Python',
    summary: 'Foundational certification in memory-aware C programming and Python algorithmic problem solving.',
    tags: ['C', 'PYTHON'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'LANGUAGES & DATABASES',
    items: ['Python', 'TypeScript', 'JavaScript', 'PHP', 'C', 'MySQL', 'SQLite', 'SQL'],
  },
  {
    category: 'AI / ML & COMPUTER VISION',
    items: ['YOLOv8', 'OpenCV', 'DeepFace', 'DistilBERT', 'VADER', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
  {
    category: 'GENERATIVE AI & AGENTS',
    items: ['Llama 2', 'IBM Granite', 'Whisper', 'Edge-TTS', 'RAG', 'LangChain', 'Prompt Engineering'],
  },
  {
    category: 'FULL-STACK, WEBGL & CLOUD',
    items: ['React', 'FastAPI', 'Three.js / R3F', 'Tailwind CSS', 'Git & GitHub', 'IBM Cloud', 'AWS'],
  },
];
