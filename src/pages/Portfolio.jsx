import { useState } from 'react';

const PORTFOLIO = [
  { cat: "Web", title: "EduLearn Portal", desc: "E-learning platform with live classes, quizzes and student dashboards.", tag: "Laravel + Vue.js", img: "📚" },
  { cat: "Mobile", title: "FoodSwift App", desc: "On-demand food delivery app with real-time tracking and payment integration.", tag: "React Native", img: "🍕" },
  { cat: "Ecommerce", title: "LuxuryCart", desc: "Premium e-commerce store with AR product try-on and personalized recommendations.", tag: "Shopify + React", img: "🛍️" },
  { cat: "Web", title: "JobBoard Pro", desc: "AI-powered job portal connecting recruiters and candidates with smart matching.", tag: "Node.js + Angular", img: "💼" },
  { cat: "Mobile", title: "HealthTrack", desc: "Fitness & wellness app with wearable sync, nutrition logs, and health analytics.", tag: "Flutter + Firebase", img: "❤️" },
  { cat: "Web", title: "RealEstate CRM", desc: "Full-featured real estate platform with map search, virtual tours and CRM.", tag: "Spring Boot + React", img: "🏠" },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const cats = ["All", "Web", "Mobile", "Ecommerce"];
  const filtered = filter === "All" ? PORTFOLIO : PORTFOLIO.filter(p => p.cat === filter);

  return (
    <section id="portfolio" style={{ padding: "clamp(50px, 10vw, 100px) 16px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "clamp(32px, 8vw, 48px)" }}>
          <div className="section-tag">Our Work</div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-desc" style={{ margin: "0 auto clamp(24px, 4vw, 32px)" }}>
            A selection of projects we've built for clients across industries and geographies.
          </p>
          <div style={{ display: "flex", gap: "clamp(6px, 2vw, 10px)", justifyContent: "center", flexWrap: "wrap" }}>
            {cats.map(c => (
              <button key={c} className={`tab-btn ${filter === c ? "active" : ""}`} onClick={() => setFilter(c)} style={{ cursor: "pointer", fontSize: "clamp(12px, 2.5vw, 14px)", padding: "8px clamp(16px, 3vw, 22px)" }}>{c}</button>
            ))}
          </div>
        </div>

        <div className="grid-3">
          {filtered.map((p, i) => (
            <div key={i} className="card" style={{ overflow: "hidden", cursor: "pointer" }}>
              <div style={{
                height: "clamp(140px, 35vw, 180px)",
                background: `linear-gradient(135deg, rgba(124,58,237,0.3), rgba(167,139,250,0.15))`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "clamp(40px, 12vw, 64px)", position: "relative",
              }}>
                {p.img}
                <div style={{
                  position: "absolute", top: 12, right: 12,
                  background: "rgba(167,139,250,0.15)", border: "1px solid rgba(167,139,250,0.3)",
                  borderRadius: 20, padding: "4px 10px", fontSize: "clamp(10px, 2vw, 11px)", color: "var(--cyan)", fontWeight: 600,
                }}>{p.cat}</div>
              </div>
              <div style={{ padding: "clamp(16px, 3vw, 24px)" }}>
                <h3 style={{ fontFamily: "var(--font-head)", fontSize: "clamp(15px, 3vw, 18px)", fontWeight: 700, marginBottom: 8 }}>{p.title}</h3>
                <p style={{ color: "var(--gray)", fontSize: "clamp(13px, 2.5vw, 14px)", lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
                <div style={{
                  display: "inline-block", background: "rgba(124,58,237,0.15)",
                  border: "1px solid rgba(124,58,237,0.3)", borderRadius: 20,
                  padding: "4px 12px", fontSize: "clamp(11px, 2.5vw, 12px)", color: "#C084FC",
                }}>{p.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
