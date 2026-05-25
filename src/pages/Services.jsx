const SERVICES = [
  { icon: "🌐", title: "Web Development", desc: "Custom PHP, Laravel, Node.js, Java Spring and full-stack web applications built for scale and performance.", color: "#7C3AED" },
  { icon: "📱", title: "Mobile App Development", desc: "Native and cross-platform Android & iOS apps using React Native and Ionic that deliver seamless experiences.", color: "#A78BFA" },
  { icon: "🎨", title: "UI/UX Designing", desc: "Pixel-perfect responsive designs in HTML5/CSS3 with stunning Figma prototypes and logo branding.", color: "#C084FC" },
  { icon: "🛒", title: "E-Commerce Solutions", desc: "Powerful online stores on Magento, Shopify, OpenCart and WooCommerce with payment gateway integration.", color: "#A78BFA" },
  { icon: "🔍", title: "SEO & Digital Marketing", desc: "Data-driven search engine optimization, Google Ads, and social media marketing to grow your online presence.", color: "#7C3AED" },
  { icon: "☁️", title: "Cloud & DevOps", desc: "AWS, Azure, GCP cloud migrations, CI/CD pipelines, Docker, and Kubernetes for modern deployments.", color: "#C084FC" },
  { icon: "⚙️", title: "CMS Development", desc: "WordPress, Joomla, Drupal, and Wix websites — easy to manage, feature-rich, and fully customizable.", color: "#A78BFA" },
  { icon: "🔒", title: "Cyber Security", desc: "Security audits, SSL implementation, vulnerability scanning, and GDPR-compliant data protection strategies.", color: "#7C3AED" },
];

export default function Services() {
  return (
    <section id="services" style={{ padding: "clamp(50px, 10vw, 100px) 16px", background: "rgba(255,255,255,0.015)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "clamp(40px, 8vw, 60px)" }}>
          <div className="section-tag">Our Services</div>
          <h2 className="section-title">Comprehensive Digital Solutions</h2>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            From idea to deployment — we cover every aspect of your digital journey with expertise and dedication.
          </p>
        </div>

        <div className="grid-4">
          {SERVICES.map((svc, i) => (
            <div key={i} className="card" style={{
              padding: "clamp(20px, 4vw, 28px)", cursor: "pointer",
              borderTop: `3px solid ${svc.color}`,
              animationDelay: `${i * 0.05}s`,
            }}>
              <div style={{
                width: "clamp(44px, 8vw, 52px)", height: "clamp(44px, 8vw, 52px)", borderRadius: 12,
                background: `${svc.color}20`, border: `1px solid ${svc.color}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "clamp(20px, 5vw, 24px)", marginBottom: 16,
                flexShrink: 0,
              }}>{svc.icon}</div>
              <h3 style={{ fontFamily: "var(--font-head)", fontSize: "clamp(15px, 3vw, 17px)", fontWeight: 700, marginBottom: 10 }}>
                {svc.title}
              </h3>
              <p style={{ color: "var(--gray)", fontSize: "clamp(13px, 2.5vw, 14px)", lineHeight: 1.7 }}>{svc.desc}</p>
              <div style={{ marginTop: 16, color: "var(--cyan)", fontSize: "clamp(12px, 2.5vw, 13px)", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                Learn More <span style={{ fontSize: 16 }}>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
