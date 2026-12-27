import { motion } from 'framer-motion';

export default function SkillCard({ category, icon: Icon, index }) {
  return (
    <motion.article
      className="glass-card skill-card"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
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

      <ul className="skill-tags" aria-label={`${category.title} skills`}>
        {category.skills.map((skill) => (
          <li key={skill} className="skill-tag">
            {skill}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
