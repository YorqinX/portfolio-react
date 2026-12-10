import { Link, useParams } from 'react-router-dom';
import { projects } from '../data';

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <p>Project not found. <Link to="/projects">Back to projects</Link></p>;
  }

  return (
    <>
      <h1>{project.title}</h1>
      <ul className="chips">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
      <p>{project.description}</p>
      {/* These leave the app, so they are normal links. */}
      <p><a href={project.github}>Code on GitHub</a></p>
      {project.demo && <p><a href={project.demo}>Live demo</a></p>}
      <Link to="/projects">← Back to projects</Link>
    </>
  );
}

export default ProjectDetail;
