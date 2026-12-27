// =============================================================================
// Centralized Portfolio Data for Subrat Pradhan
// Edit this file to update personal info, links, projects, or certifications.
// =============================================================================

export const PERSONAL_INFO = {
  name: 'Subrat Pradhan',
  initials: 'SP',
  headline:
    'MCA Graduate | Python Developer | Data Analytics, ML & Generative AI',
  heroIntro:
    'I build practical data analytics pipelines, machine learning models, and multi-agent AI applications using Python, SQL, Google Gemini, and modern web technologies.',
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
    'I am an MCA graduate from Centurion University of Technology and Management, Bhubaneswar (2024–2026) with a strong foundation in Python development, SQL, Data Analytics, Machine Learning, and Generative AI.',
    'Currently advancing my applied analytics and engineering skills through Data Analytics and Data Science training at QSpiders, Bangalore, while building full-stack AI applications such as DataMind AI, RecallMe AI, and QueryLens AI.',
    'I enjoy solving real-world problems, designing reliable deterministic + LLM workflows, and developing practical software that turns raw data into actionable insights.',
  ],
  highlights: [
    {
      label: 'Academic Background',
      value: 'MCA (CGPA 8.62)',
      detail: 'Centurion University of Technology and Management',
    },
    {
      label: 'Primary Stack',
      value: 'Python · SQL · FastAPI',
      detail: 'Data pipelines, ML modeling & web APIs',
    },
    {
      label: 'Analytics & BI',
      value: 'Power BI · EDA · ML',
      detail: 'DAX, Power Query, Scikit-learn & Plotly',
    },
    {
      label: 'AI & Agentic Systems',
      value: 'GenAI · LangGraph · RAG',
      detail: 'Google Gemini, ChromaDB, Multi-Agent & NLP',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    accent: 'purple',
    description: 'Core languages for backend logic, data querying, and modern web apps.',
    skills: ['Python', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics & BI',
    icon: 'BarChart3',
    accent: 'blue',
    description: 'Business intelligence, ETL modeling, and exploratory data storytelling.',
    skills: [
      'Microsoft Excel',
      'Power BI (DAX & Power Query)',
      'Tableau',
      'Descriptive Statistics',
      'EDA',
    ],
  },
  {
    id: 'python-libraries',
    title: 'Python & Visualization Libraries',
    icon: 'Layers',
    accent: 'violet',
    description: 'Scientific computing, data manipulation, interactive charts, and modeling.',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Plotly', 'Scikit-learn'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    icon: 'Cpu',
    accent: 'purple',
    description: 'End-to-end predictive modeling, feature preparation, and validation.',
    skills: [
      'Supervised Learning',
      'Unsupervised Learning',
      'Regression',
      'Classification',
      'Feature Engineering',
      'Model Evaluation',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Agentic Workflows',
    icon: 'Sparkles',
    accent: 'blue',
    description: 'Generative AI, multi-agent orchestration, retrieval pipelines, and NLP.',
    skills: [
      'Google Gemini API',
      'LangGraph',
      'RAG & ChromaDB',
      'Prompt Engineering',
      'NLP',
      'Deep Learning',
      'Computer Vision',
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    icon: 'Globe',
    accent: 'violet',
    description: 'Responsive user interfaces, full-stack dashboards, and Python web APIs.',
    skills: ['HTML', 'CSS', 'React', 'Next.js', 'FastAPI', 'Streamlit'],
  },
];

// =============================================================================
// Projects
// Leave githubUrl / liveUrl as '' until you publish the repository or demo.
// =============================================================================
export const PROJECTS = [
  {
    id: 'datamind-ai',
    title: 'DataMind AI',
    category: 'Multi-Agent AI · Data Analyst',
    description:
      'Autonomous multi-agent data analytics platform built with LangGraph, Google Gemini, FastAPI, and Next.js 15. Turns CSV, XLSX, and JSON datasets into verified insights, multi-table joins, ML evaluations, and exportable reports.',
    highlights: [
      '18-node LangGraph StateGraph with 9 specialized agents, HITL cleaning approvals, and 11-layer deterministic verification',
      'Leakage-safe Scikit-learn pipelines, read-only SQLite SQL, Plotly dashboards, and PDF/XLSX/HTML report exports',
    ],
    technologies: [
      'Python',
      'LangGraph',
      'Google Gemini',
      'FastAPI',
      'Next.js 15',
      'Scikit-learn',
      'Plotly',
    ],
    githubUrl: 'https://github.com/Subrat398/datamind-ai',
    liveUrl: '',
  },
  {
    id: 'recallme-ai',
    title: 'RecallMe AI',
    category: 'Multimodal RAG · Second Brain',
    description:
      'Local-first multimodal personal memory assistant with a Neural Space Next.js UI, FastAPI backend, and Streamlit app. Captures notes, voice recordings, images, and PDFs for semantic search and citation-grounded RAG Q&A.',
    highlights: [
      'Multimodal ingestion pipeline using Whisper audio transcription, Tesseract OCR, and PyPDF document extraction',
      'ChromaDB vector indexing, knowledge graph relationships, and Google Gemini RAG Q&A with exact source citations',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Next.js 15',
      'ChromaDB',
      'Google Gemini',
      'Whisper',
      'Streamlit',
    ],
    githubUrl: 'https://github.com/Subrat398/recallme-ai',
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
      'End-to-end supervised Machine Learning regression pipeline in Python to predict used car resale prices from vehicle brand, year, mileage, fuel type, and transmission features.',
    highlights: [
      'Data cleaning, missing-value imputation, outlier handling, and EDA with Pandas, NumPy, Matplotlib, and Seaborn',
      'Trained and compared Linear Regression, Decision Tree, and Random Forest models using R², MAE, and RMSE',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'customer-retail-eda',
    title: 'Customer & Retail Exploratory Data Analysis',
    category: 'Data Analytics · Python',
    description:
      'End-to-end data wrangling and exploratory data analysis on retail transaction datasets to uncover customer purchasing behavior, category performance, and revenue drivers.',
    highlights: [
      'Handled missing values, duplicates, type standardization, and IQR-based statistical outlier detection',
      'Created histograms, box plots, correlation heatmaps, and seasonal trend plots using Matplotlib and Seaborn',
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'EDA'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'sales-performance-dashboard',
    title: 'Sales Data Analysis Dashboard',
    category: 'Business Intelligence · Power BI',
    description:
      'Interactive multi-page Power BI dashboard analyzing sales performance, revenue growth, profit margins, and regional and product-category distribution from Excel and SQL datasets.',
    highlights: [
      'Cleaned and transformed datasets with Power Query (ETL) into a relational star schema data model',
      'Authored custom DAX measures (Total Sales, Profit Margin %, YoY Growth) with dynamic slicers and drill-downs',
    ],
    technologies: ['Power BI', 'DAX', 'Power Query', 'Microsoft Excel', 'SQL'],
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
      'Hands-on training in Python, DSA, SQL, Excel, Power BI dashboards, statistics, and machine learning fundamentals.',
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
    id: 'skillcourse-bi',
    title: 'Power BI and SQL Micro Courses',
    issuer: 'Skill Course',
    category: 'Business Intelligence',
    description:
      'Focused micro-courses on relational querying, data modeling, and interactive Power BI reporting.',
    credentialUrl: '',
  },
  {
    id: 'acmegrade-ai',
    title: 'AI Training',
    issuer: 'ACMEGRADE',
    category: 'Artificial Intelligence',
    description:
      'Structured program focused on Artificial Intelligence concepts, supervised models, and practical implementation exercises.',
    credentialUrl: '',
  },
  {
    id: 'timespro-testing',
    title: 'Automation Testing Internship',
    issuer: 'TimesPro',
    category: 'Software Quality',
    description:
      'Practical internship experience in software quality assurance concepts, test design, and automation workflows.',
    credentialUrl: '',
  },
  {
    id: 'kaggle-certs',
    title: 'Kaggle Certifications',
    issuer: 'Kaggle',
    category: 'Python & Machine Learning',
    description:
      'Completed practical micro-courses and exercises in Python, Pandas, data visualization, and machine learning fundamentals.',
    credentialUrl: '',
  },
];
