const ILLUSTRATION_SPECS = {
  'recallme-rag': {
    badge: 'Technical Architecture Illustration · Multimodal RAG',
    nodes: [
      { title: 'Multimodal Capture', sub: 'Notes · Whisper · OCR · PyPDF' },
      { title: 'Dual Indexing', sub: 'ChromaDB Vectors + SQLite FTS5' },
      { title: 'Hybrid Retrieval', sub: 'RRF Fusion + Cross-Encoder' },
      { title: 'Gemini Synthesis', sub: 'Grounded Answer + Citations' },
    ],
  },
  'datamind-agents': {
    badge: 'Technical Architecture Illustration · LangGraph Multi-Agent',
    nodes: [
      { title: 'Supervisor Agent', sub: 'DAG Planner · StateGraph' },
      { title: '8 Specialist Agents', sub: 'Profile · Clean · SQL · ML · Viz' },
      { title: 'HITL & Sandbox', sub: 'SHA-256 Approval · Docker' },
      { title: '11-Layer Verifier', sub: 'Claim Check + PDF/XLSX Reports' },
    ],
  },
  'used-car-ml': {
    badge: 'Technical Pipeline Illustration · Supervised Regression',
    nodes: [
      { title: 'Data Cleaning', sub: 'Missing Values · Outliers' },
      { title: 'Exploratory Analysis', sub: 'Matplotlib · Seaborn Plots' },
      { title: 'Feature Engineering', sub: 'Encoding · Transformations' },
      { title: 'Scikit-learn Models', sub: 'Regression · Evaluation' },
    ],
  },
  'hr-powerbi': {
    badge: 'Technical Workflow Illustration · Power BI Analytics',
    nodes: [
      { title: 'Excel HR Data', sub: 'Employee & Attrition Records' },
      { title: 'Power Query ETL', sub: 'Transformations & Modeling' },
      { title: 'Custom DAX', sub: 'KPI Cards & Workforce Measures' },
      { title: 'Interactive Report', sub: 'Dept · Role · Age Slicers' },
    ],
  },
  'sales-eda': {
    badge: 'Technical Workflow Illustration · Python Sales EDA',
    nodes: [
      { title: 'Raw Sales Data', sub: 'Pandas · NumPy Ingestion' },
      { title: 'Preprocessing', sub: 'Cleaning & Standardization' },
      { title: 'Visual Diagnostics', sub: 'Matplotlib & Seaborn Charts' },
      { title: 'Trend Insights', sub: 'Revenue & Product Patterns' },
    ],
  },
};

export default function ProjectVisual({
  screenshots = [],
  illustrationType,
  compact = false,
}) {
  if (screenshots.length > 0) {
    const primary = screenshots[0];
    return (
      <figure className={`project-visual ${compact ? 'project-visual--compact' : ''}`}>
        <div className="project-visual__frame">
          <img
            src={primary.src}
            alt={primary.alt}
            loading="lazy"
            decoding="async"
            className="project-visual__img"
          />
          <span className="project-visual__tag">Actual Application Screenshot</span>
        </div>
        {!compact && primary.caption && (
          <figcaption className="project-visual__caption">{primary.caption}</figcaption>
        )}
      </figure>
    );
  }

  const spec = ILLUSTRATION_SPECS[illustrationType] || ILLUSTRATION_SPECS['sales-eda'];

  return (
    <div
      className={`project-illustration ${compact ? 'project-illustration--compact' : ''}`}
      role="img"
      aria-label={spec.badge}
    >
      <div className="project-illustration__header">
        <span className="project-illustration__badge">{spec.badge}</span>
      </div>
      <div className="project-illustration__flow">
        {spec.nodes.map((node, index) => (
          <div key={node.title} className="project-illustration__node">
            <span className="project-illustration__step">0{index + 1}</span>
            <span className="project-illustration__title">{node.title}</span>
            <span className="project-illustration__sub">{node.sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
