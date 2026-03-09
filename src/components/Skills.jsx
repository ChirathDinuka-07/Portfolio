import { useEffect, useRef, useState } from "react";

const skills = [
  { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "TypeScript"] },
  { category: "Mobile", items: ["React Native"] },
  { category: "Backend & APIs", items: ["REST APIs", "Python"] },
  { category: "Tools & Others", items: ["GitHub", "Git", "OCR", "Databases", "Java"] },
];

const Skills = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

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
      id="skills"
      ref={ref}
      style={{
        padding: "8rem 2.5rem",
        background: "linear-gradient(180deg, transparent, rgba(183,152,145,0.03), transparent)",
      }}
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
            What I Know
          </p>
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>
          <div className="accent-line" />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.5rem",
            marginTop: "1rem",
          }}
        >
          {skills.map(({ category, items }, i) => (
            <div
              key={category}
              style={{
                background: "#171212",
                border: "1px solid rgba(183,152,145,0.1)",
                borderRadius: "4px",
                padding: "2rem",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.8s ease ${0.1 + i * 0.1}s`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Top accent */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, #B79891, transparent)` }} />

              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.3rem",
                  fontWeight: 300,
                  color: "#B79891",
                  marginBottom: "1.5rem",
                  fontStyle: "italic",
                }}
              >
                {category}
              </h3>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                {items.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: "0.4rem 0.9rem",
                      background: "rgba(183,152,145,0.06)",
                      border: "1px solid rgba(183,152,145,0.15)",
                      color: "#f0e8e6",
                      fontSize: "0.8rem",
                      letterSpacing: "0.04em",
                      borderRadius: "2px",
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 300,
                      cursor: "default",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "rgba(183,152,145,0.15)";
                      e.target.style.borderColor = "#B79891";
                      e.target.style.color = "#B79891";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "rgba(183,152,145,0.06)";
                      e.target.style.borderColor = "rgba(183,152,145,0.15)";
                      e.target.style.color = "#f0e8e6";
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;