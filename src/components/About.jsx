import { motion } from 'framer-motion';
import { Brain, Code, Database, GraduationCap, User } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';

const HIGHLIGHT_ICONS = [GraduationCap, Code, Database, Brain];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <User size={14} aria-hidden="true" />
            <span>About Me</span>
          </span>
          <h2 id="about-heading" className="section-title">
            Turning data and code into{' '}
            <span className="gradient-text">practical solutions</span>
          </h2>
          <p className="section-subtitle">
            Combining software engineering fundamentals with analytical curiosity and modern AI workflows.
          </p>
        </div>

        <div className="about__grid">
          <motion.div
            className="glass-card about__story"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
          >
            {ABOUT_CONTENT.paragraphs.map((text, index) => (
              <p key={index} className="about__paragraph">
                {text}
              </p>
            ))}
          </motion.div>

          <div className="about__highlights">
            {ABOUT_CONTENT.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.article
                  key={item.label}
                  className="glass-card highlight-card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                >
                  <div className="highlight-card__icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <span className="highlight-card__label">{item.label}</span>
                  <h3 className="highlight-card__value">{item.value}</h3>
                  <p className="highlight-card__detail">{item.detail}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
