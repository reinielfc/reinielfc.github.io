const roles = [
  {
    company: 'TD Bank',
    role: 'Software Engineer',
    location: 'Fort Lauderdale, FL',
    period: 'Jan 2023 — Jan 2025',
    summary: (
      <>
        Modernized a <strong>WebSphere</strong>-based internal app used by TD employees to process credit applications.
      </>
    ),
    highlights: [
      <>
        Migrated legacy SOAP WebServices to <strong>REST APIs</strong>, improving integration and maintainability.
      </>,
      <>
        Handled <strong>Jenkins</strong> deployments and monitored <strong>Splunk</strong> during release nights to keep
        rollouts stable.
      </>,
      <>
        Built <strong>Confluence/ConfiForms</strong> tooling to streamline team placement workflows.
      </>,
      <>
        Fixed bugs and raised test coverage across shared backend services within an <strong>Agile</strong> team.
      </>,
    ],
  },
  {
    company: 'Strategio',
    role: 'Technologist',
    location: 'Remote',
    period: 'Nov 2022 — Jan 2025',
    summary: (
      <>
        Intensive simulator focused on <strong>enterprise technologies</strong>, <strong>DevOps</strong>, and client
        delivery.
      </>
    ),
    highlights: [
      <>
        Built <strong>CI/CD</strong> pipelines with <strong>Jenkins</strong> and <strong>GitHub Actions</strong> to
        automate build/test workflows.
      </>,
      <>Applied <strong>TDD</strong> habits to ship reliable services and strengthen maintainability.</>,
      <>
        Collaborated in a remote <strong>Agile</strong> environment, emphasizing communication and delivery consistency.
      </>,
      <>
        Developed skills across <strong>Java</strong>, <strong>Python</strong>, <strong>SQL</strong>, and{' '}
        <strong>Infrastructure as Code</strong>.
      </>,
    ],
  },
]

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="content">
        <div className="section-header">
          <p className="eyebrow">Experience</p>
          <h2>Recent work</h2>
          <p className="section-lead">
            Roles where I shipped features, stabilized services, and collaborated across teams.
          </p>
        </div>
        <div className="card-grid">
          {roles.map((role) => (
            <article className="card" key={`${role.company}-${role.role}`}>
              <div className="card-meta">
                <div>
                  <p className="card-kicker">{role.company}</p>
                  <h3>{role.role}</h3>
                  <p className="card-location">{role.location}</p>
                </div>
                <span className="tag">{role.period}</span>
              </div>
              <p className="card-summary">{role.summary}</p>
              <ul className="plain-list">
                {role.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
