export type ProjectDomain =
  | 'AI / ML'
  | 'Full-Stack'
  | 'Research'
  | 'Developer Tools'

export type Project = {
  id: string
  title: string
  domains: ProjectDomain[]
  status?: 'In Progress'
  problem: string
  cardSummary: string
  whatItDoes: string
  stack: string[]
  dataset?: string
  github?: string
  liveDemo?: string
  architecture: { label: string; detail: string }[]
  learnings: string[]
  screenshots?: { src: string; alt: string }[]
}

export type SkillGroup = {
  title: string
  skills: { name: string; projectIds?: string[] }[]
}

export const portfolioData = {
  profile: {
    name: 'Samiksha Bokade',
    title: 'AI/ML & Full-Stack Developer',
    status:
      'Open to AI/ML and Software Internships & Entry-Level Roles',
    education:
      'B.Tech in Artificial Intelligence & Data Science, Prof. Ram Meghe Institute of Technology & Research, Amravati',
    educationPeriod: '2023 to present, final year',
    languages: ['English', 'Hindi', 'Marathi'],
    links: {
      github: 'https://github.com/SamikshaBokade',
      linkedin: 'http://www.linkedin.com/in/samiksha-bokade',
      email: 'samikshasde1@gmail.com',
      resume: '',
    },
  },
  hero: {
    eyebrow: 'PORTFOLIO // PROOF OF WORK',
    headline:
      'I build AI applications that turn documents and data into useful answers.',
    subheadline:
      'Final-year AI & Data Science student working with Python, RAG and full-stack web development. I enjoy taking an idea from problem statement to working software.',
  },
  pipeline: [
    {
      number: '01',
      title: 'FRAME',
      description:
        'Define the problem, constraints, expected inputs and edge cases.',
    },
    {
      number: '02',
      title: 'ARCHITECT',
      description:
        'Design a clean data, model or application pipeline around the problem.',
    },
    {
      number: '03',
      title: 'EVALUATE',
      description:
        'Test behavior against failure modes and the required user outcome.',
    },
    {
      number: '04',
      title: 'SHIP',
      description:
        'Build reproducible software with clear documentation and usable interfaces.',
    },
  ],
  projects: [
    {
      id: 'PRJ-01',
      title: 'SmartDocQ',
      domains: ['AI / ML', 'Full-Stack'],
      problem:
        'Users need useful answers from uploaded documents without searching through every page.',
      cardSummary:
        'A full-stack AI document assistant for PDF, DOCX, TXT, CSV and XLSX files.',
      whatItDoes:
        'A full-stack AI document assistant for PDF, DOCX, TXT, CSV and XLSX files. It uses hybrid RAG with vector search and BM25, combined through Reciprocal Rank Fusion, and generates summaries, quizzes and flashcards.',
      stack: [
        'React',
        'Node.js',
        'Python',
        'Flask',
        'MongoDB Atlas',
        'ChromaDB',
        'Gemini',
      ],
      github: '',
      liveDemo: '',
      architecture: [
        {
          label: 'Documents',
          detail: 'PDF, DOCX, TXT, CSV and XLSX uploads',
        },
        {
          label: 'Retrieve',
          detail: 'Vector search + BM25, merged with Reciprocal Rank Fusion',
        },
        {
          label: 'Generate',
          detail: 'Gemini answers, summaries, quizzes and flashcards',
        },
        {
          label: 'Experience',
          detail: 'React interface with a Node.js and Flask backend',
        },
      ],
      learnings: [
        'Hybrid retrieval combines semantic and lexical search paths.',
        'The project uses MongoDB Atlas for application data and ChromaDB for vector search.',
      ],
      screenshots: [],
    },
    {
      id: 'PRJ-02',
      title: 'Multimodal Knowledge Discovery using XAI and CLIP',
      domains: ['AI / ML', 'Research'],
      status: 'In Progress',
      problem:
        'Knowledge needs to be discovered across text, images and audio-visual dialogue data with explainability.',
      cardSummary:
        'Ongoing research on knowledge discovery across text, images and audio-visual dialogue data.',
      whatItDoes:
        'Ongoing research since July 2026 focused on knowledge discovery from text, images and audio-visual dialogue data, using CLIP and explainable AI methods.',
      stack: ['CLIP', 'XAI methods'],
      github: '',
      architecture: [
        {
          label: 'Inputs',
          detail: 'Text, images and audio-visual dialogue data',
        },
        {
          label: 'Model',
          detail: 'CLIP representation learning',
        },
        {
          label: 'Explain',
          detail: 'Explainable AI methods',
        },
        {
          label: 'Discover',
          detail: 'Knowledge discovery across modalities',
        },
      ],
      learnings: [
        'Research details and library choices are still being documented.',
      ],
    },
    {
      id: 'PRJ-03',
      title: 'SilentCatch: Python Logging Audit Tool',
      domains: ['Developer Tools'],
      problem:
        'Logging gaps and risky log statements in Python code are easy to miss.',
      cardSummary:
        'Finds unlogged exceptions, secrets in logs and unprotected API calls in Python code without running it. Includes a CLI and a Streamlit app.',
      whatItDoes:
        'Analyzes Python code with AST without executing it. Detects unlogged exceptions, secrets in logs, duplicate messages, print() usage and unprotected API/database calls. Provides a CLI and Streamlit web app with folder and ZIP scanning, severity filters and JSON report export. Offers optional AI explanations on top of rule-based detection, so findings do not depend on the AI. Limits ZIP upload size and uses GitHub Actions for linting, format checks and tests.',
      stack: [
        'Python',
        'AST',
        'Streamlit',
        'pytest',
        'Ruff',
        'GitHub Actions',
        'OpenAI API',
      ],
      github: 'https://github.com/SamikshaBokade/SilentCatch',
      architecture: [
        {
          label: 'Input',
          detail: 'Folder or ZIP',
        },
        {
          label: 'AST Parse',
          detail: 'Parse Python source without executing it',
        },
        {
          label: 'Rule Checks',
          detail: 'Apply deterministic logging rules',
        },
        {
          label: 'Report',
          detail: 'CLI, web and JSON output',
        },
      ],
      learnings: [
        'Keep detection rule-based and consistent.',
        'Treat AI explanations as optional.',
        'Limit uploads for safety.',
      ],
      screenshots: [],
    },
  ] as Project[],
  skillGroups: [
    {
      title: 'Languages',
      skills: [
        { name: 'Python', projectIds: ['PRJ-01', 'PRJ-03'] },
        { name: 'Java' },
        { name: 'C++' },
        { name: 'JavaScript' },
        { name: 'TypeScript' },
        { name: 'SQL' },
      ],
    },
    {
      title: 'AI / ML',
      skills: [
        { name: 'Hybrid RAG', projectIds: ['PRJ-01'] },
        { name: 'Vector search', projectIds: ['PRJ-01'] },
        { name: 'BM25', projectIds: ['PRJ-01'] },
        { name: 'Reciprocal Rank Fusion', projectIds: ['PRJ-01'] },
        { name: 'ChromaDB', projectIds: ['PRJ-01'] },
        { name: 'Gemini', projectIds: ['PRJ-01'] },
        { name: 'CLIP', projectIds: ['PRJ-02'] },
        { name: 'Explainable AI', projectIds: ['PRJ-02'] },
      ],
    },
    {
      title: 'Web & Backend',
      skills: [
        { name: 'React', projectIds: ['PRJ-01'] },
        { name: 'Node.js', projectIds: ['PRJ-01'] },
        { name: 'Flask', projectIds: ['PRJ-01'] },
        { name: 'MongoDB Atlas', projectIds: ['PRJ-01'] },
        { name: 'REST APIs' },
      ],
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'GitHub Actions (CI)', projectIds: ['PRJ-03'] },
        { name: 'Docker' },
        { name: 'API testing' },
      ],
    },
    {
      title: 'Python & Developer Tools',
      skills: [
        { name: 'AST', projectIds: ['PRJ-03'] },
        { name: 'Streamlit', projectIds: ['PRJ-03'] },
        { name: 'pytest', projectIds: ['PRJ-03'] },
        { name: 'Ruff', projectIds: ['PRJ-03'] },
        { name: 'OpenAI API', projectIds: ['PRJ-03'] },
      ],
    },
  ] satisfies SkillGroup[],
  certifications: [
    'LLMs using Python (workshop)',
    'Fundamentals of Deep Learning (NVIDIA)',
    'Machine Learning workshop, Techfest IIT Bombay',
  ],
  internships: [] as {
    company: string
    role: string
    dates: string
    work: string[]
  }[],
  presets: [
    'Tell me about SmartDocQ',
    'Tell me about SilentCatch',
    'What is your strongest AI project?',
    'Why hire Samiksha for an AI/ML internship?',
  ],
}

export type PortfolioData = typeof portfolioData
