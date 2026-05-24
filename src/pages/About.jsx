const WHY_US = [
  { icon: "💎", title: "Premium Quality", desc: "We never compromise on code quality, design standards, or delivery timelines." },
  { icon: "⚡", title: "Fast Delivery", desc: "Agile methodology ensures faster time-to-market without sacrificing quality." },
  { icon: "💰", title: "60% Cost Saving", desc: "World-class development at a fraction of the cost compared to Western agencies." },
  { icon: "🔄", title: "Ongoing Support", desc: "We build long-term partnerships with 24/7 technical support and maintenance." },
  { icon: "🌍", title: "Global Experience", desc: "Delivered 500+ projects for clients across USA, UK, Europe, Australia, and Asia." },
  { icon: "🎯", title: "100% Satisfaction", desc: "Client satisfaction is our only KPI — we iterate until you're truly happy." },
];

export default function About() {
  return (
    <section id="about" style={{ padding: "100px 5%" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="grid-2">
          {/* Left visual */}
          <div style={{ position: "relative" }}>
            <div style={{
              background: "linear-gradient(135deg, var(--card), rgba(124,58,237,0.15))",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 20, padding: 40, position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", top: -40, right: -40, width: 150, height: 150,
                background: "radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)",
                borderRadius: "50%",
              }} />
              <div style={{ fontSize: 48, marginBottom: 20 }}>🏢</div>
              <h3 style={{ fontFamily: "var(--font-head)", fontSize: 22, fontWeight: 700, marginBottom: 16 }}>
                Pulse Infotech Private Limited
              </h3>
              <p style={{ color: "var(--gray)", lineHeight: 1.8, marginBottom: 24 }}>
                Founded in Ahmedabad, India — we are a software development and outsourcing company with 12+ years of delivering world-class digital solutions to global clients.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[["🌍", "Global Clients", "USA, UK, EU, AU"], ["⚡", "Fast Delivery", "Agile Process"], ["💰", "Cost Savings", "Up to 60% less"], ["🎯", "100%", "Client Satisfaction"]].map(([icon, label, val], i) => (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "14px 16px",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}>
                    <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>
                    <div style={{ color: "var(--cyan)", fontSize: 12 }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right content */}
          <div>
            <div className="section-tag">About Us</div>
            <h2 className="section-title">
              Your Trusted Technology <span className="grad-text">Partner</span> Since 2012
            </h2>
            <p className="section-desc" style={{ marginBottom: 20 }}>
              Pulse Infotech is a professional web design, development and digital marketing company with a team of skilled professionals in management, programming, design and content.
            </p>
            <p className="section-desc" style={{ marginBottom: 32 }}>
              We provide total web solutions — from domain registration to development, deployment and SEO — with a single motive: <strong style={{ color: "white" }}>100% client satisfaction.</strong>
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 36 }}>
              {WHY_US.slice(0, 4).map((w, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                    background: "rgba(124,58,237,0.15)", border: "1px solid rgba(167,139,250,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
                  }}>{w.icon}</div>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 2 }}>{w.title}</div>
                    <div style={{ color: "var(--gray)", fontSize: 14 }}>{w.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn-primary" style={{ border: "none", cursor: "pointer" }}>
              Work With Us →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
