import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';

export default function Hero() {
  const scrollToSection = (event, id) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="container hero__grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{PERSONAL_INFO.availability}</span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m{' '}
            <span className="gradient-text">{PERSONAL_INFO.name}</span>
          </h1>

          <p className="hero__headline">{PERSONAL_INFO.headline}</p>

          <p className="hero__intro">{PERSONAL_INFO.heroIntro}</p>

          <div className="hero__cta">
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects')}
              className="btn btn-primary"
            >
              <span>View My Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFileName}
              className="btn btn-secondary"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="btn btn-ghost"
            >
              <Mail size={16} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero__socials">
            <span className="hero__socials-label">Connect:</span>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="Subrat Pradhan on GitHub"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="Subrat Pradhan on LinkedIn"
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="profile-frame">
            <div className="profile-frame__media">
              <img
                src={PERSONAL_INFO.profileImage}
                alt={PERSONAL_INFO.profileAlt}
                className="profile-frame__img"
              />
            </div>
            <div className="profile-frame__footer">
              <div className="profile-frame__meta">
                <span className="profile-frame__name">{PERSONAL_INFO.name}</span>
                <span className="profile-frame__sub">Python · ML · Agentic AI</span>
              </div>
              <span className="profile-frame__pill">MCA &apos;26</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
