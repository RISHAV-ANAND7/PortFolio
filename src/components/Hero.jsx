import { heroMetrics, links, profile } from '../data/portfolio.js'

export default function Hero() {
  return (
    <section className="hero-root" id="home" aria-labelledby="hero-heading">
      <div className="hero-left">
        <div className="hero-badge">
          <span>{profile.availability}</span>
        </div>
        <h1 className="hero-title" id="hero-heading">
          <span className="name-main">{profile.name}</span>
          <span className="name-sub">{profile.role}</span>
        </h1>
        <p className="hero-desc">
          I build distributed backend systems and real-time applications using Node.js, Redis,
          WebSockets, Docker, and observability tooling. My current focus is DSA, system design,
          reliability, and measurable engineering trade-offs.
        </p>
        <div className="hero-cta">
          <a className="btn-node primary" href="#projects">View Projects</a>
          <a className="btn-node" href={profile.resume} target="_blank" rel="noopener noreferrer">View Resume</a>
          <a className="btn-node" href={`mailto:${profile.email}`}>Contact Me</a>
        </div>
        <div className="profile-links" aria-label="Professional profiles">
          <a className="profile-link" href={links.github} target="_blank" rel="noopener noreferrer">
            <span className="link-icon" aria-hidden="true">GH</span><span>GitHub</span>
          </a>
          <a className="profile-link" href={links.linkedin} target="_blank" rel="noopener noreferrer">
            <span className="link-icon" aria-hidden="true">LI</span><span>LinkedIn</span>
          </a>
          <a className="profile-link" href={profile.resume} download>
            <span className="link-icon" aria-hidden="true">PDF</span><span>Download Resume</span>
          </a>
        </div>
      </div>

      <div className="hero-diagram" aria-label="Selected engineering metrics">
        <div className="diagram-grid">
          {heroMetrics.map((metric, index) => (
            <div className={`diag-node ${index === 0 ? 'main' : ''}`} key={metric.label}>
              <span className="node-status" aria-hidden="true" />
              <span className="node-value">{metric.value}</span>
              <span className="node-label">{metric.label}</span>
            </div>
          ))}
        </div>
        <p className="metric-note">Metrics reflect documented project tests and current resume information.</p>
      </div>
    </section>
  )
}
