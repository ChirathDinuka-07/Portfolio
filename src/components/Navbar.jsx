import { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["About", "Skills", "Projects", "Contact"];

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "1.2rem 2.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "all 0.4s ease",
        background: scrolled ? "rgba(15,13,13,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(183,152,145,0.1)" : "none",
      }}
    >
      {/* Logo */}
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.6rem",
          fontWeight: 300,
          color: "#B79891",
          letterSpacing: "0.05em",
          cursor: "pointer",
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        CD<span style={{ color: "#f0e8e6", fontSize: "0.9rem", marginLeft: "2px" }}>.</span>
      </div>

      {/* Desktop Links */}
      <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }} className="hidden md:flex">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => scrollTo(link)}
            style={{
              background: "none",
              border: "none",
              color: "#9a8885",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 400,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "color 0.3s ease",
              padding: "0.2rem 0",
              position: "relative",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#B79891")}
            onMouseLeave={(e) => (e.target.style.color = "#9a8885")}
          >
            {link}
          </button>
        ))}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          style={{
            padding: "0.5rem 1.3rem",
            border: "1px solid #B79891",
            color: "#B79891",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.8rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "all 0.3s ease",
            borderRadius: "2px",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "#B79891";
            e.target.style.color = "#0f0d0d";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "#B79891";
          }}
        >
          Resume
        </a>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}
      >
        <div style={{ width: "24px", height: "1px", background: "#B79891", marginBottom: "6px", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
        <div style={{ width: "24px", height: "1px", background: "#B79891", marginBottom: "6px", opacity: menuOpen ? 0 : 1, transition: "all 0.3s" }} />
        <div style={{ width: "24px", height: "1px", background: "#B79891", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "rgba(15,13,13,0.97)",
            backdropFilter: "blur(12px)",
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            borderBottom: "1px solid rgba(183,152,145,0.1)",
          }}
        >
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{
                background: "none",
                border: "none",
                color: "#9a8885",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1rem",
                cursor: "pointer",
                textAlign: "left",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;