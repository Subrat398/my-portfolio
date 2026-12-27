import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ProjectVisual from '../components/ui/ProjectVisual';
import TechnologyBadge from '../components/ui/TechnologyBadge';
import { PROJECTS, SITE_META } from '../data/portfolioData';

export default function ProjectDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (project) {
      document.title = `${project.title} | ${SITE_META.title}`;
    } else {
      document.title = `Project Not Found | ${SITE_META.title}`;
    }

    return () => {
      document.title = SITE_META.title;
    };
  }, [project]);

  if (!project) {
    return (
      <section className="section project-detail">
        <div className="container">
          <div className="glass-card not-found-card">
            <h1>Project not found</h1>
            <p>
              The requested case study could not be found. Explore all projects from the portfolio home page.
            </p>
            <button
              type="button"
              onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
              className="btn btn-primary"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Projects</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());

  return (
    <section className="section project-detail" aria-labelledby="project-detail-title">
      <div className="container">
        <div className="project-detail__top-nav">
          <Link
            to="/"
            state={{ scrollTo: 'projects' }}
            className="btn btn-secondary btn-sm"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="project-detail__top-links">
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <Github size={15} aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            )}
            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>

        <motion.header
          className="project-detail__header"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32 }}
        >
          <span className="project-card__category">{project.category}</span>
          <h1 id="project-detail-title" className="project-detail__title">
            {project.title}
          </h1>
          <p className="project-detail__overview">{project.overview}</p>

          <div className="project-detail__tech" aria-label="Technology stack">
            {project.technologies.map((tech) => (
              <TechnologyBadge key={tech} label={tech} />
            ))}
          </div>
        </motion.header>

        <div className="project-detail__visuals">
          {project.screenshots.length > 0 ? (
            <div className="project-gallery">
              {project.screenshots.map((shot) => (
                <figure key={shot.src} className="glass-card project-gallery__item">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    decoding="async"
                    className="project-gallery__img"
                  />
                  <figcaption className="project-gallery__caption">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="glass-card project-detail__illustration-wrap">
              <ProjectVisual
                screenshots={[]}
                illustrationType={project.illustrationType}
              />
            </div>
          )}
        </div>

        <div className="project-detail__grid">
          <article className="glass-card detail-block">
            <div className="detail-block__head">
              <Target size={18} aria-hidden="true" />
              <h2>Problem Statement</h2>
            </div>
            <p className="detail-block__text">{project.problemStatement}</p>
          </article>

          <article className="glass-card detail-block">
            <div className="detail-block__head">
              <Cpu size={18} aria-hidden="true" />
              <h2>Proposed Solution</h2>
            </div>
            <p className="detail-block__text">{project.proposedSolution}</p>
          </article>
        </div>

        <article className="glass-card detail-block detail-block--full">
          <div className="detail-block__head">
            <CheckCircle2 size={18} aria-hidden="true" />
            <h2>Verified Key Features</h2>
          </div>
          <ul className="detail-features">
            {project.verifiedFeatures.map((feature) => (
              <li key={feature} className="detail-features__item">
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="glass-card detail-block detail-block--full">
          <div className="detail-block__head">
            <Layers size={18} aria-hidden="true" />
            <h2>System Architecture &amp; Workflow</h2>
          </div>
          <div className="architecture-steps">
            {project.architectureSteps.map((step) => (
              <div key={step.stage} className="architecture-step">
                <h3 className="architecture-step__title">{step.stage}</h3>
                <p className="architecture-step__detail">{step.detail}</p>
              </div>
            ))}
          </div>
        </article>

        <div className="project-detail__grid">
          <article className="glass-card detail-block">
            <div className="detail-block__head">
              <Layers size={18} aria-hidden="true" />
              <h2>Implementation Details</h2>
            </div>
            <p className="detail-block__text">{project.implementationDetails}</p>
          </article>

          <article className="glass-card detail-block">
            <div className="detail-block__head">
              <ShieldCheck size={18} aria-hidden="true" />
              <h2>Evaluation &amp; Verification</h2>
            </div>
            <p className="detail-block__text">{project.evaluationNotes}</p>
          </article>
        </div>

        <div className="project-detail__bottom">
          <Link
            to="/"
            state={{ scrollTo: 'projects' }}
            className="btn btn-secondary"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Github size={16} aria-hidden="true" />
              <span>Explore Repository on GitHub</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
