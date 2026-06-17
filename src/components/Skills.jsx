import SectionMeta from './SectionMeta.jsx'
import { skillGroups } from '../data/portfolio.js'

export default function Skills() {
  return (
    <section id="skills" data-section="02" className="section-root reveal" aria-labelledby="skills-heading">
      <div className="section-connector" aria-hidden="true" />
      <SectionMeta index="02" label="TECHNICAL_STACK" />
      <h2 className="section-heading" id="skills-heading">Skills demonstrated through projects and coursework</h2>
      <div className="skills-cluster">
        {skillGroups.map((group) => (
          <article key={group.id} className={`skill-cluster ${group.wide ? 'wide' : ''}`}>
            <div className="cluster-id">{group.id}</div>
            <h3 className="cluster-title">{group.title}</h3>
            <div className="cluster-tags">
              {group.tags.map((tag) => <span key={tag} className="cluster-tag">{tag}</span>)}
            </div>
            <p className="cluster-conn">{group.note}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
