import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeading
          eyebrowIcon={GraduationCap}
          eyebrow="Education"
          title="Academic"
          accent="qualifications"
          headingId="education-heading"
        />

        <div className="education__timeline">
          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.id}
              className="glass-card edu-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <div className="edu-card__header">
                <div className="edu-card__badge-group">
                  <div className="edu-card__icon" aria-hidden="true">
                    <GraduationCap size={19} />
                  </div>
                  <span className="edu-card__level">{item.level}</span>
                </div>

                <span className="edu-card__period">
                  <Calendar size={13} aria-hidden="true" />
                  <span>{item.period}</span>
                </span>
              </div>

              <h3 className="edu-card__degree">{item.degree}</h3>
              <p className="edu-card__institution">{item.institution}</p>

              <div className="edu-card__footer">
                <span className="edu-card__cgpa-label">{item.scoreLabel}</span>
                <span className="edu-card__cgpa-value">{item.scoreValue}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
