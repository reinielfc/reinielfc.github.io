const projects = [
  {
    name: 'XFit 2.0',
    stack: 'Spring Boot · React.js · MySQL',
    description: (
      <>
        Fitness app built with <strong>Spring Boot</strong> backend and <strong>React</strong> frontend; helps users plan
        workouts and track routines.
      </>
    ),
    link: 'https://gitlab.com/xfit',
  },
  {
    name: 'School Projects (MDC)',
    stack: 'Java · HTML · MySQL · JSP',
    description: 'Archived assignments and builds from Miami Dade College studies, including database-backed web apps.',
    link: 'https://gitlab.com/groups/reinielfc-school/-/archived',
  },
  {
    name: 'XFit',
    stack: 'Java · JSP · MySQL · Docker',
    description: (
      <>
        Web app for planning daily workout routines based on available home equipment; deployed on <strong>Tomcat</strong>{' '}
        with <strong>Docker</strong> support.
      </>
    ),
    link: 'https://github.com/reinielfc/xfit',
  },
]

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="content">
        <div className="section-header">
          <p className="eyebrow">Projects</p>
          <h2>Selected projects</h2>
          <p className="section-lead">
            Case studies from school and personal work; older builds that show how I structure services and frontends.
          </p>
        </div>
        <div className="card-grid three-column">
          {projects.map((project) => (
            <article className="card" key={project.name}>
              <div className="card-meta">
                <h3>{project.name}</h3>
                <span className="tag">{project.stack}</span>
              </div>
              <p className="card-summary">{project.description}</p>
              <a className="link" href={project.link} target={project.link.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                {project.link.startsWith('http') ? 'View project' : 'Request details'}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
