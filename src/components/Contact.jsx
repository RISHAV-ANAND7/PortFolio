import SectionMeta from './SectionMeta.jsx'
import { links, profile } from '../data/portfolio.js'

export default function Contact() {
  return (
    <section id="contact" data-section="05" className="section-root reveal" aria-labelledby="contact-heading">
      <div className="section-connector" aria-hidden="true" />
      <SectionMeta index="05" label="CONTACT" />
      <div className="contact-zone">
        <h2 className="contact-heading" id="contact-heading">Let’s discuss an engineering opportunity</h2>
        <p className="contact-copy">
          I am currently preparing for software engineering internships and 2027 graduate roles. Email is the best way to reach me.
        </p>
        <a href={`mailto:${profile.email}`} className="contact-email-block">
          <span className="email-addr">{profile.email}</span>
          <span className="email-meta">Vadodara, Gujarat · open to internship and graduate SDE opportunities</span>
        </a>
        <div className="contact-links-row">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="contact-link-node">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link-node">LinkedIn</a>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="contact-link-node">View Resume</a>
          <a href={profile.resume} download className="contact-link-node">Download Resume</a>
        </div>
      </div>
    </section>
  )
}
