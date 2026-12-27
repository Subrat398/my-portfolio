import { motion } from 'framer-motion';
import {
  BarChart3,
  Bot,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  Code2,
  BarChart3,
  Layers,
  Cpu,
  Sparkles,
  Bot,
  Wrench,
  Terminal,
};

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Wrench size={14} aria-hidden="true" />
            <span>Technical Skills</span>
          </span>
          <h2 id="skills-heading" className="section-title">
            Tools &amp; technologies I{' '}
            <span className="gradient-text">build with</span>
          </h2>
          <p className="section-subtitle">
            A structured toolkit spanning Python, SQL, data analytics, machine learning, deep learning, RAG, and agentic AI workflows.
          </p>
        </div>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            return (
              <motion.article
                key={category.id}
                className="glass-card skill-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <div className="skill-card__head">
                  <div
                    className={`skill-card__icon skill-card__icon--${category.accent}`}
                    aria-hidden="true"
                  >
                    <Icon size={20} />
                  </div>
                  <h3 className="skill-card__title">{category.title}</h3>
                </div>

                <p className="skill-card__desc">{category.description}</p>

                <ul className="skill-tags" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li key={skill} className="skill-tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
