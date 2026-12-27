import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Eye, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const [interestIndex, setInterestIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || PERSONAL_INFO.interests.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % PERSONAL_INFO.interests.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const scrollToSection = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{PERSONAL_INFO.availability}</span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m{' '}
            <span className="gradient-text">{PERSONAL_INFO.name}</span>
          </h1>

          <p className="hero__headline">{PERSONAL_INFO.roleTitle}</p>

          <p className="hero__intro">{PERSONAL_INFO.heroDescription}</p>

          <div className="hero__cta">
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects')}
              className="btn btn-primary"
            >
              <span>Explore My Projects</span>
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

            <button
              type="button"
              onClick={onOpenResume}
              className="btn btn-ghost"
              aria-label="Preview Resume PDF"
            >
              <Eye size={16} aria-hidden="true" />
              <span>Preview</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="btn btn-ghost"
            >
              <Mail size={16} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero__socials" aria-label="Direct links">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="Subrat Pradhan on GitHub"
            >
              <Github size={17} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="Subrat Pradhan on LinkedIn"
            >
              <Linkedin size={17} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="social-icon-btn"
              aria-label="Email Subrat Pradhan"
            >
              <Mail size={17} aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="profile-frame">
            <div className="profile-frame__media">
              <img
                src="/profile-720.jpg"
                srcSet="/profile-480.jpg 480w, /profile-720.jpg 720w"
                sizes="(max-width: 900px) 280px, 340px"
                alt={PERSONAL_INFO.profileAlt}
                width="420"
                height="462"
                fetchPriority="high"
                decoding="async"
                className="profile-frame__img"
              />
            </div>

            <div className="profile-frame__footer">
              <span className="profile-frame__focus-label">Focus Area</span>
              <div className="profile-frame__ticker" aria-live="polite">
                {prefersReducedMotion ? (
                  <span className="profile-frame__interest">
                    {PERSONAL_INFO.interests[0]}
                  </span>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={PERSONAL_INFO.interests[interestIndex]}
                      className="profile-frame__interest"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                    >
                      {PERSONAL_INFO.interests[interestIndex]}
                    </motion.span>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
