import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./App.css";

function App() {
  const sections = {
    hero: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    contact: useRef<HTMLDivElement>(null),
  };

  const [activeSection, setActiveSection] = useState({
    hero: true, // visible on load
    about: false,
    projects: false,
    contact: false,
  });

  const handleViewWork = () => {
    sections.projects.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id as keyof typeof activeSection;
          if (entry.isIntersecting) {
            // Trigger slide-in when visible
            setActiveSection((prev) => ({ ...prev, [id]: true }));
          } else {
            // Reset so it can re-animate when scrolled back
            setActiveSection((prev) => ({ ...prev, [id]: false }));
          }
        });
      },
      { threshold: 0.2 }
    );

    Object.values(sections).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="App">
      {/* HERO SECTION */}
      <section
        id="hero"
        ref={sections.hero}
        className={`hero ${activeSection.hero ? "slide-up" : ""}`}
      >
        <h1 className="hero-title">Daryl</h1>
        <p className="hero-subtitle">Frontend Developer | React | TypeScript</p>
        <button onClick={handleViewWork} className="btn-primary">
          View My Work
        </button>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        ref={sections.about}
        className={`about ${activeSection.about ? "slide-left" : ""}`}
      >
        <h2>About Me</h2>
        <p>
          I’m a passionate developer focused on creating clean and user-friendly
          interfaces using modern web technologies like React, TypeScript, and CSS.
        </p>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        ref={sections.projects}
        className={`projects ${activeSection.projects ? "slide-up" : ""}`}
      >
        <h2>Projects</h2>
        <div className="project-grid">
          {[
            {
              title: "GitHub Portfolio",
              desc: "This very site showcasing my projects and skills.",
              link: "https://github.com/yourusername",
            },
            {
              title: "React Dashboard",
              desc: "An analytics dashboard with charts and responsive design.",
              link: "https://github.com/yourusername/react-dashboard",
            },
            {
              title: "API Explorer",
              desc: "Tool for testing REST APIs with an elegant UI.",
              link: "https://github.com/yourusername/api-explorer",
            },
          ].map((project) => (
            <div className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <a href={project.link} target="_blank" rel="noreferrer">
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        ref={sections.contact}
        className={`contact ${activeSection.contact ? "slide-right" : ""}`}
      >
        <h2>Get in Touch</h2>
        <div className="social-links">
          <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="mailto:your.email@example.com">
            <FaEnvelope />
          </a>
        </div>
      </section>

      <footer>© {new Date().getFullYear()} Daryl. All rights reserved.</footer>
    </div>
  );
}

export default App;
