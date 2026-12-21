import { useEffect, useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.35] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav aria-label="Main navigation">
      <a
        className="nav-logo"
        href="#home"
        aria-label="Surendhar J, home"
        onClick={closeMenu}
      >
        S
      </a>

      <button
        className={`nav-toggle${isOpen ? " nav-toggle--open" : ""}`}
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="main-nav-links"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="nav-toggle__line" />
        <span className="nav-toggle__line" />
        <span className="nav-toggle__line" />
      </button>

      <ul
        className={`nav-links${isOpen ? " nav-links--open" : ""}`}
        id="main-nav-links"
      >
        <li>
          <a
            href="#home"
            aria-current={activeSection === "home" ? "location" : undefined}
            onClick={closeMenu}
          >
            Home
          </a>
        </li>

        <li>
          <a
            href="#about"
            aria-current={activeSection === "about" ? "location" : undefined}
            onClick={closeMenu}
          >
            About
          </a>
        </li>

        <li>
          <a
            href="#experience"
            aria-current={activeSection === "experience" ? "location" : undefined}
            onClick={closeMenu}
          >
            Experience
          </a>
        </li>

        <li>
          <a
            href="#skills"
            aria-current={activeSection === "skills" ? "location" : undefined}
            onClick={closeMenu}
          >
            Skills
          </a>
        </li>

        <li>
          <a
            href="#projects"
            aria-current={activeSection === "projects" ? "location" : undefined}
            onClick={closeMenu}
          >
            Projects
          </a>
        </li>

        <li>
          <a
            href="#contact"
            aria-current={activeSection === "contact" ? "location" : undefined}
            onClick={closeMenu}
          >
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;