import { projects, skills } from '../data/content'

export default function Projects() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 12rem)' }}>
      <div style={{ marginTop: 'auto', marginBottom: 'auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', fontWeight: 700 }}>Projects</h2>
      
      <div>
        {projects.map((project, index) => (
          <div key={index} className="content-item">
            <h3 className="content-title">{project.title}</h3>
            <div className="content-details">
              <p className="content-meta">{project.tech.join(' · ')}</p>
              <ul className="content-desc">
                {project.description.map((point) => <li key={point}>{point}</li>)}
              </ul>
              {(project.github || project.demo) && (
                <div className="project-links">
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer">Code ↗</a>}
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Dashboard ↗</a>}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <section>
        <h3 className="content-title">Technical skills</h3>
        <dl className="content-details content-desc">
          {skills.map(([label, items]) => (
            <div key={label} style={{ marginBottom: '0.75rem' }}>
              <dt><strong>{label}</strong></dt>
              <dd style={{ margin: 0 }}>{items}</dd>
            </div>
          ))}
        </dl>
      </section>
      </div>
    </div>
  )
}
