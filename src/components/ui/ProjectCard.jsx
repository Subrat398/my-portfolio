import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectVisual from './ProjectVisual';
import TechnologyBadge from './TechnologyBadge';

export default function ProjectCard({ project, index, featured = false }) {
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());

  return (
    <motion.article
      layout
      className={`glass-card project-card ${featured ? 'project-card--featured' : ''}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.28, delay: index * 0.04 }}
    >
      <div className="project-card__media">
        <ProjectVisual
          screenshots={project.screenshots}
          illustrationType={project.illustrationType}
          compact={!featured}
        />
      </div>

      <div className="project-card__content">
        <div className="project-card__top">
          <span className="project-card__category">{project.category}</span>
          {featured && <span className="project-card__flagship">Flagship Project</span>}
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.overview}</p>

        {featured && project.verifiedFeatures?.length > 0 && (
          <ul className="project-card__highlights">
            {project.verifiedFeatures.slice(0, 4).map((feature) => (
              <li key={feature} className="project-card__highlight">
                <span className="project-card__bullet" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {!featured && project.verifiedFeatures?.length > 0 && (
          <ul className="project-card__highlights">
            {project.verifiedFeatures.slice(0, 2).map((feature) => (
              <li key={feature} className="project-card__highlight">
                <span className="project-card__bullet" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="project-card__tech" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <TechnologyBadge key={tech} label={tech} />
          ))}
        </div>

        <div className="project-card__actions">
          <Link to={`/projects/${project.slug}`} className="btn btn-primary btn-sm">
            <span>View Project Details</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>

          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}

          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
