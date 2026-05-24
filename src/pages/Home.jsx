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
        minHeight: "100vh", display: "flex", alignItems: "center",
        padding: "100px 5% 60px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "10%", right: "5%",
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,0.28) 0%, transparent 78%)",
          filter: "blur(18px)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "5%", left: "10%",
          width: 350, height: 350, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167,139,250,0.2) 0%, transparent 72%)",
          filter: "blur(16px)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="grid-2">
            <div style={{ animation: "fadeUp 0.8s ease forwards" }}>
              <div className="section-tag">🚀 India's Leading IT Company</div>
              <h1 style={{
                fontFamily: "var(--font-head)", fontSize: "clamp(36px, 5vw, 62px)",
                fontWeight: 800, lineHeight: 1.1, marginBottom: 24,
              }}>
                Building Digital<br />
                <span className="grad-text">Experiences That</span><br />
                Drive Results
              </h1>
              <p style={{ color: "var(--gray)", fontSize: 17, lineHeight: 1.8, maxWidth: 480, marginBottom: 36 }}>
                From web development to mobile apps, from SEO to cloud solutions — we deliver world-class technology with 60% cost advantage from India.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => navigate('/services')} style={{ border: "none", cursor: "pointer" }}>
                  Start Your Project →
                </button>
                <button className="btn-outline" onClick={() => navigate('/portfolio')} style={{ border: "none", cursor: "pointer" }}>
                  View Our Work
                </button>
              </div>

              <div style={{ display: "flex", gap: 32, marginTop: 48, flexWrap: "wrap" }}>
                {STATS.map(s => (
                  <div key={s.label}>
                    <div style={{ fontFamily: "var(--font-head)", fontSize: 28, fontWeight: 700, color: "var(--cyan)" }}>{s.value}</div>
                    <div style={{ color: "var(--gray)", fontSize: 13 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="floating" style={{ display: "flex", justifyContent: "center", position: "relative" }}>
              <div style={{
                width: 380, height: 380,
                background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(167,139,250,0.12))",
                borderRadius: "60% 40% 55% 45% / 50% 55% 45% 50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative",
                border: "1px solid rgba(167,139,250,0.16)",
                boxShadow: "0 0 90px rgba(124,58,237,0.18)",
              }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 80 }}>💻</div>
                  <div style={{ fontFamily: "var(--font-head)", fontSize: 20, fontWeight: 700, marginTop: 12 }}>
                    Full Stack Development
                  </div>
                  <div style={{ color: "var(--gray)", fontSize: 13, marginTop: 6 }}>Web · Mobile · Cloud</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker Section */}
      <div style={{
        padding: "20px 0", background: "rgba(124,58,237,0.08)",
        borderTop: "1px solid rgba(167,139,250,0.15)", borderBottom: "1px solid rgba(167,139,250,0.15)",
        overflow: "hidden",
      }}>
        <div className="ticker-inner">
          {["Web Development", "Mobile Apps", "UI/UX Design", "E-Commerce", "SEO & Marketing", "Cloud Solutions", "CMS Development", "Java Spring", "React.js", "Laravel PHP", "Android & iOS", "DevOps & CI/CD", "Web Development", "Mobile Apps", "UI/UX Design", "E-Commerce", "SEO & Marketing", "Cloud Solutions", "CMS Development", "Java Spring", "React.js", "Laravel PHP", "Android & iOS", "DevOps & CI/CD"].map((item, i) => (
            <span key={i} style={{
              padding: "0 32px", color: "rgba(255,255,255,0.7)", fontSize: 14, fontWeight: 500,
              whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 12,
            }}>
              <span style={{ color: "var(--cyan)", fontSize: 10 }}>◆</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* Quick CTA */}
      <section style={{ padding: "80px 5%", textAlign: "center", background: "rgba(124,58,237,0.08)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 className="section-title">Explore Our Services</h2>
          <p className="section-desc" style={{ margin: "20px auto 40px" }}>
            We offer comprehensive digital solutions tailored to your business needs.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="grid-2">
            <button className="btn-primary" onClick={() => navigate('/services')} style={{ border: "none", cursor: "pointer", padding: "12px 24px", fontSize: 14 }}>
              Services
            </button>
            <button className="btn-primary" onClick={() => navigate('/portfolio')} style={{ border: "none", cursor: "pointer", padding: "12px 24px", fontSize: 14 }}>
              Portfolio
            </button>
            <button className="btn-primary" onClick={() => navigate('/about')} style={{ border: "none", cursor: "pointer", padding: "12px 24px", fontSize: 14 }}>
              About Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
