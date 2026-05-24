export default function Footer() {
  const links = ['Home', 'Services', 'Portfolio', 'About'];

  const handleNavClick = (section) => {
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer style={{
      background: "#F5F5F5", borderTop: "1px solid rgba(0,0,0,0.08)",
      padding: "60px 5% 20px",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40, marginBottom: 40 }} className="grid-2">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: "linear-gradient(135deg, #7C3AED, #A78BFA)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 800, fontFamily: "var(--font-head)",
              }}>S</div>
              <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, color: "#1A1A1A" }}>
                IT <span style={{ color: "#7C3AED" }}>Solutions</span>
              </span>
            </div>
            <p style={{ color: "#666666", fontSize: 13, lineHeight: 1.8 }}>
              India's trusted IT partner for web development, mobile apps, and digital transformation. Delivering excellence since 2012.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: 16, color: "#1A1A1A" }}>Quick Links</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {links.map(link => (
                <a key={link} onClick={() => handleNavClick(link)} style={{
                  color: "#666666", fontSize: 13, cursor: "pointer", transition: "color 0.2s",
                }} onMouseEnter={e => e.target.style.color = "#7C3AED"} onMouseLeave={e => e.target.style.color = "#666666"}>
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: 16, color: "#1A1A1A" }}>Services</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Web Development", "Mobile Apps", "UI/UX Design", "E-Commerce"].map(s => (
                <a key={s} style={{
                  color: "#666666", fontSize: 13, cursor: "pointer", transition: "color 0.2s",
                }} onMouseEnter={e => e.target.style.color = "#7C3AED"} onMouseLeave={e => e.target.style.color = "#666666"}>
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: 16, color: "#1A1A1A" }}>Contact</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <a href="mailto:sales@it-solutions.com" style={{
                color: "#7C3AED", fontSize: 13, textDecoration: "none",
              }}>
                📧 sales@it-solutions.com
              </a>
              <a href="tel:+919876543210" style={{
                color: "#7C3AED", fontSize: 13, textDecoration: "none",
              }}>
                📞 +91 98765 43210
              </a>
              <p style={{ color: "#666666", fontSize: 13 }}>
                📍 Ahmedabad, India
              </p>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ color: "#666666", fontSize: 12 }}>© 2026 IT Solutions. All rights reserved.</p>
          <div style={{ display: "flex", gap: 20 }}>
            <a href="#" style={{ color: "#666666", fontSize: 12, textDecoration: "none" }} onMouseEnter={e => e.target.style.color = "#7C3AED"} onMouseLeave={e => e.target.style.color = "#666666"}>Privacy Policy</a>
            <a href="#" style={{ color: "#666666", fontSize: 12, textDecoration: "none" }} onMouseEnter={e => e.target.style.color = "#7C3AED"} onMouseLeave={e => e.target.style.color = "#666666"}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
