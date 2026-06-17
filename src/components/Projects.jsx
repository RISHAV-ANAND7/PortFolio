import SectionMeta from './SectionMeta.jsx'
import ProjectVisual from './ProjectVisual.jsx'
import { projects } from '../data/portfolio.js'

export default function Projects() {
  return (
    <section id="projects" data-section="03" className="section-root reveal" aria-labelledby="projects-heading">
      <div className="section-connector" aria-hidden="true" />
      <SectionMeta index="03" label="SELECTED_PROJECTS" />
      <h2 className="section-heading" id="projects-heading">Selected engineering work</h2>
      <div className="projects-matrix">
        {projects.map((project, index) => (
          <article key={project.id} data-project={String(index + 1).padStart(2, '0')} className="project-node">
            <div className="pn-header">
              <span className="pn-id">{project.id}</span>
              <span className="pn-status">{project.status}</span>
            </div>
            <ProjectVisual type={project.visual} />
            <div className="pn-body">
              <h3 className="pn-title">{project.title}</h3>
              <p className="pn-desc"><strong>Problem and design:</strong> {project.summary}</p>
              <p className="pn-desc"><strong>My contribution:</strong> {project.contribution}</p>
              <p className="pn-desc"><strong>Result:</strong> {project.result}</p>
            </div>
            <div className="pn-metrics">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="pn-metric">
                  <span className="pnm-val">{metric.value}</span>
                  <span className="pnm-label">{metric.label}</span>
                </div>
              ))}
            </div>
            <div className="pn-footer tech-list">
              {project.technologies.map((technology) => <span key={technology} className="pn-tech">{technology}</span>)}
            </div>
            <div className="pn-footer project-actions">
              <a href={project.repository} target="_blank" rel="noopener noreferrer" className="text-link">Source code</a>
              {project.architecture && <a href={project.architecture} target="_blank" rel="noopener noreferrer" className="text-link">Architecture</a>}
              {project.testing && <a href={project.testing} target="_blank" rel="noopener noreferrer" className="text-link">Testing notes</a>}
            </div>
          </article>
        ))}
      </div>
      <p className="project-disclosure">
        Benchmark figures are environment-dependent. Repository documentation contains the associated setup and test commands where available.
      </p>
    </section>
  )
}
