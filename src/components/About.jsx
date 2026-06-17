import SectionMeta from './SectionMeta.jsx'
import { profile } from '../data/portfolio.js'

export default function About() {
  return (
    <section id="about" data-section="01" className="section-root reveal" aria-labelledby="about-heading">
      <div className="section-connector" aria-hidden="true" />
      <SectionMeta index="01" label="ABOUT" />
      <div className="about-grid">
        <div className="about-text">
          <h2 id="about-heading">Backend systems with explicit trade-offs</h2>
          <p>
            I am a B.Tech Computer Science student at Parul University, focused on backend
            engineering, distributed systems, and real-time applications. I have built a Redis-backed
            distributed rate limiter, a collaborative editor using a custom RGA CRDT, and WebSocket-based
            tracking systems.
          </p>
          <p>
            I enjoy studying concurrency, consistency, fault tolerance, observability, and the design
            decisions behind scalable software. My goal is to support every portfolio claim with code,
            tests, architecture notes, or reproducible measurements.
          </p>
          <div className="about-metrics" aria-label="Current focus areas">
            <div className="about-metric"><span className="am-label">primary_focus</span><span className="am-value">Backend</span><span className="am-trend">distributed systems</span></div>
            <div className="about-metric"><span className="am-label">problem_solving</span><span className="am-value">Java</span><span className="am-trend">DSA + contests</span></div>
            <div className="about-metric"><span className="am-label">graduation</span><span className="am-value">2027</span><span className="am-trend">B.Tech CSE</span></div>
            <div className="about-metric"><span className="am-label">contest_highlight</span><span className="am-value">#1461</span><span className="am-trend">Weekly Contest 494</span></div>
          </div>
        </div>
        <dl className="spec-panel">
          <div className="spec-row"><dt className="spec-key">LOCATION</dt><dd className="spec-val">{profile.location}</dd></div>
          <div className="spec-row"><dt className="spec-key">EDUCATION</dt><dd className="spec-val">{profile.education}</dd></div>
          <div className="spec-row"><dt className="spec-key">GRADUATION</dt><dd className="spec-val">{profile.graduation}</dd></div>
          <div className="spec-row"><dt className="spec-key">INTERESTS</dt><dd className="spec-val">Backend, distributed systems</dd></div>
          <div className="spec-row"><dt className="spec-key">CURRENT STUDY</dt><dd className="spec-val">DSA, system design, DevOps</dd></div>
          <div className="spec-row"><dt className="spec-key">OPPORTUNITIES</dt><dd className="spec-val">Internships, graduate SDE roles</dd></div>
        </dl>
      </div>
    </section>
  )
}
