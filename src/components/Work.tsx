import { useState } from 'react';

import { filters, projects } from '../data/portfolio';
import type { Filter, Project } from '../data/portfolio';
import { Icon } from './Icon';
import { ProjectCarousel } from './ProjectCarousel';
import { ProjectDiagram } from './ProjectDiagram';
import { SectionHeading } from './SectionHeading';

function countFor(filter: Filter) {
  return filter === 'All'
    ? projects.length
    : projects.filter((project) => project.categories.includes(filter)).length;
}

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: (slug: string) => void;
}

function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const chips = project.stack.length > 0 ? project.stack : project.focus;

  return (
    <article className={`project-card ${project.featured ? 'project-card--featured' : ''}`.trim()}>
      <div className="project-card__plate">
        {project.images.length > 0 ? (
          <ProjectCarousel
            images={project.images}
            label={project.title}
            onOpen={() => onOpen(project.slug)}
          />
        ) : (
          <ProjectDiagram
            name={project.diagram}
            label={`Schematic illustration for ${project.title}`}
          />
        )}
      </div>

      <div className="project-card__body">
        <p className="project-card__meta">
          <span className="project-card__meta-left">
            <span className="project-card__index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{project.categories[0]}</span>
          </span>
          <span>{project.period}</span>
        </p>

        <h3 className="project-card__title">
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            aria-label={`Open project details: ${project.title}`}
          >
            {project.title}
          </button>
        </h3>

        <p className="project-card__summary">{project.summary}</p>

        {project.featured && project.metrics.length > 0 && (
          <div className="project-card__metrics" aria-label="Key results">
            {project.metrics.slice(0, 2).map((metric) => (
              <p className="metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </p>
            ))}
          </div>
        )}

        <div className="project-card__foot">
          <ul className="tags" aria-label="Tools and focus">
            {chips.slice(0, 2).map((chip) => (
              <li key={chip} className="tag">
                {chip}
              </li>
            ))}
          </ul>
          <span className="project-card__open" aria-hidden="true">
            Open project
            <span className="project-card__open-icon">
              <Icon name="arrow-up-right" size={15} />
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}

export function Work({ onOpenProject }: { onOpenProject: (slug: string) => void }) {
  const [filter, setFilter] = useState<Filter>('All');

  const visibleProjects =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          index="01"
          label="Selected work"
          id="work-title"
          title={
            <>
              Systems that sense, link, and <em>decide.</em>
            </>
          }
          intro="Open any plate for methods, results, and project links."
        />

        <div className="work__toolbar">
          <div className="filters" role="group" aria-label="Filter projects by area">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter ${filter === item ? 'is-active' : ''}`.trim()}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
                <span className="filter__count" aria-hidden="true">
                  {String(countFor(item)).padStart(2, '0')}
                </span>
              </button>
            ))}
          </div>
          <p className="work__count" role="status" aria-live="polite">
            {filter === 'All'
              ? `Showing all ${projects.length} projects`
              : `Showing ${visibleProjects.length} of ${projects.length} projects`}
          </p>
        </div>

        <div className="work__grid">
          {visibleProjects.map((project) => {
            const index = projects.findIndex((item) => item.slug === project.slug);
            return (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                onOpen={onOpenProject}
              />
            );
          })}
        </div>

       
    {/* 
      <p className="work__note">
          Project pages include a slot for the GitHub repository and a slot for files, ready for
          links when they are available.
        </p> 
    */}
        
      </div>
    </section>
  );
}
