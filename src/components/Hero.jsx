import { useEffect, useState } from "react";
import resumeUrl from "../assets/resume.pdf";

const roleMessages = [
  "Implementation Engineer",
  "Full-Stack Developer",
  "Software Engineer",
];

const subtitleMessages = [
  "Full-Stack Developer with 1 year of internship experience.",
];

function useTypewriter(messages) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [text, setText] = useState("");

  useEffect(() => {
    const fullText = messages[messageIndex % messages.length];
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

  const handleProfilePointerMove = (event) => {
    if (event.pointerType !== "mouse") return;

    const frame = event.currentTarget;
    const bounds = frame.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    frame.style.setProperty(
      "--tilt-x",
      `${((x / bounds.width) * 2 - 1) * 4}deg`,
    );
    frame.style.setProperty(
      "--tilt-y",
      `${(1 - (y / bounds.height) * 2) * 4}deg`,
    );
  };

  const resetProfileTilt = (event) => {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  };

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
          <div
            className="profile-frame"
            onPointerMove={handleProfilePointerMove}
            onPointerLeave={resetProfileTilt}
          >
            <svg
              className="profile-visual"
              viewBox="0 0 360 360"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="profile-aura-gradient">
                  <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.26" />
                  <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle
                className="profile-visual__aura"
                cx="180"
                cy="180"
                r="110"
                fill="url(#profile-aura-gradient)"
              />
              <circle
                className="profile-core-pulse profile-core-pulse--first"
                cx="180"
                cy="180"
                r="68"
              />
              <circle
                className="profile-core-pulse profile-core-pulse--second"
                cx="180"
                cy="180"
                r="68"
              />
              <circle className="profile-core-ring" cx="180" cy="180" r="68" />
              <circle
                className="profile-orbit profile-orbit--outer"
                cx="180"
                cy="180"
                r="146"
              />
              <g className="profile-orbit profile-orbit--inner">
                <ellipse cx="180" cy="180" rx="118" ry="78" />
                <circle
                  className="profile-orbit__particle"
                  cx="298"
                  cy="180"
                  r="4"
                />
                <circle
                  className="profile-orbit__particle profile-orbit__particle--small"
                  cx="62"
                  cy="180"
                  r="2.5"
                />
              </g>
              <g className="profile-orbit profile-orbit--fine">
                <ellipse cx="180" cy="180" rx="100" ry="138" />
                <circle
                  className="profile-orbit__particle profile-orbit__particle--fine"
                  cx="180"
                  cy="42"
                  r="2"
                />
              </g>
              <g
                className="profile-orbit profile-orbit--tilted"
                transform="rotate(-32 180 180)"
              >
                <ellipse cx="180" cy="180" rx="132" ry="52" />
                <circle
                  className="profile-orbit__particle profile-orbit__particle--accent"
                  cx="312"
                  cy="180"
                  r="3.5"
                />
              </g>
              <circle className="profile-spark profile-spark--upper-left" cx="74" cy="68" r="2" />
              <circle className="profile-spark profile-spark--top" cx="180" cy="25" r="2.5" />
              <circle className="profile-spark profile-spark--side" cx="43" cy="107" r="2" />
              <circle className="profile-spark profile-spark--bottom" cx="267" cy="309" r="2.5" />
              <circle className="profile-spark profile-spark--lower-left" cx="88" cy="282" r="1.5" />
            </svg>
            <div className="profile-inner" role="img" aria-label="S monogram">
              <span className="profile-monogram">S</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;