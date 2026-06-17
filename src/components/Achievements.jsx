import SectionMeta from './SectionMeta.jsx'
import { achievements, certifications } from '../data/portfolio.js'

export default function Achievements() {
  return (
    <section id="achievements" data-section="04" className="section-root reveal" aria-labelledby="achievements-heading">
      <div className="section-connector" aria-hidden="true" />
      <SectionMeta index="04" label="ACHIEVEMENTS" />
      <h2 className="section-heading" id="achievements-heading">Competitive programming, education, and certifications</h2>
      <div className="events-log">
        {achievements.map((achievement) => (
          <article key={`${achievement.date}-${achievement.title}`} className="event-row">
            <time className="event-timestamp">{achievement.date}</time>
            <div className="event-data">
              <h3 className="event-title">{achievement.title}</h3>
              <p className="event-detail">{achievement.detail}</p>
            </div>
            <span className="event-severity">{achievement.type}</span>
          </article>
        ))}
      </div>

      <div className="education-block">
        <article className="edu-node">
          <span className="edu-period">2023 — 2027</span>
          <div className="edu-content">
            <h3>Bachelor of Technology in Computer Science and Engineering</h3>
            <div className="edu-org">Parul Institute of Technology, Parul University — Vadodara, Gujarat</div>
            <p className="education-description">
              Coursework and independent study cover data structures and algorithms, object-oriented programming,
              databases, operating systems, computer networks, software engineering, cloud foundations, and system design.
            </p>
            <div className="edu-certs" aria-label="Certifications">
              {certifications.map((certification) => <span key={certification} className="edu-cert">{certification}</span>)}
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
