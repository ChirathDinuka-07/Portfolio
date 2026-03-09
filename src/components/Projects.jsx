import { useEffect, useRef, useState } from "react";
import projects from "../data/projects";

const Projects = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={ref}
      style={{ padding: "8rem 2.5rem" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.9s ease",
          }}
        >
          <p style={{ fontFamily: "'DM Sans'", fontSize: "0.8rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#B79891", marginBottom: "1rem" }}>
            My Work
          </p>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <div className="accent-line" />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(480px, 1fr))",
            gap: "1.5rem",
          }}
          className="projects-grid"
        >
          {projects.map((project, i) => (
            <div
              key={project.id}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: hovered === project.id ? "#1f1818" : "#171212",
                border: `1px solid ${hovered === project.id ? "rgba(183,152,145,0.25)" : "rgba(183,152,145,0.1)"}`,
                borderRadius: "4px",
                padding: "2.5rem",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.8s ease ${0.1 + i * 0.1}s, background 0.3s ease, border 0.3s ease`,
                cursor: "default",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Category badge */}
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.7rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#B79891",
                  background: "rgba(183,152,145,0.08)",
                  border: "1px solid rgba(183,152,145,0.15)",
                  padding: "0.25rem 0.75rem",
                  borderRadius: "2px",
                  display: "inline-block",
                  marginBottom: "1.2rem",
                }}
              >
                {project.category}
              </span>

              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.9rem",
                  fontWeight: 300,
                  color: "#f0e8e6",
                  marginBottom: "1rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {project.title}
              </h3>

              <p
                style={{
                  color: "#9a8885",
                  lineHeight: 1.8,
                  fontSize: "0.9rem",
                  fontWeight: 300,
                  marginBottom: "1.8rem",
                }}
              >
                {project.description}
              </p>

              {/* Tech tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
                {project.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      padding: "0.3rem 0.8rem",
                      background: "rgba(148,113,107,0.1)",
                      color: "#94716B",
                      fontSize: "0.75rem",
                      letterSpacing: "0.04em",
                      borderRadius: "2px",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: "flex", gap: "1.5rem" }}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "#9a8885",
                    textDecoration: "none",
                    fontSize: "0.8rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    transition: "color 0.3s",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#B79891")}
                  onMouseLeave={(e) => (e.target.style.color = "#9a8885")}
                >
                  GitHub ↗
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: "#9a8885",
                      textDecoration: "none",
                      fontSize: "0.8rem",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      transition: "color 0.3s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#B79891")}
                    onMouseLeave={(e) => (e.target.style.color = "#9a8885")}
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>

              {/* Hover accent */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: "linear-gradient(90deg, #B79891, #94716B)",
                  opacity: hovered === project.id ? 1 : 0,
                  transition: "opacity 0.3s ease",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Projects;