import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data';

const filters = ['All', ...new Set(projects.flatMap((p) => p.tech))];

function Projects() {
  const [filter, setFilter] = useState('All');
  const visible = projects.filter((p) => filter === 'All' || p.tech.includes(filter));

  return (
    <>
      <h1>Projects</h1>
      <div className="filters" role="group" aria-label="Filter by technology">
        {filters.map((name) => (
          <button key={name} type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>{name}</button>
        ))}
      </div>
      <div className="grid">
        {visible.map((p) => (
          <article className="card" key={p.id}>
            <h2><Link to={`/projects/${p.id}`}>{p.title}</Link></h2>
            <p>{p.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}

export default Projects;
