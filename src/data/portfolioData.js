// =============================================================================
// Centralized Portfolio Data for Subrat Pradhan
// Edit this file to update personal info, links, projects, or certifications.
// =============================================================================

export const PERSONAL_INFO = {
  name: 'Subrat Pradhan',
  initials: 'SP',
  headline:
    'MCA Graduate | Python, Data Analytics, ML, Generative AI & Agentic AI',
  heroIntro:
    'MCA graduate with hands-on experience developing Generative AI and multi-agent applications, predictive ML models, and interactive Power BI dashboards using Python, SQL, and modern AI frameworks.',
  profileImage: '/profile.jpg',
  profileAlt: 'Subrat Pradhan portrait photo',
  resumeUrl: '/Subrat_Pradhan_Resume.pdf',
  resumeFileName: 'Subrat_Pradhan_Resume.pdf',
  phone: '+91-7735335402',
  location: 'Bhubaneswar, Odisha, India',
  availability: 'Open to Software, Data & ML Opportunities',
};

export const SOCIAL_LINKS = {
  email: 'subratpradhan485@gmail.com',
  phone: '+91-7735335402',
  linkedin: 'https://linkedin.com/in/subrat-pradhan-543728362',
  github: 'https://github.com/Subrat398',
  portfolio: 'https://subrat398.github.io/portfolio/',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am an MCA graduate from Centurion University of Technology and Management, Bhubaneswar (2024–2026) with strong foundations in Python, SQL, Data Analytics, Machine Learning, Deep Learning, Generative AI, and Agentic AI.',
    'Currently pursuing hands-on Data Analytics and Data Science training at QSpiders, Bangalore, while building production-style AI applications including RecallMe AI, DataMind AI, and QueryLens AI.',
    'I enjoy solving real-world problems with deterministic analytics, RAG pipelines, and interactive dashboards, and I am seeking opportunities to apply my technical skills and contribute to organizational growth.',
  ],
  highlights: [
    {
      label: 'Academic Background',
      value: 'MCA (CGPA 8.62)',
      detail: 'Centurion University of Technology and Management',
    },
    {
      label: 'Programming & APIs',
      value: 'Python · SQL · FastAPI',
      detail: 'MySQL, SQLite, REST APIs, Streamlit & Docker',
    },
    {
      label: 'Analytics & ML',
      value: 'Power BI · Scikit-learn',
      detail: 'Power Query, DAX, EDA, Regression & Model Evaluation',
    },
    {
      label: 'GenAI & Agentic AI',
      value: 'RAG · LangGraph · Gemini',
      detail: 'ChromaDB, Hybrid Search, Reranking & Tool Calling',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming & Databases',
    icon: 'Code2',
    accent: 'purple',
    description: 'Core languages, relational databases, and foundational software design.',
    skills: [
      'Python',
      'SQL',
      'MySQL',
      'SQLite',
      'OOP',
      'Data Structures (Basics)',
      'Exception Handling',
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics & Visualization',
    icon: 'BarChart3',
    accent: 'blue',
    description: 'Business intelligence, Power Query ETL, DAX modeling, and reporting.',
    skills: [
      'Microsoft Excel',
      'Power BI',
      'Power Query',
      'DAX',
      'Data Modeling',
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning & Data Science',
    icon: 'Layers',
    accent: 'violet',
    description: 'Data wrangling, exploratory analysis, statistical visualization, and ML.',
    skills: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'Statistics',
      'EDA',
      'Feature Engineering',
      'Supervised & Unsupervised Learning',
      'Model Evaluation',
    ],
  },
  {
    id: 'dl-llm',
    title: 'Deep Learning, NLP & LLMs',
    icon: 'Cpu',
    accent: 'purple',
    description: 'Neural networks, language understanding, and Gemini API workflows.',
    skills: [
      'ANN',
      'CNN',
      'Natural Language Processing',
      'Google Gemini API',
      'LLM Integration',
      'Prompt Engineering',
      'Tokenization',
      'Context Windows',
    ],
  },
  {
    id: 'rag-agentic',
    title: 'RAG & Agentic AI',
    icon: 'Sparkles',
    accent: 'blue',
    description: 'Hybrid retrieval pipelines, vector databases, tool calling, and multi-agent orchestration.',
    skills: [
      'RAG Architecture',
      'Document Loading',
      'Chunking',
      'Embeddings',
      'Semantic Search',
      'Hybrid Search',
      'Reranking',
      'ChromaDB',
      'AI Agents',
      'Tool Calling',
      'Multi-Agent Systems',
      'LangChain',
      'LangGraph',
    ],
  },
  {
    id: 'tools-frameworks',
    title: 'Tools, Frameworks & AI Productivity',
    icon: 'Globe',
    accent: 'violet',
    description: 'Backend APIs, interactive apps, containerization, and modern AI workflows.',
    skills: [
      'FastAPI',
      'Streamlit',
      'REST APIs',
      'Git',
      'GitHub',
      'Docker',
      'ChatGPT',
      'Claude',
      'Google Gemini',
      'Google Antigravity',
      'OpenAI Codex',
      'Grok',
    ],
  },
];

// =============================================================================
// Projects
// Leave githubUrl / liveUrl as '' until you publish the repository or demo.
// =============================================================================
export const PROJECTS = [
  {
    id: 'recallme-ai',
    title: 'RecallMe AI – Your Second Brain',
    category: 'Multimodal RAG · Second Brain',
    description:
      'Local-first, multimodal personal memory assistant supporting text notes, voice recordings (Whisper), images (Tesseract OCR), and PDF extraction with category suggestion, auto-tagging, entity extraction, and conversation memory.',
    highlights: [
      'Implemented RAG combining Sentence Transformer embeddings, ChromaDB vector search, SQLite FTS5 BM25 retrieval, and RRF hybrid search',
      'Added Cross-Encoder reranking and Google Gemini synthesis for accurate, citation-grounded answers',
    ],
    technologies: [
      'Python',
      'Google Gemini API',
      'RAG',
      'ChromaDB',
      'SQLite',
      'Sentence Transformers',
      'FastAPI',
      'Streamlit',
    ],
    githubUrl: 'https://github.com/Subrat398/recallme-ai',
    liveUrl: '',
  },
  {
    id: 'datamind-ai',
    title: 'DataMind AI – Autonomous Data Analyst',
    category: 'Agentic AI · Multi-Agent System',
    description:
      'Architected an autonomous multi-agent data analytics platform using a LangGraph StateGraph coordinating a Supervisor and specialized profiling, cleaning, EDA, SQL, Python, visualization, verification, and reporting agents.',
    highlights: [
      'Integrated tool calling across deterministic Pandas, Scikit-learn, Plotly, and read-only SQLite tools',
      'Built Human-in-the-Loop (HITL) approvals, multi-layer verification, and fail-closed Docker sandbox isolation',
    ],
    technologies: [
      'Python',
      'LangChain',
      'LangGraph',
      'Google Gemini API',
      'Pandas',
      'Scikit-learn',
      'SQLite',
      'FastAPI',
      'Docker',
    ],
    githubUrl: 'https://github.com/Subrat398/datamind-ai',
    liveUrl: '',
  },
  {
    id: 'querylens-ai',
    title: 'QueryLens AI',
    category: 'Generative AI · Text-to-SQL',
    description:
      'Self-correcting Text-to-SQL data analyst powered by the Google Gemini API. Translates plain-English questions into read-only SQL against SQLite databases or uploaded CSVs with auto-charts and zero-hallucination summaries.',
    highlights: [
      'Schema-only grounding with Pydantic structured outputs (SQLPlan) and read-only SQLite guardrails',
      'Bounded self-correction retry loop, FastAPI + AI copilot UI, and Streamlit dashboard',
    ],
    technologies: [
      'Python',
      'Google Gemini API',
      'FastAPI',
      'Streamlit',
      'SQLite',
      'Pydantic',
      'Plotly',
    ],
    githubUrl: 'https://github.com/Subrat398/querylens-ai',
    liveUrl: '',
  },
  {
    id: 'used-car-price-prediction',
    title: 'Used Car Price Prediction',
    category: 'Machine Learning · Regression',
    description:
      'Developed a supervised Machine Learning regression pipeline to predict used car resale prices from vehicle characteristics, covering data cleaning, EDA, feature engineering, and categorical encoding.',
    highlights: [
      'Performed exploratory data analysis and visual diagnostics with Pandas, NumPy, Matplotlib, and Seaborn',
      'Trained and evaluated regression models in Scikit-learn using standard performance metrics to assess accuracy',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'Machine Learning',
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'hr-data-analysis-dashboard',
    title: 'HR Data Analysis Dashboard',
    category: 'Business Intelligence · Power BI',
    description:
      'Developed an interactive HR analytics dashboard in Power BI to examine employee demographics, workforce distribution, and attrition trends across departments, job roles, and age groups.',
    highlights: [
      'Implemented Power Query data transformations and structured Excel data modeling',
      'Created custom DAX measures, KPI cards, and interactive slicers for data-driven workforce reporting',
    ],
    technologies: ['Power BI', 'Microsoft Excel', 'Power Query', 'DAX'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'sales-data-analysis',
    title: 'Sales Data Analysis',
    category: 'Data Analytics · Python EDA',
    description:
      'Performed data cleaning, preprocessing, and exploratory data analysis (EDA) on sales datasets to identify revenue patterns, product performance trends, and actionable business insights.',
    highlights: [
      'Cleaned and preprocessed transactional sales datasets with NumPy and Pandas',
      'Created statistical visualizations and comparison charts using Matplotlib and Seaborn to evaluate revenue distribution',
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
    githubUrl: '',
    liveUrl: '',
  },
];

export const EDUCATION = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    shortDegree: 'MCA',
    institution: 'Centurion University of Technology and Management, Bhubaneswar',
    period: '2024–2026',
    scoreLabel: 'CGPA',
    scoreValue: '8.62',
    status: 'Postgraduate',
    focus:
      'Focused on Python software engineering, Machine Learning, Data Analytics, database systems, and AI fundamentals.',
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    shortDegree: 'BCA',
    institution: 'Bhadrak Autonomous College, Bhadrak',
    period: '2021–2024',
    scoreLabel: 'CGPA',
    scoreValue: '7.82',
    status: 'Undergraduate',
    focus:
      'Built strong fundamentals in programming, relational databases, data structures, and web development.',
  },
  {
    id: 'chse',
    degree: 'Higher Secondary (CHSE Odisha)',
    shortDegree: '12th',
    institution: 'Bidwan Residential Higher Secondary School, Jajpur',
    period: '2019–2021',
    scoreLabel: 'Percentage',
    scoreValue: '77.67%',
    status: 'Higher Secondary',
    focus:
      'Completed higher secondary education with strong analytical and quantitative foundations.',
  },
];

// =============================================================================
// Certifications & Training (editable credentialUrl placeholders)
// Add your real certificate link to credentialUrl when ready.
// =============================================================================
export const CERTIFICATIONS = [
  {
    id: 'qspiders-ds',
    title: 'Data Analytics and Data Science Training',
    issuer: 'QSpiders, Bangalore · June 2026 – Present',
    category: 'Training',
    description:
      'Hands-on training in Python, SQL, Statistics, Machine Learning, Deep Learning, Data Analytics, and Generative AI with focus on data preprocessing, EDA, model evaluation, Excel, and Power BI.',
    credentialUrl: '',
  },
  {
    id: 'gfg-placement',
    title: 'GeeksforGeeks 16-Week Placement Training (CUTM)',
    issuer: 'GeeksforGeeks',
    category: 'Programming & DSA',
    description:
      'Intensive 16-week placement preparation covering problem-solving, data structures, algorithms, and core CS concepts.',
    credentialUrl: '',
  },
  {
    id: 'udemy-sql',
    title: 'SQL for Data Analysis',
    issuer: 'Udemy',
    category: 'Databases & Analytics',
    description:
      'Practical SQL querying, joins, aggregations, window functions, and analytical data preparation.',
    credentialUrl: '',
  },
  {
    id: 'skillcourse-powerbi',
    title: 'Power BI Micro Course',
    issuer: 'Skill Course',
    category: 'Business Intelligence',
    description:
      'Focused micro-course on Power Query transformations, DAX measures, data modeling, and interactive Power BI dashboards.',
    credentialUrl: '',
  },
  {
    id: 'skillcourse-sql',
    title: 'SQL Micro Course',
    issuer: 'Skill Course',
    category: 'Databases',
    description:
      'Focused micro-course on relational database querying, filtering, joins, and structured data analysis with SQL.',
    credentialUrl: '',
  },
];
