function Projects() {
  const githubUrl = "https://github.com/Surendharjothii";
  const projects = [
    {
      icon: "📦",
      type: "Full-Stack · Logistics",
      title: "DLVery — Inventory Management System",
      description:
        "Developed a full-stack inventory and delivery management system that streamlines inventory tracking, order management, and delivery operations through a centralized dashboard. Implemented Role-Based Access Control (RBAC) to provide secure access for different user roles, ensuring data integrity and controlled access across the application.",
      tags: ["Spring Boot", "React.js", "MySQL", "REST API"],
      thumb: "thumb-1",
      visual: "inventory",
    },
    {
      icon: "🌤️",
      type: "Full-Stack · Weather",
      title: "SkyNow — Weather Forecast Application",
      description:
        "Developed a full-stack weather forecasting application that provides real-time weather information using external weather APIs. Built the backend with Spring Boot to fetch and process weather data through RESTful APIs, while creating a responsive frontend for city-based weather searches.",
      tags: ["React.js", "Spring Boot", "Docker", "REST API", "MySQL"],
      thumb: "thumb-3",
      visual: "weather",
    },
    {
      icon: "🌿",
      type: "AI / ML · Research",
      title: "Plant Disease Detection System",
      description:
        "Developed an AI-powered web application that detects plant diseases from leaf images using transfer learning and computer vision. The system allows image uploads, predicts diseases with a pre-trained deep learning model, and provides treatment recommendations to support faster agricultural diagnosis.",
      tags: ["Python", "TensorFlow", "Flask", "Transfer Learning", "Computer Vision", "Deep Learning"],
      thumb: "thumb-2",
      visual: "plant",
    },
    {
      icon: "🎙️",
      type: "AI · Voice Assistant",
      title: "Jarvis — Voice-Controlled Web Assistant",
      description:
        "Developed a browser-based voice assistant inspired by Jarvis using HTML, CSS, and JavaScript. It uses the Web Speech API for voice commands to navigate websites, search the web, control YouTube playback, open applications, and capture images with the device webcam.",
      tags: ["JavaScript", "HTML/CSS", "Web Speech API", "Web APIs"],
      thumb: "thumb-4",
      visual: "voice",
    },
    {
      icon: "🌐",
      type: "Portfolio",
      title: "Personal Portfolio Website",
      description:
        "Designed and developed a responsive personal portfolio website to showcase professional experience, technical skills, and software projects. It features a modern interface, smooth navigation, interactive components, project highlights, and a contact section across devices.",
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive"],
      thumb: "thumb-1",
      visual: "web",
    },
  ];

  return (
    <section id="projects" className="page active">
      <div className="page-header">
        <span className="eyebrow">What I've Built</span>

        <h2>Featured Projects</h2>

        <div className="divider"></div>

        <p>A selection of real-world projects I've designed and developed.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className={`project-thumb ${project.thumb}`}>
              <ProjectVisual type={project.visual} />
              <span className="project-icon" aria-hidden="true">
                {project.icon}
              </span>
            </div>
            <div className="project-body">
              <div className="project-type">{project.type}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="project-tag" key={tag}>{tag}</span>
                ))}
              </div>
              <a
                className="project-link"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectVisual({ type }) {
  if (type === "inventory") {
    return (
      <div className="project-visual project-visual--inventory" aria-hidden="true">
        <span className="visual-chart">
          {[0, 1, 2, 3, 4].map((bar) => (
            <i key={bar} />
          ))}
        </span>
      </div>
    );
  }

  if (type === "weather") {
    return (
      <div className="project-visual project-visual--weather" aria-hidden="true">
        <span className="visual-radar" />
        <span className="visual-satellite" />
      </div>
    );
  }

  if (type === "plant") {
    return (
      <div className="project-visual project-visual--plant" aria-hidden="true">
        <span className="visual-branch">
          <i />
          <i />
          <i />
        </span>
        <span className="visual-scanline" />
      </div>
    );
  }

  if (type === "voice") {
    return (
      <div className="project-visual project-visual--voice" aria-hidden="true">
        <span className="visual-waveform">
          {Array.from({ length: 9 }, (_, bar) => (
            <i key={bar} />
          ))}
        </span>
      </div>
    );
  }

  return (
    <div className="project-visual project-visual--web" aria-hidden="true">
      <span className="visual-code">&lt;/&gt;</span>
      <span className="visual-code-caret" />
    </div>
  );
}

export default Projects;
