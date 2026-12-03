export type ProjectCategory = 'all' | 'ai-cv' | 'systems' | 'fullstack';

export interface ProjectEntry {
  id: 'aura' | 'ghost' | 'sentimentai' | 'examify';
  code: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  description: string;
  impact: string;
  stack: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  imageSrc?: string;
  architectureNodes: string[];
}

export const projectFilters: ReadonlyArray<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Archive' },
  { id: 'ai-cv', label: 'AI & Computer Vision' },
  { id: 'systems', label: 'Agents & NLP' },
  { id: 'fullstack', label: 'Full-Stack Web' },
];

export const projects: ProjectEntry[] = [
  {
    id: 'aura',
    code: 'ORB-01',
    category: 'ai-cv',
    categoryLabel: 'AI & Computer Vision',
    year: '2026',
    title: 'Aura',
    subtitle: 'Voice-Based Multimodal AI Companion',
    problem:
      'Sequential speech-to-text, LLM reasoning, and speech synthesis add turn-taking lag while discarding visual affect cues.',
    solution:
      'Coordinated Whisper STT and Edge-TTS with parallel OpenCV and DeepFace emotion inference feeding context-aware Llama 2 prompts.',
    description:
      'Built a low-latency multimodal AI assistant integrating Whisper STT, Llama 2, and Edge-TTS alongside parallel OpenCV/DeepFace facial-emotion recognition for context-aware responses with sub-200ms latency.',
    impact: 'Sub-200ms Latency',
    stack: ['Python', 'Whisper', 'Llama 2', 'Edge-TTS', 'OpenCV', 'DeepFace'],
    githubUrl: null,
    demoUrl: null,
    architectureNodes: [
      'Audio Capture -> Whisper STT',
      'Parallel Vision Frame -> OpenCV + DeepFace',
      'Emotion-Conditioned Context -> Llama 2',
      'Streaming Prosody Output -> Edge-TTS (<200ms)',
    ],
  },
  {
    id: 'ghost',
    code: 'ORB-02',
    category: 'systems',
    categoryLabel: 'Autonomous Audit Agent',
    year: '2026',
    title: 'Ghost Data Deletion Audit Agent',
    subtitle: 'Autonomous Compliance Verification Agent',
    problem:
      'Manual erasure checks across related SQL tables and log exports risk missed foreign-key residue and compliance blind spots.',
    solution:
      'Automated relational SQLite dependency traversal paired with Pandas log scanning to emit deterministic audit verification reports.',
    description:
      "Developed an autonomous data deletion compliance agent to trace and validate record removal across multi-table SQL schemas and system logs, generating automated audit verification reports. Benchmarked against multi-stage compliance test suites during Orchestrate'26 (24-hour national AI hackathon).",
    impact: "Orchestrate'26 National Competitor",
    stack: ['Python', 'SQLite', 'Pandas', 'Automated Log & Schema Parsing'],
    githubUrl: null,
    demoUrl: null,
    architectureNodes: [
      'Deletion Request Trigger + Entity Key',
      'Foreign-Key Dependency Traversal (SQLite)',
      'System Log & Orphan Residue Sweep (Pandas)',
      'Deterministic Verification Ledger & Report',
    ],
  },
  {
    id: 'sentimentai',
    code: 'ORB-03',
    category: 'systems',
    categoryLabel: 'NLP Analytics Pipeline',
    year: '2025',
    title: 'SentimentAI',
    subtitle: 'Full-Stack NLP Analytics Platform',
    problem:
      'Rule-only lexicons miss contextual phrasing while standalone notebooks lack persistent API inference and trend history.',
    solution:
      'Paired DistilBERT contextual classification with VADER lexicon scoring behind async FastAPI routes and SQLite persistence.',
    description:
      'Engineered an end-to-end sentiment analysis web application combining transformer-based DistilBERT and VADER NLP pipelines with FastAPI REST endpoints and SQLite persistence for real-time text scoring.',
    impact: 'Real-Time Dual NLP Pipeline',
    stack: ['Python', 'FastAPI', 'DistilBERT', 'VADER', 'SQLite', 'JavaScript'],
    githubUrl: 'https://github.com/himanshsharmaa/SentimentAI',
    demoUrl: null,
    architectureNodes: [
      'Text Normalization & Tokenization',
      'Dual Scoring: DistilBERT Context + VADER Lexicon',
      'FastAPI Async Inference Router',
      'SQLite History & Live Trend Persistence',
    ],
  },
  {
    id: 'examify',
    code: 'ORB-04',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Assessment System',
    year: '2025',
    title: 'Examify',
    subtitle: 'Full-Stack Online Examination Portal',
    problem:
      'Manual test coordination and physical grading delay results while complicating role isolation across admins, proctors, and students.',
    solution:
      'Engineered a PHP and MySQL examination portal with role-based access control, timed exam state, and automated score computation.',
    description:
      'Engineered a scalable examination platform with secure role-based access control (RBAC) and automated evaluation pipelines, increasing administrative result-processing efficiency by 70%.',
    impact: '+70% Admin Efficiency',
    stack: ['PHP', 'JavaScript', 'MySQL', 'Tailwind CSS'],
    githubUrl: 'https://github.com/himanshsharmaa/Examify?tab=readme-ov-file#-examify',
    demoUrl: null,
    imageSrc: '/images/project/Examify.png',
    architectureNodes: [
      'Role-Based Auth: Admin, Proctor & Candidate',
      'Timed Assessment State & Anti-Replay Checks',
      'Automated Result Grading Engine (PHP + MySQL)',
      'Instant Exportable Marksheet & Cohort Analytics',
    ],
  },
];
