import React from 'react';
import { projects } from '../content/projects';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollVars } from '../hooks/useScrollVars';

export default function Projects() {
  const ref = useScrollReveal();
  useScrollVars(ref);

  return (
    <section id="projects" ref={ref} className="rv section container">
      <div className="hw-label" style={{ marginBottom: 32 }}>
        <span className="hw-led" /> Projetos {'//'} Seleção
      </div>

      <h2 className="projects__title">Projetos</h2>

      <div className="repo-grid">
        {projects.map((project, i) => (
          <div key={project.slug} className="repo-cell" style={{ '--lane': i % 3 } as React.CSSProperties}>
            <article className="hw-panel card repo-card project-card">
              <span className="hw-screw" style={{ top: 10, left: 10 }} />
              <span className="hw-screw" style={{ top: 10, right: 10 }} />

              <header className="project-card__head">
                <h3 className="project-card__name">{project.name}</h3>
                <span className={`badge ${project.status === 'No ar' ? 'badge-live' : ''}`}>
                  {project.status}
                </span>
              </header>

              <p className="project-card__summary">{project.summary}</p>

              <ul className="project-card__stack" aria-label="Tecnologias">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <footer className="project-card__links">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    Ver ao vivo ↗
                  </a>
                )}
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  Código ↗
                </a>
              </footer>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
