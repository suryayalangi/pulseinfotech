export default function Footer() {
  const links = ['Home', 'Services', 'Portfolio', 'About'];

  const handleNavClick = (section) => {
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer style={{
      background: "#F5F5F5", borderTop: "1px solid rgba(0,0,0,0.08)",
      padding: "clamp(40px, 8vw, 60px) 16px 20px",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "clamp(20px, 4vw, 40px)", 
          marginBottom: 40 
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: "linear-gradient(135deg, #7C3AED, #A78BFA)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 800, fontFamily: "var(--font-head)",
                minWidth: 38,
              }}>S</div>
              <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "clamp(14px, 2vw, 16px)", color: "#1A1A1A" }}>
                IT <span style={{ color: "#7C3AED" }}>Solutions</span>
              </span>
            </div>
            <p style={{ color: "#666666", fontSize: "clamp(12px, 2vw, 13px)", lineHeight: 1.8 }}>
              India's trusted IT partner for web development, mobile apps, and digital transformation. Delivering excellence since 2012.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: 16, color: "#1A1A1A", fontSize: "clamp(14px, 2vw, 15px)" }}>Quick Links</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {links.map(link => (
                <a key={link} onClick={() => handleNavClick(link)} style={{
                  color: "#666666", fontSize: "clamp(12px, 2vw, 13px)", cursor: "pointer", 
                  transition: "color 0.2s", display: "block"
                }} onMouseEnter={e => e.target.style.color = "#7C3AED"} onMouseLeave={e => e.target.style.color = "#666666"}>
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: 16, color: "#1A1A1A", fontSize: "clamp(14px, 2vw, 15px)" }}>Services</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Web Development", "Mobile Apps", "UI/UX Design", "E-Commerce"].map(s => (
                <a key={s} style={{
                  color: "#666666", fontSize: "clamp(12px, 2vw, 13px)", cursor: "pointer", 
                  transition: "color 0.2s", display: "block"
                }} onMouseEnter={e => e.target.style.color = "#7C3AED"} onMouseLeave={e => e.target.style.color = "#666666"}>
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: 16, color: "#1A1A1A", fontSize: "clamp(14px, 2vw, 15px)" }}>Contact</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <a href="mailto:sales@it-solutions.com" style={{
                color: "#7C3AED", fontSize: "clamp(12px, 2vw, 13px)", textDecoration: "none", display: "flex", alignItems: "center", gap: 6
              }}>
                📧 <span style={{ wordBreak: "break-word" }}>sales@it-solutions.com</span>
              </a>
              <a href="tel:+919876543210" style={{
                color: "#7C3AED", fontSize: "clamp(12px, 2vw, 13px)", textDecoration: "none", display: "flex", alignItems: "center", gap: 6
              }}>
                📞 +91 98765 43210
              </a>
              <p style={{ color: "#666666", fontSize: "clamp(12px, 2vw, 13px)", margin: 0 }}>
                📍 Ahmedabad, India
              </p>
            </div>
          </div>
        </div>

        <div style={{ 
          borderTop: "1px solid rgba(0,0,0,0.08)", 
          paddingTop: 20, 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          flexDirection: "row",
          gap: 16,
          flexWrap: "wrap"
        }}>
          <p style={{ color: "#666666", fontSize: "clamp(11px, 2vw, 12px)", margin: 0 }}>© 2026 IT Solutions. All rights reserved.</p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="#" style={{ color: "#666666", fontSize: "clamp(11px, 2vw, 12px)", textDecoration: "none" }} onMouseEnter={e => e.target.style.color = "#7C3AED"} onMouseLeave={e => e.target.style.color = "#666666"}>Privacy Policy</a>
            <a href="#" style={{ color: "#666666", fontSize: "clamp(11px, 2vw, 12px)", textDecoration: "none" }} onMouseEnter={e => e.target.style.color = "#7C3AED"} onMouseLeave={e => e.target.style.color = "#666666"}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
