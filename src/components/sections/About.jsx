import { motion } from 'framer-motion';
import { BarChart3, Bot, Code2, Cpu, Sparkles, User } from 'lucide-react';
import { ABOUT_CONTENT } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

const AREA_ICONS = [Code2, BarChart3, Cpu, Sparkles, Bot];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeading
          eyebrowIcon={User}
          eyebrow="About Me"
          title="Building data-driven"
          accent="AI systems"
          headingId="about-heading"
        />

        <div className="about__grid">
          <motion.div
            className="glass-card about__story"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
          >
            <p className="about__summary">{ABOUT_CONTENT.summary}</p>
          </motion.div>

          <div className="about__areas">
            {ABOUT_CONTENT.focusAreas.map((area, idx) => {
              const Icon = AREA_ICONS[idx % AREA_ICONS.length];
              return (
                <motion.article
                  key={area.title}
                  className="glass-card focus-area-card"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <div className="focus-area-card__icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <div className="focus-area-card__body">
                    <h3 className="focus-area-card__title">{area.title}</h3>
                    <p className="focus-area-card__detail">{area.detail}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
