import React from 'react';
import { experience } from '../content/experience';
import { ui } from '../content/ui';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Experience() {
  const ref = useScrollReveal();

  return (
    <section id="experience" ref={ref} className="rv section container">
      <div className="hw-label" style={{ marginBottom: 32 }}>
        <span className="hw-led" /> {ui.experience.label}
      </div>

      <h2 className="experience__title">{ui.experience.title}</h2>

      <ol className="experience__list">
        {experience.map((job) => (
          <li key={job.company} className="hw-panel card experience-card">
            <span className="hw-screw" style={{ top: 10, left: 10 }} />
            <span className="hw-screw" style={{ top: 10, right: 10 }} />

            <header className="experience-card__head">
              <span className="experience-card__period">{job.period}</span>
              <h3 className="experience-card__role">
                {job.role}
                <span className="experience-card__company">{job.company}</span>
              </h3>
              {job.summary && <p className="experience-card__summary">{job.summary}</p>}
            </header>

            <ul className="experience-card__highlights">
              {job.highlights.map((item) => (
                <li key={item.text}>
                  {item.context && <span className="experience-card__context">{item.context}</span>}
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>

            {job.stack && job.stack.length > 0 && (
              <ul className="project-card__stack" aria-label={ui.experience.stackLabel}>
                {job.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
