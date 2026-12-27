import {
  BarChart3,
  Bot,
  Code2,
  Cpu,
  LineChart,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import SkillCard from '../ui/SkillCard';

const ICON_MAP = {
  Code2,
  BarChart3,
  LineChart,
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
        <SectionHeading
          eyebrowIcon={Wrench}
          eyebrow="Technical Skills"
          title="Core engineering &"
          accent="AI stack"
          subtitle="Structured capabilities across Python, SQL, data analytics, machine learning, deep learning, RAG, and multi-agent systems."
          headingId="skills-heading"
        />

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            return (
              <SkillCard
                key={category.id}
                category={category}
                icon={Icon}
                index={idx}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
