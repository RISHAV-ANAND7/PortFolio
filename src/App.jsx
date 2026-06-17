import NetworkCanvas from './components/NetworkCanvas.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import Navigation from './components/Navigation.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Achievements from './components/Achievements.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useReveal } from './hooks/useReveal.js'

function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <NetworkCanvas />
      <div className="grid-overlay" aria-hidden="true" />
      <CustomCursor />
      <Navigation />
      <main className="content-wrapper" id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
