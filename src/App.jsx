import Hero from './components/Hero'
import Work from './components/Work'
import Projects from './components/Projects'
import About from './components/About'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="page">
      <header className="page-header">
        <div className="content header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              RF
            </span>
            <span className="brand-name">Reiniel Fernandez</span>
          </div>
          <nav className="nav">
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a
              className="button small"
              href="/Reiniel-Fernandez-Java-Software-Engineer-Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Resume
            </a>
          </nav>
        </div>
      </header>
      <main>
        <Hero />
        <Work />
        <Projects />
        <About />
      </main>
      <Footer />
    </div>
  )
}

export default App
