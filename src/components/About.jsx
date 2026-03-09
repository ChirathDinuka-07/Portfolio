import { useEffect, useRef, useState } from "react";

const About = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: "8rem 2.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "center",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.9s ease",
        }}
        className="about-grid"
      >
        {/* Left - Text */}
        <div>
          <p style={{ fontFamily: "'DM Sans'", fontSize: "0.8rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#B79891", marginBottom: "1rem" }}>
            About Me
          </p>
          <h2 className="section-title">
            Who I <span>Am</span>
          </h2>
          <div className="accent-line" />

          <p style={{ color: "#9a8885", lineHeight: 1.9, marginBottom: "1.5rem", fontWeight: 300, fontSize: "0.95rem" }}>
            I'm Chirath Dinuka, a highly motivated second-year software engineering undergraduate with a strong foundation in programming, web development, and databases.
          </p>
          <p style={{ color: "#9a8885", lineHeight: 1.9, marginBottom: "2rem", fontWeight: 300, fontSize: "0.95rem" }}>
            Skilled in modern development tools and technologies, including React Native, OCR, REST APIs, and GitHub. I'm actively seeking internship opportunities to apply my technical knowledge, contribute to real-world projects, and gain industry experience while continuing my academic development.
          </p>

          {/* Info rows */}
          {[
            { label: "Status", value: "Open to Internships" },
            { label: "Location", value: "Sri Lanka" },
            { label: "Education", value: "Software Engineering Undergraduate" },
            { label: "Email", value: "hakmanagedinuka@gmail.com" },
          ].map(({ label, value }) => (
            <div
              key={label}
              style={{
                display: "flex",
                gap: "1rem",
                marginBottom: "0.8rem",
                paddingBottom: "0.8rem",
                borderBottom: "1px solid rgba(183,152,145,0.08)",
              }}
            >
              <span style={{ color: "#B79891", fontSize: "0.8rem", letterSpacing: "0.05em", minWidth: "90px", paddingTop: "2px" }}>{label}</span>
              <span style={{ color: "#f0e8e6", fontSize: "0.9rem", fontWeight: 300 }}>{value}</span>
            </div>
          ))}
        </div>

        {/* Right - Visual card */}
        <div style={{ position: "relative" }}>
          {/* Main card */}
          <div
            style={{
              background: "linear-gradient(135deg, #1f1818, #171212)",
              border: "1px solid rgba(183,152,145,0.12)",
              borderRadius: "4px",
              padding: "2.5rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Decorative corner */}
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "80px",
                height: "80px",
                borderTop: "1px solid rgba(183,152,145,0.3)",
                borderRight: "1px solid rgba(183,152,145,0.3)",
              }}
            />

            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #B79891, #94716B)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1.5rem",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "2rem",
                color: "#0f0d0d",
                fontWeight: 600,
              }}
            >
              CD
            </div>

            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 300, color: "#f0e8e6", marginBottom: "0.3rem" }}>
              Chirath Dinuka
            </h3>
            <p style={{ color: "#B79891", fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "2rem" }}>
              Software Engineer
            </p>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { num: "2nd", label: "Year Student" },
                { num: "4+", label: "Projects Built" },
                { num: "5+", label: "Technologies" },
                { num: "∞", label: "Passion to Learn" },
              ].map(({ num, label }) => (
                <div
                  key={label}
                  style={{
                    padding: "1rem",
                    background: "rgba(183,152,145,0.05)",
                    borderRadius: "2px",
                    border: "1px solid rgba(183,152,145,0.08)",
                  }}
                >
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", color: "#B79891", fontWeight: 300 }}>{num}</p>
                  <p style={{ fontSize: "0.75rem", color: "#9a8885", letterSpacing: "0.05em" }}>{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative offset border */}
          <div
            style={{
              position: "absolute",
              top: "15px",
              left: "15px",
              right: "-15px",
              bottom: "-15px",
              border: "1px solid rgba(183,152,145,0.08)",
              borderRadius: "4px",
              zIndex: -1,
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
};

export default About;