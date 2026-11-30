export const projects = [
  {
    title: 'Aura',
    subtitle: 'Voice-Based Multimodal AI Companion',
    description:
      'Built a low-latency multimodal AI assistant integrating Whisper STT, Llama 2, and Edge-TTS alongside parallel OpenCV/DeepFace facial-emotion recognition for context-aware responses with sub-200ms latency.',
    impact: 'Sub-200ms Latency',
    stack: ['Python', 'Whisper', 'Llama 2', 'Edge-TTS', 'OpenCV', 'DeepFace'],
    demoUrl: null,
  },
  {
    title: 'Ghost Data Deletion Audit Agent',
    subtitle: 'Autonomous Compliance Verification Agent',
    description:
      'Developed an autonomous data deletion compliance agent to trace and validate record removal across multi-table SQL schemas and system logs, generating automated audit verification reports. Benchmarked against multi-stage compliance test suites during Orchestrate\'26 (24-hour national AI hackathon).',
    impact: 'Orchestrate\'26 National Competitor',
    stack: ['Python', 'SQLite', 'Pandas', 'Automated Log & Schema Parsing'],
    demoUrl: null,
  },
  {
    title: 'SentimentAI',
    subtitle: 'Full-Stack NLP Analytics Platform',
    description:
      'Engineered an end-to-end sentiment analysis web application combining transformer-based DistilBERT and VADER NLP pipelines with FastAPI REST endpoints and SQLite persistence for real-time text scoring.',
    impact: 'Real-Time Dual NLP Pipeline',
    stack: ['Python', 'FastAPI', 'DistilBERT', 'VADER', 'SQLite', 'JavaScript'],
    githubUrl: 'https://github.com/himanshsharmaa/SentimentAI',
    demoUrl: null,
  },
  {
    title: 'Examify',
    subtitle: 'Full-Stack Online Examination Portal',
    description:
      'Engineered a scalable examination platform with secure role-based access control (RBAC) and automated evaluation pipelines, increasing administrative result-processing efficiency by 70%.',
    impact: '+70% Admin Efficiency',
    stack: ['PHP', 'JavaScript', 'MySQL', 'Tailwind CSS'],
    githubUrl: 'https://github.com/himanshsharmaa/Examify?tab=readme-ov-file#-examify',
    demoUrl: null,
  },
];