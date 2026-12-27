import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">{PERSONAL_INFO.name}</span>
          <span className="footer__role">{PERSONAL_INFO.roleTitle}</span>
          <span className="footer__copy">
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </span>
        </div>

        <div className="footer__socials" aria-label="Social and contact links">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
            aria-label="Subrat Pradhan on GitHub"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
            aria-label="Subrat Pradhan on LinkedIn"
          >
            <Linkedin size={17} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="footer__social-link"
            aria-label="Email Subrat Pradhan"
          >
            <Mail size={17} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="btn btn-secondary btn-sm footer__top-btn"
          aria-label="Back to top"
        >
          <ArrowUp size={15} aria-hidden="true" />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
}
