import { useEffect, useState } from "react";
import resumeUrl from "../assets/resume.pdf";

const roleMessages = [
  "Full Stack Java Developer",
  "Spring Boot Developer",
  "React Developer",
];

const subtitleMessages = [
  "Full Stack Java Developer specializing in Java, Spring Boot, React, MySQL, and REST APIs. Passionate about building scalable, secure, and user-friendly web applications.",
  "Building secure REST APIs and scalable applications with Java and Spring Boot.",
  "Creating responsive, modern interfaces with React and clean MySQL data models.",
];

function useTypewriter(messages) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [text, setText] = useState("");

  useEffect(() => {
    const fullText = messages[messageIndex];
    let delay = 40;

    if (text === fullText) {
      delay = 2200;
    }

    const timer = window.setTimeout(() => {
      if (text !== fullText) {
        setText(fullText.slice(0, text.length + 1));
      } else {
        setMessageIndex((current) => (current + 1) % messages.length);
        setText("");
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [messageIndex, messages, text]);

  return text;
}

function Hero() {
  const name = "Surendhar J";
  const animatedSubtitle = useTypewriter(subtitleMessages);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roleMessages.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="page">
      <div className="home-content">
        <div className="home-text">
          <span className="home-tag" key={roleIndex}>
            {roleMessages[roleIndex]}
          </span>

          <h1 aria-label={`Hello, I'm ${name}`}>
            <span className="hello-line" aria-hidden="true">
              Hello, I'm
            </span>
            <span className="highlight" aria-hidden="true">
              {[...name].map((letter, index) => (
                <span
                  className={letter === " " ? "drop-letter drop-space" : "drop-letter"}
                  style={{
                    animationDelay: `${0.12 + index * 0.055}s`,
                    animationDuration: "5.2s",
                    animationIterationCount: "infinite",
                  }}
                  data-letter-animation
                  key={`${letter}-${index}`}
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>
              ))}
            </span>
          </h1>

          <p className="subtitle" aria-live="polite">
            {animatedSubtitle}
            <span className="typing-cursor" aria-hidden="true" />
          </p>

          <div className="home-btns">
            <a href="#projects" className="btn btn-primary">
              View My Work →
            </a>

            <a href="#contact" className="btn btn-outline">
              Get In Touch
            </a>

            <a
              href={resumeUrl}
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
              download="Surendhar_J_Resume.pdf"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="home-stats">
            <div className="stat-item">
              <div className="stat-number">10+</div>
              <div className="stat-label">Projects</div>
            </div>

            <div className="stat-item">
              <div className="stat-number">1</div>
              <div className="stat-label">Year Internship</div>
            </div>

            <div className="stat-item">
              <div className="stat-number">10+</div>
              <div className="stat-label">Technologies</div>
            </div>
          </div>
        </div>

        <div className="home-image">
          <div className="profile-frame">
            <div className="profile-inner" role="img" aria-label="S monogram">
              <span className="profile-monogram">S</span>
            </div>
            <span className="profile-thread profile-thread--one" aria-hidden="true">
              <svg viewBox="0 0 32 140" className="profile-thread__vine">
                <path d="M15 0C13 28 21 41 16 64C12 83 21 105 15 140" />
                <path d="M16 48C7 43 5 35 7 31C14 32 18 38 16 48Z" />
                <path d="M15 78C24 72 27 65 25 60C18 61 14 68 15 78Z" />
                <path d="M17 104C8 101 5 94 7 89C14 90 19 96 17 104Z" />
              </svg>
              <svg viewBox="0 0 40 32" className="profile-thread__butterfly">
                <path d="M19 15C13 0 2 2 2 10c0 5 7 8 17 7zm2 0C27 0 38 2 38 10c0 5-7 8-17 7zM19 18C10 12 4 19 8 27c3 5 9 2 12-6zm2 0c9-6 15 1 11 9-3 5-9 2-12-6z" />
                <path d="m19 14-1 14m3-14 1 14" className="profile-thread__body" />
              </svg>
            </span>
            <span className="profile-thread profile-thread--two" aria-hidden="true">
              <svg viewBox="0 0 32 140" className="profile-thread__vine">
                <path d="M15 0C13 28 21 41 16 64C12 83 21 105 15 140" />
                <path d="M16 48C7 43 5 35 7 31C14 32 18 38 16 48Z" />
                <path d="M15 78C24 72 27 65 25 60C18 61 14 68 15 78Z" />
                <path d="M17 104C8 101 5 94 7 89C14 90 19 96 17 104Z" />
              </svg>
              <svg viewBox="0 0 40 32" className="profile-thread__butterfly">
                <path d="M19 15C13 0 2 2 2 10c0 5 7 8 17 7zm2 0C27 0 38 2 38 10c0 5-7 8-17 7zM19 18C10 12 4 19 8 27c3 5 9 2 12-6zm2 0c9-6 15 1 11 9-3 5-9 2-12-6z" />
                <path d="m19 14-1 14m3-14 1 14" className="profile-thread__body" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;