function About() {
  return (
    <section id="about" className="page">
      <div className="page-header">
        <span className="eyebrow">Who I Am</span>
        <h2>About Me</h2>
        <div className="divider"></div>
        <p>A little about my background, education and what drives me.</p>
      </div>

      <div className="about-grid">
        {/* Left Side */}
        <div className="about-left">
          <p className="about-bio">
            I'm <strong>Surendhar</strong>, an <strong>Integrated M.Tech graduate</strong> in
            Computer Science and Engineering with a strong foundation in
            <strong> full-stack web development</strong> and <strong>backend engineering</strong>.
            I enjoy building <strong>scalable web applications</strong>, designing efficient
            <strong> RESTful APIs</strong>, and solving real-world problems through
            <strong> clean and maintainable code</strong>.
          </p>

          <p className="about-bio">
            I have <strong>1 year of internship experience</strong> at <strong>Virtusa</strong> as a
            Technology Intern | Full Stack Developer, where I worked on enterprise
            applications using <strong>Java, Spring Boot, React, MySQL</strong>, and
            <strong> RESTful APIs</strong>. My responsibilities included developing
            <strong> backend services</strong>, implementing <strong>frontend features</strong>,
            integrating databases, fixing bugs, and collaborating with
            <strong> Agile teams</strong> to deliver high-quality software solutions.
          </p>

          <p className="about-bio">
            I'm passionate about <strong>continuous learning</strong> and enhancing my
            software development skills. Currently, I'm seeking opportunities as a
            <strong> Software Engineer</strong>, <strong>Java Developer</strong>,
            <strong> Backend Developer</strong>, or <strong>Full-Stack Developer</strong>,
            where I can contribute to <strong>impactful projects</strong> while growing as
            a professional developer.
          </p>

          <div className="detail-card">
            <h3>Personal Details</h3>

            <div className="detail-row">
              <span className="detail-label">Full Name</span>
              <span className="detail-value">Surendhar J</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Location</span>
              <span className="detail-value">
                Tiruvannamalai, Tamil Nadu, India
              </span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Email</span>
              <span className="detail-value">surendharjothii@gmail.com</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Languages</span>
              <span className="detail-value">English, Tamil</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Interests</span>
              <span className="detail-value">Software Development, AI, ML</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Status</span>
              <span className="detail-value">Open to Opportunities</span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="about-right">
          <div className="detail-card">
            <h3>🎓 Education</h3>

            <div className="edu-item">
              <div className="edu-degree">
                Integrated M.Tech – Computer Science & Engineering
              </div>

              <div className="edu-school">
                Sri Sai Ram Engineering College, Chennai
              </div>

              <div className="edu-year">2021 – 2026</div>
            </div>

            <div className="edu-item">
              <div className="edu-degree">
                Higher Secondary (12th) – Bio-Maths
              </div>

              <div className="edu-school">
                Maharishi Higher Secondary School
              </div>

              <div className="edu-year">2020 – 2021</div>
            </div>

            <div className="edu-item">
              <div className="edu-degree">Secondary (10th)</div>

              <div className="edu-school">
                Maharishi Higher Secondary School
              </div>

              <div className="edu-year">2019 – 2020</div>
            </div>
          </div>

          <div
            className="detail-card"
            style={{ marginTop: "1.5rem" }}
          >
            <h3>💼 Career Goals</h3>

            <div className="detail-row">
              <span className="detail-label">Current Focus</span>
              <span className="detail-value">
                Java • Spring Boot • React
              </span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Career Goal</span>
              <span className="detail-value">
                Software Engineer • Java • Backend • Full-Stack Developer
              </span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Learning</span>
              <span className="detail-value">
                Microservices • Docker • AWS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;