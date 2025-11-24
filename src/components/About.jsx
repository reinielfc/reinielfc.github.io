const focusAreas = [
  <>API-first design with clear contracts and documentation</>,
  <>Reliable deployments via <strong>CI/CD</strong> (<strong>Jenkins</strong>, <strong>GitHub Actions</strong>) and checks</>,
  <>Observability and log hygiene for faster incident response (<strong>Splunk</strong>)</>,
  <>TDD and refactors that keep services maintainable</>,
]

export default function About() {
  return (
    <section className="section" id="about">
      <div className="content">
        <div className="section-header">
          <p className="eyebrow">About</p>
          <h2>How I work</h2>
          <p className="section-lead">
            Software engineer focused on <strong>Java</strong> and <strong>REST APIs</strong> with a growing full-stack
            toolkit. I like building reliable systems with teams that value feedback loops, readable code, and thoughtful
            testing.
          </p>
        </div>
        <div className="about-grid">
          <p>
            Background: <strong>Java</strong>, <strong>Spring Boot</strong>, <strong>WebSphere</strong>, and{' '}
            <strong>IBM Db2</strong> in enterprise settings, with hands-on <strong>CI/CD</strong>, <strong>TDD</strong>,
            and <strong>Docker</strong> from day-to-day delivery. I’m also growing full-stack skills with <strong>React</strong> and keep docs close to the work so teams can move fast.
          </p>
          <ul className="plain-list">
            {focusAreas.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
