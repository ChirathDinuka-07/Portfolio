import { useEffect, useRef, useState } from "react";

const Contact = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    // EmailJS integration - replace with your actual EmailJS service/template/public key
    // Install: npm install @emailjs/browser
    // import emailjs from '@emailjs/browser';
    // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form, 'YOUR_PUBLIC_KEY')
    //   .then(() => setStatus('success'))
    //   .catch(() => setStatus('error'));

    // Simulating for now — replace above comment with actual EmailJS code
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    }, 1500);
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(183,152,145,0.04)",
    border: "1px solid rgba(183,152,145,0.15)",
    borderRadius: "2px",
    padding: "0.9rem 1.2rem",
    color: "#f0e8e6",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.9rem",
    fontWeight: 300,
    outline: "none",
    transition: "border-color 0.3s ease",
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: "8rem 2.5rem",
        background: "linear-gradient(180deg, transparent, rgba(183,152,145,0.02), transparent)",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.9s ease",
          }}
        >
          <p style={{ fontFamily: "'DM Sans'", fontSize: "0.8rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#B79891", marginBottom: "1rem" }}>
            Let's Talk
          </p>
          <h2 className="section-title">
            Get In <span>Touch</span>
          </h2>
          <div className="accent-line" />
          <p style={{ color: "#9a8885", maxWidth: "500px", lineHeight: 1.8, marginBottom: "3.5rem", fontWeight: 300 }}>
            I'm currently looking for internship opportunities. Whether you have a question, a project idea, or just want to say hello — my inbox is always open.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.6fr",
            gap: "4rem",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.9s ease 0.2s",
          }}
          className="contact-grid"
        >
          {/* Left */}
          <div>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 300, color: "#f0e8e6", marginBottom: "2rem" }}>
              Contact Info
            </h3>

            {[
              { label: "Email", value: "hakmanagedinuka@gmail.com", href: "mailto:hakmanagedinuka@gmail.com" },
              { label: "GitHub", value: "ChirathDinuka-07", href: "https://github.com/ChirathDinuka-07" },
              { label: "LinkedIn", value: "chirath-kavinda", href: "https://www.linkedin.com/in/chirath-kavinda-596562341/" },
            ].map(({ label, value, href }) => (
              <div key={label} style={{ marginBottom: "1.8rem" }}>
                <p style={{ color: "#B79891", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.4rem" }}>{label}</p>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#9a8885", textDecoration: "none", fontSize: "0.9rem", fontWeight: 300, transition: "color 0.3s" }}
                  onMouseEnter={(e) => (e.target.style.color = "#f0e8e6")}
                  onMouseLeave={(e) => (e.target.style.color = "#9a8885")}
                >
                  {value} ↗
                </a>
              </div>
            ))}
          </div>

          {/* Right - Form */}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "1.2rem" }}>
              <label style={{ display: "block", color: "#9a8885", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#B79891")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(183,152,145,0.15)")}
              />
            </div>

            <div style={{ marginBottom: "1.2rem" }}>
              <label style={{ display: "block", color: "#9a8885", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#B79891")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(183,152,145,0.15)")}
              />
            </div>

            <div style={{ marginBottom: "1.8rem" }}>
              <label style={{ display: "block", color: "#9a8885", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Your message here..."
                style={{ ...inputStyle, resize: "vertical", minHeight: "130px" }}
                onFocus={(e) => (e.target.style.borderColor = "#B79891")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(183,152,145,0.15)")}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              style={{
                width: "100%",
                padding: "1rem",
                background: status === "sending" ? "rgba(183,152,145,0.5)" : "#B79891",
                color: "#0f0d0d",
                border: "none",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.85rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                cursor: status === "sending" ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
                fontWeight: 500,
                borderRadius: "2px",
              }}
              onMouseEnter={(e) => { if (status !== "sending") e.target.style.background = "#94716B"; }}
              onMouseLeave={(e) => { if (status !== "sending") e.target.style.background = "#B79891"; }}
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p style={{ color: "#B79891", textAlign: "center", marginTop: "1rem", fontSize: "0.85rem" }}>
                ✓ Message sent successfully!
              </p>
            )}
            {status === "error" && (
              <p style={{ color: "#e57373", textAlign: "center", marginTop: "1rem", fontSize: "0.85rem" }}>
                Something went wrong. Try emailing directly.
              </p>
            )}
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
        input::placeholder, textarea::placeholder { color: rgba(154,136,133,0.4); }
      `}</style>
    </section>
  );
};

export default Contact;