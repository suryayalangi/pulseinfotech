import { useNavigate } from 'react-router-dom';

const STATS = [
  { value: "500+", label: "Projects Delivered" },
  { value: "12+", label: "Years Experience" },
  { value: "200+", label: "Happy Clients" },
  { value: "60%", label: "Cost Reduction" },
];

const TECH_PREVIEW = ["React.js", "Java Spring", "Node.js", "Python", "Flutter", "AWS"];

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <section id="home" style={{
        minHeight: "clamp(80vh, 100vh, 100vh)", display: "flex", alignItems: "center",
        padding: "clamp(80px, 10vw, 100px) 16px clamp(40px, 8vw, 60px)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "10%", right: "-10%",
          width: "clamp(300px, 40vw, 500px)", height: "clamp(300px, 40vw, 500px)", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,0.28) 0%, transparent 78%)",
          filter: "blur(18px)",
          pointerEvents: "none",
          opacity: 0.6,
        }} />
        <div style={{
          position: "absolute", bottom: "-5%", left: "-5%",
          width: "clamp(200px, 30vw, 350px)", height: "clamp(200px, 30vw, 350px)", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167,139,250,0.2) 0%, transparent 72%)",
          filter: "blur(16px)",
          pointerEvents: "none",
          opacity: 0.6,
        }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(30px, 5vw, 60px)", alignItems: "center" }} className="grid-2">
            <div style={{ animation: "fadeUp 0.8s ease forwards" }}>
              <div className="section-tag">🚀 India's Leading IT Company</div>
              <h1 style={{
                fontFamily: "var(--font-head)", fontSize: "clamp(28px, 6vw, 62px)",
                fontWeight: 800, lineHeight: 1.1, marginBottom: "clamp(16px, 3vw, 24px)",
              }}>
                Building Digital<br />
                <span className="grad-text">Experiences That</span><br />
                Drive Results
              </h1>
              <p style={{ color: "var(--gray)", fontSize: "clamp(14px, 3.5vw, 17px)", lineHeight: 1.8, maxWidth: 480, marginBottom: "clamp(24px, 4vw, 36px)" }}>
                From web development to mobile apps, from SEO to cloud solutions — we deliver world-class technology with 60% cost advantage from India.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => navigate('/services')} style={{ border: "none", cursor: "pointer" }}>
                  Start Your Project →
                </button>
                <button className="btn-outline" onClick={() => navigate('/portfolio')} style={{ border: "none", cursor: "pointer" }}>
                  View Our Work
                </button>
              </div>

              <div style={{ display: "flex", gap: "clamp(16px, 4vw, 32px)", marginTop: "clamp(32px, 5vw, 48px)", flexWrap: "wrap" }}>
                {STATS.map(s => (
                  <div key={s.label}>
                    <div style={{ fontFamily: "var(--font-head)", fontSize: "clamp(22px, 5vw, 28px)", fontWeight: 700, color: "var(--cyan)" }}>{s.value}</div>
                    <div style={{ color: "var(--gray)", fontSize: "clamp(11px, 2.5vw, 13px)" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="floating" style={{ display: "flex", justifyContent: "center", position: "relative", minHeight: "300px" }}>
              <div style={{
                width: "clamp(280px, 70vw, 380px)", height: "clamp(280px, 70vw, 380px)",
                background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(167,139,250,0.12))",
                borderRadius: "60% 40% 55% 45% / 50% 55% 45% 50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative",
                border: "1px solid rgba(167,139,250,0.16)",
                boxShadow: "0 0 90px rgba(124,58,237,0.18)",
              }}>
                <div style={{ textAlign: "center", padding: "0 12px" }}>
                  <div style={{ fontSize: "clamp(48px, 12vw, 80px)" }}>💻</div>
                  <div style={{ fontFamily: "var(--font-head)", fontSize: "clamp(16px, 4vw, 20px)", fontWeight: 700, marginTop: 12 }}>
                    Full Stack Development
                  </div>
                  <div style={{ color: "var(--gray)", fontSize: "clamp(12px, 2.5vw, 13px)", marginTop: 6 }}>Web · Mobile · Cloud</div>
                </div>
                {[
                { emoji: "⚛️", label: "React", top: "-10%", left: "50%", rotate: 0 },
                { emoji: "☕", label: "Java", top: "50%", right: "-10%", rotate: 0 },
                { emoji: "📱", label: "Mobile", bottom: "-10%", left: "50%", rotate: 0 },
                { emoji: "🔍", label: "SEO", top: "50%", left: "-10%", rotate: 0 },
              ].map((b, i) => (
                <div key={i} style={{
                  position: "absolute", ...b,
                  transform: "translate(-50%, -50%)",
                  border: "1px solid rgba(3, 3, 3, 0.28)",
                  borderRadius: 12, padding: "6px 10px",
                  display: "flex", alignItems: "center", gap: 6,
                  fontSize: "clamp(11px, 2.5vw, 13px)", fontWeight: 600,
                  backdropFilter: "blur(10px)",
                  whiteSpace: "nowrap",
                  animation: `float ${3 + i * 0.5}s ease-in-out ${i * 0.5}s infinite`,
                }}>
                  <span>{b.emoji}</span> {b.label}
                </div>
              ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker Section */}
      <div style={{
        padding: "clamp(16px, 3vw, 20px) 0", background: "rgba(124,58,237,0.08)",
        borderTop: "1px solid rgba(167,139,250,0.15)", borderBottom: "1px solid rgba(167,139,250,0.15)",
        overflow: "hidden",
      }}>
        <div className="ticker-inner">
          {["Web Development", "Mobile Apps", "UI/UX Design", "E-Commerce", "SEO & Marketing", "Cloud Solutions", "CMS Development", "Java Spring", "React.js", "Laravel PHP", "Android & iOS", "DevOps & CI/CD", "Web Development", "Mobile Apps", "UI/UX Design", "E-Commerce", "SEO & Marketing", "Cloud Solutions", "CMS Development", "Java Spring", "React.js", "Laravel PHP", "Android & iOS", "DevOps & CI/CD"].map((item, i) => (
            <span key={i} style={{
              padding: "0 clamp(16px, 3vw, 32px)", color: "rgba(29, 27, 27, 0.7)", fontSize: "clamp(12px, 2.5vw, 14px)", fontWeight: 500,
              whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 12,
            }}>
              <span style={{ color: "var(--cyan)", fontSize: 10 }}>◆</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* Quick CTA */}
      <section style={{ padding: "clamp(50px, 10vw, 80px) 16px", textAlign: "center", background: "rgba(124,58,237,0.08)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 className="section-title">Explore Our Services</h2>
          <p className="section-desc" style={{ margin: "clamp(16px, 3vw, 20px) auto 32px" }}>
            We offer comprehensive digital solutions tailored to your business needs.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "clamp(12px, 3vw, 20px)" }} className="grid-2">
            <button className="btn-primary" onClick={() => navigate('/services')} style={{ border: "none", cursor: "pointer", padding: "clamp(10px, 2vw, 12px) clamp(16px, 3vw, 24px)", fontSize: "clamp(12px, 2.5vw, 14px)", justifyContent: "center" }}>
              Services
            </button>
            <button className="btn-primary" onClick={() => navigate('/portfolio')} style={{ border: "none", cursor: "pointer", padding: "clamp(10px, 2vw, 12px) clamp(16px, 3vw, 24px)", fontSize: "clamp(12px, 2.5vw, 14px)", justifyContent: "center" }}>
              Portfolio
            </button>
            <button className="btn-primary" onClick={() => navigate('/about')} style={{ border: "none", cursor: "pointer", padding: "clamp(10px, 2vw, 12px) clamp(16px, 3vw, 24px)", fontSize: "clamp(12px, 2.5vw, 14px)", justifyContent: "center" }}>
              About Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
