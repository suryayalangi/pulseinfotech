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
    <section id="portfolio" style={{ padding: "100px 5%" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div className="section-tag">Our Work</div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-desc" style={{ margin: "0 auto 32px" }}>
            A selection of projects we've built for clients across industries and geographies.
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            {cats.map(c => (
              <button key={c} className={`tab-btn ${filter === c ? "active" : ""}`} onClick={() => setFilter(c)} style={{ cursor: "pointer" }}>{c}</button>
            ))}
          </div>
        </div>

        <div className="grid-3">
          {filtered.map((p, i) => (
            <div key={i} className="card" style={{ overflow: "hidden", cursor: "pointer" }}>
              <div style={{
                height: 180,
                background: `linear-gradient(135deg, rgba(124,58,237,0.3), rgba(167,139,250,0.15))`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 64, position: "relative",
              }}>
                {p.img}
                <div style={{
                  position: "absolute", top: 12, right: 12,
                  background: "rgba(167,139,250,0.15)", border: "1px solid rgba(167,139,250,0.3)",
                  borderRadius: 20, padding: "4px 12px", fontSize: 11, color: "var(--cyan)", fontWeight: 600,
                }}>{p.cat}</div>
              </div>
              <div style={{ padding: 24 }}>
                <h3 style={{ fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{p.title}</h3>
                <p style={{ color: "var(--gray)", fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
                <div style={{
                  display: "inline-block", background: "rgba(124,58,237,0.15)",
                  border: "1px solid rgba(124,58,237,0.3)", borderRadius: 20,
                  padding: "4px 14px", fontSize: 12, color: "#C084FC",
                }}>{p.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
