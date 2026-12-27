// =============================================================================
// Centralized Portfolio Data — Synchronized with Latest Resume & Verified Repos
// =============================================================================

export const SITE_META = {
  domain: 'https://www.subratpradhan.com',
  title: 'Subrat Pradhan | Data Science, Generative AI & Agentic AI Portfolio',
  description:
    'Portfolio of Subrat Pradhan, an MCA graduate showcasing projects in Data Science, Machine Learning, Generative AI, Agentic AI, Data Analytics, and Python Development.',
};

export const PERSONAL_INFO = {
  name: 'Subrat Pradhan',
  initials: 'SP',
  roleTitle: 'Data Science & AI Enthusiast',
  headline: 'Data Science & AI Enthusiast',
  heroDescription:
    'MCA graduate with knowledge of Python, SQL, Data Analytics, Machine Learning, Deep Learning, Generative AI, and Agentic AI. Passionate about building AI applications and data-driven solutions to solve real-world problems.',
  interests: [
    'Data Analytics',
    'Data Science',
    'Machine Learning',
    'Generative AI',
    'Agentic AI',
    'Python Development',
  ],
  profileImage: '/profile.jpg',
  profileAlt: 'Subrat Pradhan portrait photograph',
  resumeUrl: '/Subrat_Pradhan_Resume.pdf',
  resumeFileName: 'Subrat_Pradhan_Resume.pdf',
  location: 'Bengaluru, India',
  availability: 'Available for Opportunities',
};

