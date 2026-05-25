import { useEffect, useState } from 'react';

const NAV_LINKS = ['Home', 'Services', 'Portfolio', 'About', 'Contact'];

export default function Navbar({ activeSection = 'Home', setActiveSection = () => {} }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (section) => {
    setActiveSection(section);
    setMenuOpen(false);
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 5%",
        background: scrolled ? "rgba(255, 255, 255, 0.98)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0, 0, 0, 0.08)" : "none",
        transition: "all 0.35s",
        height: 70, display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => handleNavClick('Home')}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: "linear-gradient(135deg, #7C3AED, #A78BFA)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 800, fontFamily: "var(--font-head)",
            minWidth: 38,
          }}>S</div>
          <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "clamp(14px, 2vw, 18px)" }}>
            IT <span style={{ color: "var(--cyan)" }}>Solutions</span>
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hide-mobile" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {NAV_LINKS.map(link => (
            <span key={link} 
              onClick={() => handleNavClick(link)} 
              style={{ 
                cursor: "pointer",
                color: activeSection === link ? "#7C3AED" : "#666666",
                fontWeight: activeSection === link ? 600 : 500,
                fontSize: 14,
                transition: "all 0.2s",
                paddingBottom: 4,
                borderBottom: activeSection === link ? "2px solid #7C3AED" : "2px solid transparent",
              }}>
              {link}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button className="btn-primary hide-mobile" style={{ padding: "10px 22px", fontSize: 13, border: "none", cursor: "pointer" }}
            onClick={() => handleNavClick('Contact')}>Get Free Quote</button>
          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none", border: "1.5px solid rgba(0,0,0,0.15)", borderRadius: 8,
              padding: "8px 10px", cursor: "pointer", color: "#1A1A1A", fontSize: 18,
              display: "none",
              transition: "all 0.3s",
            }}
            className="show-mobile"
            title="Toggle menu">☰</button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-overlay ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)} />
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button onClick={() => setMenuOpen(false)} style={{
          position: "absolute", top: 20, right: 20,
          background: "none", border: "none", color: "#1A1A1A", fontSize: 22, cursor: "pointer",
          padding: "4px 8px",
          transition: "transform 0.2s",
        }}
        onMouseEnter={e => e.target.style.transform = "rotate(90deg)"}
        onMouseLeave={e => e.target.style.transform = "rotate(0deg)"}
        >✕</button>
        {NAV_LINKS.map(link => (
          <span key={link} onClick={() => handleNavClick(link)} style={{
            padding: "14px 16px", borderRadius: 10, cursor: "pointer",
            color: activeSection === link ? "#7C3AED" : "#666666",
            background: activeSection === link ? "rgba(124,58,237,0.08)" : "transparent",
            fontWeight: activeSection === link ? 600 : 500, 
            fontSize: "clamp(13px, 3vw, 15px)", 
            transition: "all 0.2s",
            display: "block",
            textAlign: "left",
          }}>{link}</span>
        ))}
        <div style={{ height: 1, background: "rgba(0,0,0,0.08)", margin: "12px 0" }} />
        <button className="btn-primary" onClick={() => handleNavClick('Contact')} 
          style={{ width: "100%", margin: "12px 0", border: "none", cursor: "pointer" }}>
          Get Free Quote
        </button>
      </div>
    </>
  );
}
