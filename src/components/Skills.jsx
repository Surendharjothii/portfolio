function Skills() {
  const skillCategories = [
    {
      icon: "🎨",
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Bootstrap", "Responsive Design"],
    },
    {
      icon: "⚙️",
      title: "Backend Development",
      skills: ["Java", "Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "REST APIs", "Maven"],
    },
    {
      icon: "🗄️",
      title: "Database",
      skills: ["MySQL", "MongoDB", "SQL"],
    },
    {
      icon: "🛠️",
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "Docker", "Postman", "VS Code", "IntelliJ IDEA"],
    },
    {
      icon: "💡",
      title: "Professional Skills",
      skills: ["Problem Solving", "Team Collaboration", "Agile Development", "Quick Learning", "Analytical Thinking", "Communication"],
    },
  ];

  return (
    <>
      <section id="skills" className="page">
        <div className="page-header">
          <span className="eyebrow">Technical Expertise</span>

          <h2>Skills & Technologies</h2>

          <div className="divider"></div>

          <p>
            Technologies, frameworks, and tools I use to build scalable
            full-stack applications.
          </p>
        </div>

        <div className="skills-constellation" aria-hidden="true">
          <svg viewBox="0 0 1000 260" preserveAspectRatio="xMidYMid meet">
            <g className="network-links">
              <path d="M500 130 100 80" />
              <path d="M500 130 310 46" />
              <path d="M500 130 690 46" />
              <path d="M500 130 900 80" />
              <path d="M500 130 500 210" />
            </g>
            <g className="network-nodes">
              <g className="network-node network-node--frontend" transform="translate(100 80)">
                <circle className="network-orbit" r="42" />
                <circle className="network-core" r="4" />
                <text y="61">FRONTEND</text>
              </g>
              <g className="network-node network-node--backend" transform="translate(310 46)">
                <circle className="network-orbit" r="34" />
                <circle className="network-core" r="4" />
                <text y="53">BACKEND</text>
              </g>
              <g className="network-node network-node--database" transform="translate(690 46)">
                <circle className="network-orbit" r="34" />
                <circle className="network-core" r="4" />
                <text y="53">DATABASE</text>
              </g>
              <g className="network-node network-node--tools" transform="translate(900 80)">
                <circle className="network-orbit" r="42" />
                <circle className="network-core" r="4" />
                <text y="61">TOOLS</text>
              </g>
              <g className="network-node network-node--professional" transform="translate(500 210)">
                <circle className="network-orbit" r="28" />
                <circle className="network-core" r="4" />
                <text y="48">PROFESSIONAL SKILLS</text>
              </g>
            </g>
            <g className="network-center">
              <circle className="network-center__halo" cx="500" cy="130" r="28" />
              <circle className="network-center__core" cx="500" cy="130" r="4" />
              <text x="500" y="170">FULL STACK</text>
            </g>
          </svg>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skills-category" key={category.title}>
              <h3>
                <span className="cat-icon">{category.icon}</span>
                {category.title}
              </h3>
              <div className="skill-list">
                {category.skills.map((skill) => (
                  <span className="skill-item" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Skills;