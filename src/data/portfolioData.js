// =============================================================================
// Centralized Portfolio Data for Subrat Pradhan
// Edit this file to update personal info, links, projects, or certifications.
// =============================================================================

export const PERSONAL_INFO = {
  name: 'Subrat Pradhan',
  initials: 'SP',
  headline:
    'MCA Graduate | Python Developer | Machine Learning & Data Analytics Enthusiast',
  heroIntro:
    'I am a passionate technology graduate interested in building practical software solutions and intelligent applications using Python, Machine Learning and modern web technologies.',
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
  github: 'https://github.com/subratpradhan',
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
    'I am an MCA graduate from Centurion University of Technology and Management, Bhubaneswar (2024–2026) with a strong foundation in Python development, SQL, Data Analytics, Machine Learning, and Artificial Intelligence.',
    'Currently advancing my applied analytics and engineering skills through Data Analytics and Data Science training at QSpiders, Bangalore, while building AI-powered applications like QueryLens AI.',
    'I enjoy solving real-world problems, continuously learning emerging technologies such as Generative AI and LLMs, and developing practical, reliable projects that turn data into actionable insights.',
  ],
  highlights: [
    {
      label: 'Academic Background',
      value: 'MCA (CGPA 8.62)',
      detail: 'Centurion University of Technology and Management',
    },
    {
      label: 'Primary Stack',
      value: 'Python · SQL · ML',
      detail: 'Data pipelines, modeling & web apps',
    },
    {
      label: 'Analytics & BI',
      value: 'Power BI · Tableau',
      detail: 'Interactive dashboards & descriptive stats',
    },
    {
      label: 'AI Exploration',
      value: 'GenAI · RAG · CV',
      detail: 'Gemini API, LLMs, Prompt Engineering & NLP',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    accent: 'purple',
    description: 'Core languages for backend logic, data querying, and web interactivity.',
    skills: ['Python', 'SQL', 'JavaScript'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics & Statistics',
    icon: 'BarChart3',
    accent: 'blue',
    description: 'Business intelligence, reporting, and exploratory data storytelling.',
    skills: ['Microsoft Excel', 'Power BI', 'Tableau', 'Descriptive Statistics'],
  },
  {
    id: 'python-libraries',
    title: 'Python Libraries',
    icon: 'Layers',
    accent: 'violet',
    description: 'Scientific computing, data manipulation, visualization, and modeling.',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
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
      'Model Evaluation',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Data Science',
    icon: 'Sparkles',
    accent: 'blue',
    description: 'Modern AI architectures, vision, natural language workflows, and retrieval.',
    skills: [
      'Deep Learning',
      'Computer Vision',
      'NLP',
      'LLM fundamentals',
      'Generative AI',
      'Prompt Engineering',
      'RAG fundamentals',
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    icon: 'Globe',
    accent: 'violet',
    description: 'Responsive, accessible user interfaces and Python web APIs.',
    skills: ['HTML', 'CSS', 'React', 'FastAPI', 'Streamlit'],
  },
];

// =============================================================================
// Projects
// Leave githubUrl / liveUrl as '' until you publish the repository or demo.
// =============================================================================
export const PROJECTS = [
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
    liveUrl: '', // Add your deployed Streamlit / web URL here when live
  },
  {
    id: 'used-car-price-prediction',
    title: 'Used Car Price Prediction',
    category: 'Machine Learning',
    description:
      'Built a machine learning regression model to predict used car prices from vehicle features using Python, Pandas and Scikit-learn.',
    highlights: [
      'Data preprocessing, exploratory data analysis (EDA) & feature engineering',
      'Regression modeling and model evaluation with Scikit-learn',
    ],
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'NumPy', 'EDA'],
    githubUrl: '', // e.g. 'https://github.com/subratpradhan/used-car-price-prediction'
    liveUrl: '', // e.g. 'https://your-demo-link.vercel.app'
  },
  {
    id: 'bank-management-system',
    title: 'Bank Management System',
    category: 'Python & Oracle SQL',
    description:
      'Developed a Python-based banking application using Oracle SQL to manage basic banking operations, customer accounts, and transaction records.',
    highlights: [
      'Account creation, deposits, withdrawals, and balance checking features',
      'SQL persistence for managing customer accounts and transaction history',
    ],
    technologies: ['Python', 'Oracle SQL', 'Database Design', 'OOP'],
    githubUrl: '', // e.g. 'https://github.com/subratpradhan/bank-management-system'
    liveUrl: '', // Optional live link or walkthrough URL
  },
  {
    id: 'sales-performance-dashboard',
    title: 'Sales Performance Analysis Dashboard',
    category: 'Data Analytics & BI',
    description:
      'Created an interactive Power BI dashboard using Excel data to analyze sales performance, track key business metrics, and surface actionable insights.',
    highlights: [
      'Charts, filters, and dynamic visuals to identify sales trends',
      'Executive KPI reporting built from structured Excel datasets',
    ],
    technologies: ['Power BI', 'Microsoft Excel', 'Data Modeling', 'Data Visualization'],
    githubUrl: '', // e.g. 'https://github.com/subratpradhan/sales-performance-dashboard'
    liveUrl: '', // e.g. Power BI public embed / showcase link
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
