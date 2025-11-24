export default function Hero() {
  return (
    <section className="section hero" id="home">
      <div className="content hero-content">
        <p className="eyebrow">Software engineer · Java · REST APIs · Spring Boot</p>
        <h1>Reiniel Fernandez</h1>
        <p className="lead">
          Java backend engineer focused on <strong>REST APIs</strong>, <strong>Spring Boot</strong>, and <strong>CI/CD</strong>.
          Modernized <strong>WebSphere</strong> services, migrated SOAP to REST, and keep releases predictable with{' '}
          <strong>Jenkins</strong>, <strong>GitHub Actions</strong>, and solid testing habits.
        </p>
        <div className="hero-actions">
          <a
            className="button primary"
            href="/Reiniel-Fernandez-Java-Software-Engineer-Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Download resume
          </a>
          <a className="button ghost" href="mailto:contact@reinielfc.me">
            Email me
          </a>
        </div>
        <div className="pill-row">
          <span className="pill"><strong>Spring Boot</strong></span>
          <span className="pill"><strong>REST API design</strong></span>
          <span className="pill"><strong>Jenkins &amp; GitHub Actions</strong></span>
          <span className="pill"><strong>WebSphere · IBM Db2</strong></span>
          <span className="pill"><strong>TDD &amp; CI/CD</strong></span>
        </div>
      </div>
    </section>
  )
}
