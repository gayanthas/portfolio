import { useState } from 'react';
import Section from '../ui/Section.jsx';
import ProjectCard from './ProjectCard.jsx';
import { projects } from '../../data/content.js';

const tags = ['All', ...new Set(projects.flatMap((p) => p.tags))];

export default function WorkSection() {
  const [filter, setFilter] = useState('All');
  const shown = projects.filter((p) => filter === 'All' || p.tags.includes(filter));
  return (
    <Section id="projects" title="Projects">
      {projects.length === 0 ? (
        <p className="empty">Projects coming soon.</p>
      ) : (
        <>
          {tags.length > 2 && (
            <div className="filters" role="group" aria-label="Filter projects by tool">
              {tags.map((t) => <button key={t} className="filter" aria-pressed={filter === t} onClick={() => setFilter(t)}>{t}</button>)}
            </div>
          )}
          <div className="grid" key={filter}>
            {shown.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
          </div>
        </>
      )}
    </Section>
  );
}
