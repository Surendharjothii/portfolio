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