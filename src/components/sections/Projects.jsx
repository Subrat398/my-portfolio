import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { FolderGit2 } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../../data/portfolioData';
import ProjectCard from '../ui/ProjectCard';
import SectionHeading from '../ui/SectionHeading';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return PROJECTS;
    return PROJECTS.filter((project) =>
      project.filterCategories?.includes(activeFilter)
    );
  }, [activeFilter]);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const standardProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeading
          eyebrowIcon={FolderGit2}
          eyebrow="Featured Projects"
          title="Flagship AI systems &"
          accent="analytics work"
          subtitle="End-to-end projects spanning Multimodal RAG, Multi-Agent Data Analysis, Supervised Machine Learning, Power BI, and Python EDA."
          headingId="projects-heading"
        />

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
                aria-pressed={isActive}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {featuredProjects.length > 0 && (
          <div className="projects__featured-grid">
            <AnimatePresence mode="popLayout">
              {featuredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  featured
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {standardProjects.length > 0 && (
          <div
            className={`projects__grid ${
              featuredProjects.length > 0 ? 'projects__grid--spaced' : ''
            }`}
          >
            <AnimatePresence mode="popLayout">
              {standardProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  featured={false}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
