import { useEffect, useState } from 'react'
import { links } from '../data/portfolio.js'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 768) setOpen(false)
    }
    window.addEventListener('resize', closeOnResize)
    return () => window.removeEventListener('resize', closeOnResize)
  }, [])

  return (
    <nav className="nav-root" aria-label="Primary navigation">
      <a className="nav-node" href="#home" aria-label="Go to top">
        <span className="status-ring" aria-hidden="true" />
        <span>RISHAV_ANAND // PORTFOLIO</span>
      </a>

      <button
        type="button"
        className="mobile-menu-button"
        aria-expanded={open}
        aria-controls="primary-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">Toggle navigation menu</span>
        <span aria-hidden="true">{open ? 'CLOSE' : 'MENU'}</span>
      </button>

      <div id="primary-menu" className={`nav-menu ${open ? 'is-open' : ''}`}>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a className="nav-link" href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="profile-links-nav" aria-label="Profile links">
          <a className="profile-nav-link" href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="profile-nav-link" href={links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </nav>
  )
}
