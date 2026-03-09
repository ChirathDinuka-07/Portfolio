const Footer = () => {
  return (
    <footer
      style={{
        padding: "3rem 2.5rem",
        borderTop: "1px solid rgba(183,152,145,0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "1rem",
      }}
    >
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.4rem",
          fontWeight: 300,
          color: "#B79891",
          letterSpacing: "0.05em",
        }}
      >
        CD<span style={{ color: "#f0e8e6", fontSize: "0.8rem" }}>.</span>
      </div>

      <p style={{ color: "#9a8885", fontSize: "0.8rem", fontWeight: 300 }}>
        © {new Date().getFullYear()} Chirath Dinuka. All rights reserved.
      </p>

      <div style={{ display: "flex", gap: "1.5rem" }}>
        {[
          { label: "GitHub", href: "https://github.com/ChirathDinuka-07" },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/chirath-kavinda-596562341/" },
          { label: "Email", href: "mailto:hakmanagedinuka@gmail.com" },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#9a8885",
              textDecoration: "none",
              fontSize: "0.8rem",
              letterSpacing: "0.06em",
              transition: "color 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#B79891")}
            onMouseLeave={(e) => (e.target.style.color = "#9a8885")}
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;