export const SOCIAL_LINKS = {
  email: 'subratpradhan485@gmail.com',
  linkedin: 'https://linkedin.com/in/subrat-pradhan-543728362',
  github: 'https://github.com/Subrat398',
  portfolio: 'https://www.subratpradhan.com',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'training', label: 'Training' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  summary:
    'MCA graduate with knowledge of Python, SQL, Data Analytics, Machine Learning, Deep Learning, Generative AI, and Agentic AI. Hands-on project experience in developing AI applications, predictive models, and interactive dashboards. Seeking an opportunity to apply my technical skills, learn new technologies, and contribute to organizational growth while developing my professional skills.',
  focusAreas: [
    {
      title: 'Python Development',
      detail: 'Modular backend services, FastAPI endpoints, and deterministic data processing tools.',
    },
    {
      title: 'Data Analytics',
      detail: 'Data cleaning, exploratory data analysis, SQL querying, and Power BI dashboards.',
    },
    {
      title: 'Machine Learning',
      detail: 'Feature engineering, regression pipelines, and model evaluation with Scikit-learn.',
    },
    {
      title: 'Generative AI',
      detail: 'Gemini API integrations, structured prompting, embeddings, and multimodal RAG.',
    },
    {
      title: 'Agentic AI',
      detail: 'LangGraph multi-agent orchestration, tool calling, HITL checkpoints, and verification.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming-databases',
    title: 'Programming & Databases',
    icon: 'Code2',
    accent: 'purple',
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
    id: 'data-analytics-visualization',
    title: 'Data Analytics & Visualization',
    icon: 'BarChart3',
    accent: 'blue',
    skills: [
      'Microsoft Excel',
      'Power BI',
      'Power Query',
      'DAX',
      'Data Modeling',
    ],
  },
  {
    id: 'machine-learning-data-science',
    title: 'Machine Learning & Data Science',
    icon: 'LineChart',
    accent: 'indigo',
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
    id: 'deep-learning-nlp',
    title: 'Deep Learning & NLP',
    icon: 'Cpu',
    accent: 'purple',
    skills: ['ANN', 'CNN', 'Natural Language Processing'],
  },
  {
    id: 'generative-ai-llms',
    title: 'Generative AI & LLMs',
    icon: 'Sparkles',
    accent: 'blue',
    skills: [
      'Google Gemini API',
      'LLM Integration',
      'Prompt Engineering',
      'Tokenization',
      'Context Windows',
    ],
  },
  {
    id: 'rag-agentic-ai',
    title: 'RAG & Agentic AI',
    icon: 'Bot',
    accent: 'indigo',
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
    title: 'Tools & Frameworks',
    icon: 'Wrench',
    accent: 'purple',
    skills: ['Streamlit', 'FastAPI', 'REST APIs', 'Git', 'GitHub', 'Docker'],
  },
  {
    id: 'ai-productivity-tools',
    title: 'AI Productivity Tools',
    icon: 'Terminal',
    accent: 'blue',
    skills: [
      'ChatGPT',
      'Claude',
      'Google Gemini',
      'Google Antigravity',
      'OpenAI Codex',
      'Grok',
    ],
  },
];

export const PROJECT_FILTERS = [
  'All Projects',
  'Generative AI',
  'Agentic AI',
  'Machine Learning',
  'Data Analytics',
  'Business Intelligence',
];

export const PROJECTS = [
  {
    id: 'recallme-ai',
    slug: 'recallme-ai',
    featured: true,
    title: 'RecallMe AI – Your Second Brain',
    category: 'Generative AI, Multimodal RAG & LLM',
    filterCategories: ['Generative AI'],
    overview:
      'An intelligent personal memory assistant that helps users store, organize, search, and interact with information using natural language.',
    problemStatement:
      'Personal notes, voice memos, scanned documents, and PDFs are scattered across disconnected formats, making semantic recall and evidence-backed question answering difficult without cloud lock-in.',
    proposedSolution:
      'Built a local-first multimodal memory system that extracts text from notes, audio, images, and PDFs, indexes them into ChromaDB and SQLite FTS5, and answers user questions via hybrid RRF search, Cross-Encoder reranking, and citation-grounded Gemini synthesis.',
    verifiedFeatures: [
      'Multimodal memory storage across text notes, audio recordings, images, and PDFs',
      'Audio transcription using OpenAI Whisper and image OCR using Tesseract',
      'Multi-page PDF extraction with pypdf and automatic categorization, tagging, and entity extraction',
      'Semantic search with Sentence Transformer / Gemini embeddings and ChromaDB vector store',
      'Hybrid retrieval combining vector search and SQLite FTS5 BM25 via Reciprocal Rank Fusion (RRF)',
      'Cross-Encoder reranking, multi-hop retrieval, conversation memory, and exact source citations',
      'Analytics & memory dashboard with FastAPI REST API, Next.js Neural Space UI, and Streamlit interface',
    ],
    technologies: [
      'Python',
      'Google Gemini API',
      'FastAPI',
      'Next.js',
      'Streamlit',
      'ChromaDB',
      'SQLite',
      'Sentence Transformers',
      'Whisper',
      'Tesseract OCR',
    ],
    architectureSteps: [
      {
        stage: '1. Multimodal Capture',
        detail: 'Ingests text notes, Whisper-transcribed audio, Tesseract OCR images, and PyPDF documents.',
      },
      {
        stage: '2. Metadata & Indexing',
        detail: 'Stores structured records in SQLite + FTS5 and embeds chunks into ChromaDB vectors.',
      },
      {
        stage: '3. Hybrid Retrieval & Reranking',
        detail: 'Fuses BM25 + semantic candidates via Reciprocal Rank Fusion and scores with a Cross-Encoder.',
      },
      {
        stage: '4. Grounded RAG Synthesis',
        detail: 'Generates Google Gemini responses strictly grounded in retrieved snippets with source citations.',
      },
    ],
    implementationDetails:
      'Structured around modular Python services (memory_service, embedding_service, search_service, reranker_service, retrieval_service, rag_service) backed by SQLite FTS5 + ChromaDB and served through both a FastAPI + Next.js frontend and a Streamlit app.',
    evaluationNotes:
      'Automated pytest suites (test_phase1 through test_phase5 and test_lite_mode) verify SQLite CRUD, embeddings, RAG grounding, multimodal extractors, and lightweight memory mode.',
    screenshots: [],
    illustrationType: 'recallme-rag',
    githubUrl: 'https://github.com/Subrat398/recallme-ai',
    liveUrl: '',
  },
  {
    id: 'datamind-ai',
    slug: 'datamind-ai',
    featured: true,
    title: 'DataMind AI – Autonomous Data Analyst',
    category: 'Agentic AI & Multi-Agent Systems',
    filterCategories: ['Agentic AI', 'Generative AI', 'Data Analytics'],
    overview:
      'An autonomous AI-powered data analytics platform that uses specialized agents to analyze datasets and generate meaningful insights.',
    problemStatement:
      'Naive LLM data assistants frequently hallucinate arithmetic, silently overwrite raw datasets, or execute rigid pipelines that fail on messy or multi-table business data.',
    proposedSolution:
      'Architected a Supervisor-orchestrated LangGraph 18-node StateGraph coordinating 9 specialized agents where every computation runs deterministically in Python/SQL/ML tools, destructive edits pause for Human-in-the-Loop approvals, and an 11-layer Verification Agent checks claims before response.',
    verifiedFeatures: [
      'Dataset uploading (CSV, XLSX, JSON) with immutable v1 preservation and multi-dataset lineage',
      'Automated dataset profiling and 4-dimension explainable data quality scoring',
      'Intelligent data cleaning with SHA-256 bound Human-in-the-Loop (HITL) approval checkpoints',
      'Automated exploratory data analysis (EDA) and leakage-safe Scikit-learn predictive modeling',
      'Read-only SQL query generation enforced via sqlglot AST allowlisting and SQLite authorizer',
      'Allowlisted Python analysis with fail-closed Docker sandbox isolation for arbitrary code',
      'Interactive Plotly data visualizations and downloadable PDF, XLSX, HTML, JSON, and Markdown reports',
      'Supervisor agent orchestrating 8 specialized agents via LangGraph StateGraph with 11-layer verification',
    ],
    technologies: [
      'Python',
      'LangChain',
      'LangGraph',
      'Google Gemini API',
      'FastAPI',
      'Next.js',
      'Pandas',
      'Scikit-learn',
      'SQLite',
      'Plotly',
      'Docker',
    ],
    architectureSteps: [
      {
        stage: '1. Objective & DAG Planning',
        detail: 'Supervisor interprets user goals and constructs a validated task DAG inside LangGraph.',
      },
      {
        stage: '2. Specialized Agent Routing',
        detail: 'Dispatches profiling, cleaning, analysis, SQL, Python, visualization, or reporting agents.',
      },
      {
        stage: '3. HITL & Deterministic Tools',
        detail: 'Executes Pandas/SQLite/Scikit-learn tools deterministically; cleaning pauses for HITL approval.',
      },
      {
        stage: '4. 11-Layer Verification',
        detail: 'Recomputes verifiable claims, triggers bounded self-correction on mismatches, and exports reports.',
      },
    ],
    implementationDetails:
      'Implemented with FastAPI (106 OpenAPI paths), SQLAlchemy + SQLite WAL persistence, PyArrow Parquet snapshots, an 18-node LangGraph workflow with SSE event replay, and a Next.js 15 TypeScript UI.',
    evaluationNotes:
      'Verified across backend Pytest suites and frontend Vitest/Playwright checks documented in the repository test reports.',
    screenshots: [
      {
        src: '/projects/datamind-overview.png',
        alt: 'DataMind AI Overview Dashboard displaying dataset quality scores, verification coverage, and workflow telemetry',
        caption: 'Overview Dashboard — Real-time telemetry from persisted SQLite datasets and workflows',
      },
      {
        src: '/projects/datamind-verification.png',
        alt: 'DataMind AI Analyst chat interface showing 100 percent claim coverage and provenance evidence',
        caption: 'AI Analyst & Verification — Deterministic provenance evidence and claim coverage checks',
      },
      {
        src: '/projects/datamind-ml.png',
        alt: 'DataMind AI Data Explorer featuring multi-dataset SQL and predictive ML regression evaluation plots',
        caption: 'Data Explorer & ML Studio — Read-only multi-table SQL and leakage-safe Scikit-learn modeling',
      },
    ],
    illustrationType: 'datamind-agents',
    githubUrl: 'https://github.com/Subrat398/datamind-ai',
    liveUrl: '',
  },
  {
    id: 'used-car-price-prediction',
    slug: 'used-car-price-prediction',
    featured: false,
    title: 'Used Car Price Prediction',
    category: 'Machine Learning',
    filterCategories: ['Machine Learning'],
    overview:
      'A supervised machine learning project designed to predict used car prices based on vehicle characteristics using regression techniques.',
    problemStatement:
      'Used vehicle resale pricing depends on nonlinear interactions across brand, manufacturing age, mileage, fuel type, and transmission, making manual valuation inconsistent.',
    proposedSolution:
      'Developed an end-to-end supervised regression workflow in Python that cleans raw vehicle records, explores feature distributions visually, encodes categorical variables, and trains Scikit-learn regression models evaluated with standard metrics.',
    verifiedFeatures: [
      'Data preprocessing and handling of missing values and inconsistent vehicle records',
      'Exploratory data analysis (EDA) with Matplotlib and Seaborn visual diagnostics',
      'Feature engineering and categorical encoding for model compatibility',
      'Regression model training and comparative evaluation in Scikit-learn',
      'Resale price prediction pipeline built from structured vehicle attributes',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
    architectureSteps: [
      {
        stage: '1. Data Preprocessing',
        detail: 'Loads raw vehicle records, inspects schemas, and cleans missing or anomalous values.',
      },
      {
        stage: '2. Exploratory Data Analysis',
        detail: 'Visualizes price distributions and feature relationships with Matplotlib and Seaborn.',
      },
      {
        stage: '3. Feature Engineering',
        detail: 'Derives structured features and applies categorical encoding before splitting data.',
      },
      {
        stage: '4. Regression & Evaluation',
        detail: 'Trains Scikit-learn regression models and compares standard regression evaluation metrics.',
      },
    ],
    implementationDetails:
      'Implemented in Python using Pandas and NumPy for tabular transformations, Matplotlib and Seaborn for EDA charts, and Scikit-learn for encoding, training, and regression evaluation.',
    evaluationNotes:
      'Evaluated regression models in Scikit-learn using standard regression performance metrics (specific numeric scores are omitted here until verified from an exported notebook run).',
    screenshots: [],
    illustrationType: 'used-car-ml',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'hr-data-analysis-dashboard',
    slug: 'hr-data-analysis',
    featured: false,
    title: 'HR Data Analysis Dashboard',
    category: 'Business Intelligence & Power BI',
    filterCategories: ['Business Intelligence', 'Data Analytics'],
    overview:
      'An interactive Power BI dashboard designed to analyze employee information, workforce distribution, and HR trends.',
    problemStatement:
      'HR spreadsheets make it time-consuming for stakeholders to segment workforce demographics, track attrition patterns, and compare metrics across departments and job roles.',
    proposedSolution:
      'Built an interactive Power BI dashboard backed by Power Query data transformations and custom DAX measures to surface demographic breakdowns, workforce distribution, and attrition trends with dynamic slicers.',
    verifiedFeatures: [
      'Power Query data cleaning and transformation pipeline from Excel datasets',
      'Custom DAX measures and KPI summary cards for structured HR reporting',
      'Workforce distribution analysis across departments, job roles, and age groups',
      'Attrition trend exploration with interactive slicers and cross-filtering visuals',
    ],
    technologies: ['Power BI', 'Microsoft Excel', 'Power Query', 'DAX'],
    architectureSteps: [
      {
        stage: '1. Excel Ingestion',
        detail: 'Connects raw HR workforce spreadsheets into Power BI Desktop.',
      },
      {
        stage: '2. Power Query ETL',
        detail: 'Cleans, standardizes, and shapes employee records into analytical tables.',
      },
      {
        stage: '3. DAX Modeling',
        detail: 'Defines calculated measures and KPIs for workforce and attrition slicing.',
      },
      {
        stage: '4. Interactive Dashboard',
        detail: 'Presents department, job role, and age-group breakdowns with dynamic slicers.',
      },
    ],
    implementationDetails:
      'Designed in Power BI using Microsoft Excel data sources, Power Query ETL steps, custom DAX expressions, KPI cards, and interactive slicers.',
    evaluationNotes:
      'Interactive reporting layout enables slice-and-dice HR exploration; specific employee counts or attrition percentages are omitted until a live dashboard export is attached.',
    screenshots: [],
    illustrationType: 'hr-powerbi',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'sales-data-analysis',
    slug: 'sales-data-analysis',
    featured: false,
    title: 'Sales Data Analysis',
    category: 'Data Analytics',
    filterCategories: ['Data Analytics'],
    overview:
      'A Python-based data analytics project that examines sales datasets to identify revenue trends, product performance, and business patterns.',
    problemStatement:
      'Raw transactional sales records often contain formatting inconsistencies and noise that obscure product-level demand and revenue distribution trends.',
    proposedSolution:
      'Executed a structured Python data cleaning, preprocessing, and exploratory data analysis workflow using NumPy, Pandas, Matplotlib, and Seaborn to uncover revenue patterns and product performance trends.',
    verifiedFeatures: [
      'Data cleaning and preprocessing of raw transactional sales records',
      'Exploratory data analysis (EDA) on revenue patterns and product performance',
      'Statistical visualizations and comparison charts built with Matplotlib and Seaborn',
      'Actionable business insight summaries grounded in visual distribution analysis',
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
    architectureSteps: [
      {
        stage: '1. Data Cleaning',
        detail: 'Handles missing entries, normalizes types, and prepares transactional sales tables.',
      },
      {
        stage: '2. Exploratory Aggregation',
        detail: 'Summarizes sales performance across products, categories, and time periods in Pandas.',
      },
      {
        stage: '3. Statistical Visuals',
        detail: 'Plots distribution and comparison charts using Matplotlib and Seaborn.',
      },
      {
        stage: '4. Business Insights',
        detail: 'Translates observed revenue and product patterns into clear analytical takeaways.',
      },
    ],
    implementationDetails:
      'Developed using Python, NumPy, and Pandas for preprocessing and aggregations, paired with Matplotlib and Seaborn for statistical charts and trend comparisons.',
    evaluationNotes:
      'Produces reproducible visual comparisons of sales performance and revenue distribution.',
    screenshots: [],
    illustrationType: 'sales-eda',
    githubUrl: '',
    liveUrl: '',
  },
];

export const TRAINING = [
  {
    id: 'qspiders-ds',
    title: 'Data Analytics and Data Science Training',
    organization: 'QSpiders, Bangalore',
    period: 'June 2026 – Present',
    badge: 'Ongoing Training',
    description:
      'Developing practical knowledge of Python, SQL, Statistics, Data Analytics, Machine Learning, Deep Learning, and Generative AI through hands-on exercises and technical projects.',
    highlights: [
      'Python and SQL',
      'Data preprocessing',
      'Exploratory data analysis',
      'Statistics',
      'Machine learning',
      'Model evaluation',
      'Excel and Power BI',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Centurion University of Technology and Management, Bhubaneswar',
    period: '2024–2026',
    scoreLabel: 'CGPA',
    scoreValue: '8.62',
    level: 'Postgraduate',
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Bhadrak Autonomous College, Bhadrak',
    period: '2021–2024',
    scoreLabel: 'CGPA',
    scoreValue: '7.82',
    level: 'Undergraduate',
  },
  {
    id: 'chse',
    degree: 'Higher Secondary (CHSE Odisha)',
    institution: 'Bidwan Residential Higher Secondary School, Jajpur',
    period: '2019–2021',
    scoreLabel: 'Percentage',
    scoreValue: '77.67%',
    level: 'Higher Secondary',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'gfg-placement',
    title: 'GeeksforGeeks 16-Week Placement Training Program – CUTM',
    issuer: 'GeeksforGeeks',
    category: 'Programming & DSA',
    credentialUrl: '',
    certificateFile: '',
  },
  {
    id: 'udemy-sql',
    title: 'SQL for Data Analysis – Udemy',
    issuer: 'Udemy',
    category: 'SQL & Analytics',
    credentialUrl: '',
    certificateFile: '',
  },
  {
    id: 'skillcourse-powerbi',
    title: 'Power BI Micro Course – Skill Course',
    issuer: 'Skill Course',
    category: 'Business Intelligence',
    credentialUrl: '',
    certificateFile: '',
  },
  {
    id: 'skillcourse-sql',
    title: 'SQL Micro Course – Skill Course',
    issuer: 'Skill Course',
    category: 'Databases',
    credentialUrl: '',
    certificateFile: '',
  },
];

export const CONTACT_CONTENT = {
  heading: "Let's Connect",
  description:
    'I am open to opportunities in Data Analytics, Data Science, Machine Learning, AI/ML, Generative AI, Agentic AI, and Python Development.',
};
