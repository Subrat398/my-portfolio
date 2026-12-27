import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Github, Info } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function Projects() {
  const [noticeProjectId, setNoticeProjectId] = useState(null);

  const handlePlaceholderClick = (projectId) => {
    setNoticeProjectId((prev) => (prev === projectId ? null : projectId));
  };

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderGit2 size={14} aria-hidden="true" />
            <span>Featured Projects</span>
          </span>
          <h2 id="projects-heading" className="section-title">
            Selected work &amp;{' '}
            <span className="gradient-text">applied builds</span>
          </h2>
          <p className="section-subtitle">
            Hands-on projects across Multimodal RAG, Agentic AI, Machine Learning, Power BI dashboards, and Python Data Analysis.
          </p>
        </div>

        <div className="projects__grid">
          {PROJECTS.map((project, idx) => {
            const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
            const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());
            const showingNotice = noticeProjectId === project.id;

            return (
              <motion.article
                key={project.id}
                className="glass-card project-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.38, delay: idx * 0.06 }}
              >
                <div className="project-card__top">
                  <span className="project-card__category">{project.category}</span>
                  <span className="project-card__index">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>

                <p className="project-card__desc">{project.description}</p>

                {project.highlights?.length > 0 && (
                  <ul className="project-card__highlights">
                    {project.highlights.map((point) => (
                      <li key={point} className="project-card__highlight">
                        <span className="project-card__bullet" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="project-card__tech" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  {hasGithub ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handlePlaceholderClick(project.id)}
                      aria-expanded={showingNotice}
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>GitHub Link</span>
                    </button>
                  )}

                  {hasLive ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => handlePlaceholderClick(project.id)}
                      aria-expanded={showingNotice}
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Live Demo</span>
                    </button>
                  )}
                </div>

                {showingNotice && (!hasGithub || !hasLive) && (
                  <p className="project-card__notice" role="status">
                    <Info
                      size={13}
                      aria-hidden="true"
                      style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
                    />
                    Placeholder button: add your <code>githubUrl</code> or{' '}
                    <code>liveUrl</code> in <code>src/data/portfolioData.js</code>.
                  </p>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
