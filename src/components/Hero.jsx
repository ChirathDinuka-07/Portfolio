import { useEffect, useState } from "react";

const Hero = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 200);
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "6rem 2.5rem 0 2.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "15%",
          right: "8%",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(148,113,107,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: "4rem",
          alignItems: "center",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 1s ease 0.3s",
        }}
        className="hero-grid"
      >
        {/* LEFT - Image */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              width: "100%",
              height: "480px",
              borderRadius: "4px",
              overflow: "hidden",
              border: "1px solid rgba(183,152,145,0.2)",
              position: "relative",
            }}
          >
            <img
              src="/profile.jpeg"
              alt="Chirath Dinuka"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
                filter: "grayscale(15%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, transparent 60%, rgba(15,13,13,0.5))",
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              top: "15px",
              left: "-15px",
              right: "15px",
              bottom: "-15px",
              border: "1px solid rgba(183,152,145,0.1)",
              borderRadius: "4px",
              zIndex: -1,
            }}
          />
        </div>

        {/* RIGHT - Content */}
        <div>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.85rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#B79891",
              marginBottom: "1.5rem",
            }}
          >
            Hello, I'm
          </p>

          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(3rem, 7vw, 6rem)",
              fontWeight: 300,
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              color: "#f0e8e6",
              marginBottom: "0.5rem",
            }}
          >
            Chirath
            <br />
            <span style={{ color: "#B79891", fontStyle: "italic" }}>Dinuka</span>
          </h1>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              margin: "1.8rem 0",
            }}
          >
            <div style={{ width: "40px", height: "1px", background: "#94716B" }} />
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.85rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#9a8885",
                fontWeight: 300,
              }}
            >
              Software Engineer Undergraduate
            </p>
          </div>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.95rem",
              lineHeight: 1.8,
              color: "#9a8885",
              maxWidth: "480px",
              marginBottom: "2.5rem",
              fontWeight: 300,
            }}
          >
            Highly motivated second-year software engineering undergraduate with a strong foundation in programming, web development and databases. Actively seeking internship opportunities to apply technical knowledge and gain industry experience.
          </p>

          <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
            <button
              onClick={scrollToProjects}
              style={{
                padding: "0.85rem 2.2rem",
                background: "#B79891",
                color: "#0f0d0d",
                border: "none",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.82rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.3s ease",
                fontWeight: 500,
                borderRadius: "2px",
              }}
              onMouseEnter={(e) => (e.target.style.background = "#94716B")}
              onMouseLeave={(e) => (e.target.style.background = "#B79891")}
            >
              View Projects
            </button>
            <button
              onClick={scrollToContact}
              style={{
                padding: "0.85rem 2.2rem",
                background: "transparent",
                color: "#B79891",
                border: "1px solid rgba(183,152,145,0.4)",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.82rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.3s ease",
                fontWeight: 400,
                borderRadius: "2px",
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = "#B79891";
                e.target.style.background = "rgba(183,152,145,0.05)";
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = "rgba(183,152,145,0.4)";
                e.target.style.background = "transparent";
              }}
            >
              Get In Touch
            </button>
          </div>

          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a
              href="https://github.com/ChirathDinuka-07"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#9a8885", textDecoration: "none", fontSize: "0.8rem", letterSpacing: "0.08em", transition: "color 0.3s" }}
              onMouseEnter={(e) => (e.target.style.color = "#B79891")}
              onMouseLeave={(e) => (e.target.style.color = "#9a8885")}
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/chirath-kavinda-596562341/"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#9a8885", textDecoration: "none", fontSize: "0.8rem", letterSpacing: "0.08em", transition: "color 0.3s" }}
              onMouseEnter={(e) => (e.target.style.color = "#B79891")}
              onMouseLeave={(e) => (e.target.style.color = "#9a8885")}
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          opacity: visible ? 0.5 : 0,
          transition: "opacity 1s ease 1.5s",
        }}
      >
        <p style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#9a8885" }}>Scroll</p>
        <div
          style={{
            width: "1px",
            height: "50px",
            background: "linear-gradient(180deg, #B79891, transparent)",
            animation: "scrollLine 2s ease-in-out infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes scrollLine {
          0%, 100% { opacity: 0.3; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(0.6); }
        }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
};

export default Hero;