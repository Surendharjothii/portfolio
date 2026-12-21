function Experience() {
  return (
    <section id="experience" className="page">
      <div className="page-header">
        <span className="eyebrow">Work Snapshot</span>
        <h2>Experience</h2>
        <div className="divider"></div>
        <p>
          Experience across enterprise application development and healthcare
          software implementation.
        </p>
      </div>

      <div className="about-grid">
        <div className="detail-card">
          <h3>Full-Time • IdeaEdu Technologies</h3>
          <div className="edu-item">
            <div className="edu-degree">Implementation Engineer</div>
            <div className="edu-school">
              DRHMS • Digital Resource Hospital Management System
            </div>
            <div className="edu-year">Aug 2026 – Present</div>
          </div>
          <p className="about-bio">
            Working on DRHMS, handling hospital software implementation,
            application configuration, SQL database operations, and technical
            troubleshooting.
          </p>
          <p className="about-bio">
            Contributing to hospital workflow implementation, module
            configuration, data validation, and application support while
            collaborating with technical teams and healthcare professionals.
          </p>
        </div>

        <div className="detail-card">
          <h3>Internship • Virtusa</h3>
          <div className="edu-item">
            <div className="edu-degree">Full Stack Developer Intern</div>
            <div className="edu-school">Worked on enterprise web applications</div>
            <div className="edu-year">August 2025 – June 2026</div>
          </div>
          <p className="about-bio">
            Contributed to frontend and backend modules, API integration, and
            debugging while following Agile workflows and team collaboration.
          </p>
        </div>

        <div className="detail-card">
          <h3>What I Built</h3>
          <div className="detail-row">
            <span className="detail-label">Backend</span>
            <span className="detail-value">REST APIs • Spring Boot</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Frontend</span>
            <span className="detail-value">React • Responsive UI</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Database</span>
            <span className="detail-value">MySQL • Data handling</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
