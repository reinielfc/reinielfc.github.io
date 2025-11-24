export default function Footer() {
  return (
    <footer className="page-footer" id="contact">
      <div className="content footer-content">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h3>Let&apos;s build something reliable together.</h3>
          <p className="footer-note">
            Open to backend-focused roles, API work, and projects that need steady delivery with <strong>CI/CD</strong> and
            testing in place.
          </p>
        </div>
        <div className="footer-actions">
          <a className="button primary" href="mailto:contact@reinielfc.me">
            Email me
          </a>
          <a className="button ghost" href="https://www.linkedin.com/in/reinielfc" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="button ghost" href="https://github.com/reinielfc" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="button ghost" href="https://www.hackerrank.com/reinielfc" target="_blank" rel="noreferrer">
            HackerRank
          </a>
        </div>
      </div>
    </footer>
  )
}
