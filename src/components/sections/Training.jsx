import { motion } from 'framer-motion';
import { BookOpen, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { TRAINING } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

export default function Training() {
  return (
    <section id="training" className="section" aria-labelledby="training-heading">
      <div className="container">
        <SectionHeading
          eyebrowIcon={BookOpen}
          eyebrow="Training"
          title="Structured technical"
          accent="training"
          subtitle="Applied hands-on training in Python, SQL, statistics, machine learning, deep learning, and business intelligence."
          headingId="training-heading"
        />

        <div className="training__list">
          {TRAINING.map((item, idx) => (
            <motion.article
              key={item.id}
              className="glass-card training-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <div className="training-card__header">
                <div>
                  <span className="training-card__badge">{item.badge}</span>
                  <h3 className="training-card__title">{item.title}</h3>
                  <p className="training-card__org">
                    <MapPin size={14} aria-hidden="true" />
                    <span>{item.organization}</span>
                  </p>
                </div>

                <span className="training-card__period">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{item.period}</span>
                </span>
              </div>

              <p className="training-card__desc">{item.description}</p>

              <ul className="training-card__highlights" aria-label="Training focus areas">
                {item.highlights.map((point) => (
                  <li key={point} className="training-card__highlight">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
