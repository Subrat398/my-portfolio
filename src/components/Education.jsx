import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <GraduationCap size={14} aria-hidden="true" />
            <span>Education</span>
          </span>
          <h2 id="education-heading" className="section-title">
            Academic{' '}
            <span className="gradient-text">foundation</span>
          </h2>
          <p className="section-subtitle">
            Formal computer applications training building strong software engineering and analytical problem-solving skills.
          </p>
        </div>

        <div className="education__timeline">
          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.id}
              className="glass-card edu-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: idx * 0.08 }}
            >
              <div className="edu-card__header">
                <div className="edu-card__badge-group">
                  <div className="edu-card__icon" aria-hidden="true">
                    <GraduationCap size={20} />
                  </div>
                  <span className="edu-card__level">{item.status}</span>
                </div>

                <span className="edu-card__period">
                  <Calendar size={13} aria-hidden="true" />
                  <span>{item.period}</span>
                </span>
              </div>

              <h3 className="edu-card__degree">{item.degree}</h3>
              <p className="edu-card__institution">{item.institution}</p>
              <p className="edu-card__focus">{item.focus}</p>

              <div className="edu-card__footer">
                <span className="edu-card__cgpa-label">Academic Performance</span>
                <span className="edu-card__cgpa-value">
                  {item.scoreLabel}: {item.scoreValue}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
