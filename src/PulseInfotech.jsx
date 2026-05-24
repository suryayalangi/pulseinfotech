import { useState, useEffect, useRef } from "react";

/* ─── GLOBAL STYLES ─────────────────────────────────────────────────────── */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --navy:   #050816;
      --navy2:  #0A1128;
      --blue:   #7C3AED;
      --cyan:   #A78BFA;
      --accent: #C084FC;
      --white:  #F8FAFF;
      --offwhite: #EDE9FE;
      --gray:   #A5B4FC;
      --light:  #111827;
      --card:   rgba(10, 14, 34, 0.88);
      --font-head: 'Syne', sans-serif;
      --font-body: 'DM Sans', sans-serif;
      --r: 16px;
      --shadow: 0 24px 80px rgba(10,14,34,0.45);
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: var(--font-body);
      background: var(--navy);
      color: var(--white);
      overflow-x: hidden;
      line-height: 1.6;
    }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--navy); }
    ::-webkit-scrollbar-thumb { background: var(--blue); border-radius: 10px; }

    /* Animations */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(40px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50%       { transform: translateY(-18px); }
    }
    @keyframes pulse-ring {
      0%   { transform: scale(0.8); opacity: 1; }
      100% { transform: scale(2.4); opacity: 0; }
    }
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes gradient-shift {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-30px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes countUp {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

    .fade-up  { animation: fadeUp 0.7s ease forwards; }
    .floating { animation: float 4s ease-in-out infinite; }

    /* Gradient text */
    .grad-text {
      background: linear-gradient(135deg, var(--accent), var(--blue), var(--cyan));
      background-size: 200% 200%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradient-shift 4s ease infinite;
    }

    /* Buttons */
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      background: linear-gradient(135deg, var(--blue), var(--accent));
      color: white; border: none; cursor: pointer;
      padding: 14px 32px; border-radius: 50px;
      font-family: var(--font-body); font-size: 15px; font-weight: 600;
      transition: all 0.3s; text-decoration: none;
      box-shadow: 0 12px 40px rgba(124,58,237,0.35);
    }
    .btn-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 18px 50px rgba(124,58,237,0.45);
    }
    .btn-outline {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(255,255,255,0.03); color: white;
      border: 1.5px solid rgba(167,139,250,0.35); cursor: pointer;
      padding: 14px 32px; border-radius: 50px;
      font-family: var(--font-body); font-size: 15px; font-weight: 500;
      transition: all 0.3s; text-decoration: none;
      backdrop-filter: blur(12px);
    }
    .btn-outline:hover {
      background: rgba(167,139,250,0.12);
      border-color: var(--accent);
      color: var(--accent);
      transform: translateY(-3px);
    }

    /* Section headings */
    .section-tag {
      display: inline-block;
      background: rgba(26,78,219,0.15);
      border: 1px solid rgba(0,198,255,0.3);
      color: var(--cyan);
      font-size: 12px; font-weight: 600; letter-spacing: 2px;
      text-transform: uppercase;
      padding: 6px 16px; border-radius: 50px;
      margin-bottom: 16px;
    }
    .section-title {
      font-family: var(--font-head);
      font-size: clamp(28px, 4vw, 44px);
      font-weight: 700; line-height: 1.2;
      margin-bottom: 16px;
    }
    .section-desc {
      color: var(--gray);
      font-size: 16px; line-height: 1.8;
      max-width: 560px;
    }

    /* Card base */
    .card {
      background: rgba(10, 14, 34, 0.82);
      border: 1px solid rgba(167,139,250,0.18);
      border-radius: var(--r);
      transition: all 0.3s;
      backdrop-filter: blur(18px);
      box-shadow: 0 18px 60px rgba(15, 23, 42, 0.45);
    }
    .card:hover {
      border-color: rgba(193,147,255,0.35);
      transform: translateY(-6px);
      box-shadow: 0 26px 70px rgba(124,58,237,0.25);
    }

    /* Nav link */
    .nav-link {
      color: rgba(255,255,255,0.75);
      text-decoration: none;
      font-size: 14px; font-weight: 500;
      transition: color 0.2s; cursor: pointer;
      padding: 6px 0;
      position: relative;
    }
    .nav-link::after {
      content: '';
      position: absolute; bottom: 0; left: 0;
      width: 0; height: 2px;
      background: var(--cyan);
      transition: width 0.3s;
    }
    .nav-link:hover { color: white; }
    .nav-link:hover::after { width: 100%; }
    .nav-link.active { color: var(--cyan); }
    .nav-link.active::after { width: 100%; }

    /* Mobile menu */
    .mobile-menu {
      position: fixed; top: 0; right: -100%; width: 280px; height: 100vh;
      background: var(--navy2);
      border-left: 1px solid rgba(255,255,255,0.08);
      z-index: 200; padding: 80px 32px 32px;
      transition: right 0.35s cubic-bezier(0.4,0,0.2,1);
      display: flex; flex-direction: column; gap: 8px;
    }
    .mobile-menu.open { right: 0; }
    .mobile-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,0.6);
      z-index: 199; opacity: 0; pointer-events: none; transition: opacity 0.3s;
    }
    .mobile-overlay.open { opacity: 1; pointer-events: all; }

    /* Ticker */
    @keyframes ticker {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    .ticker-wrap { overflow: hidden; }
    .ticker-inner {
      display: flex; gap: 0;
      animation: ticker 30s linear infinite;
      width: max-content;
    }
    .ticker-inner:hover { animation-play-state: paused; }

    /* Grid helpers */
    .grid-2 { display: grid; grid-template-columns: repeat(2,1fr); gap: 24px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 20px; }

    @media(max-width:1024px) {
      .grid-4 { grid-template-columns: repeat(2,1fr); }
      .grid-3 { grid-template-columns: repeat(2,1fr); }
    }
    @media(max-width:768px) {
      .grid-2,.grid-3,.grid-4 { grid-template-columns: 1fr; }
      .hide-mobile { display: none !important; }
    }

    /* Tab active */
    .tab-btn { 
      padding: 10px 22px; border-radius: 50px; border: 1px solid rgba(255,255,255,0.12);
      background: transparent; color: var(--gray); cursor: pointer;
      font-family: var(--font-body); font-size: 14px; font-weight: 500;
      transition: all 0.25s;
    }
    .tab-btn:hover { color: white; border-color: rgba(255,255,255,0.3); }
    .tab-btn.active {
      background: var(--blue); color: white; border-color: var(--blue);
      box-shadow: 0 6px 20px rgba(26,78,219,0.4);
    }

    /* Stars */
    .star { color: #FFB800; font-size: 14px; }

    /* Form inputs */
    .form-input {
      width: 100%; background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1); border-radius: 10px;
      color: white; font-family: var(--font-body); font-size: 15px;
      padding: 14px 18px; outline: none; transition: border-color 0.2s;
    }
    .form-input:focus { border-color: var(--cyan); }
    .form-input::placeholder { color: var(--gray); }
    .form-label {
      display: block; font-size: 13px; font-weight: 500;
      color: var(--gray); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px;
    }
    textarea.form-input { resize: vertical; min-height: 120px; }
  `}</style>
);

/* ─── DATA ──────────────────────────────────────────────────────────────── */
const NAV_LINKS = ["Home", "About", "Services", "Portfolio", "Technologies", "Testimonials", "Careers", "Contact"];

const SERVICES = [
  { icon: "🌐", title: "Web Development", desc: "Custom PHP, Laravel, Node.js, Java Spring and full-stack web applications built for scale and performance.", color: "#1A4EDB" },
  { icon: "📱", title: "Mobile App Development", desc: "Native and cross-platform Android & iOS apps using React Native and Ionic that deliver seamless experiences.", color: "#7C3AED" },
  { icon: "🎨", title: "UI/UX Designing", desc: "Pixel-perfect responsive designs in HTML5/CSS3 with stunning Figma prototypes and logo branding.", color: "#00C6FF" },
  { icon: "🛒", title: "E-Commerce Solutions", desc: "Powerful online stores on Magento, Shopify, OpenCart and WooCommerce with payment gateway integration.", color: "#FF6B35" },
  { icon: "🔍", title: "SEO & Digital Marketing", desc: "Data-driven search engine optimization, Google Ads, and social media marketing to grow your online presence.", color: "#10B981" },
  { icon: "☁️", title: "Cloud & DevOps", desc: "AWS, Azure, GCP cloud migrations, CI/CD pipelines, Docker, and Kubernetes for modern deployments.", color: "#F59E0B" },
  { icon: "⚙️", title: "CMS Development", desc: "WordPress, Joomla, Drupal, and Wix websites — easy to manage, feature-rich, and fully customizable.", color: "#EF4444" },
  { icon: "🔒", title: "Cyber Security", desc: "Security audits, SSL implementation, vulnerability scanning, and GDPR-compliant data protection strategies.", color: "#8B5CF6" },
];

const STATS = [
  { value: "500+", label: "Projects Delivered" },
  { value: "12+", label: "Years Experience" },
  { value: "200+", label: "Happy Clients" },
  { value: "60%", label: "Cost Reduction" },
];

const TECH_TABS = ["Frontend", "Backend", "Mobile", "CMS", "Database", "DevOps"];
const TECH_DATA = {
  Frontend:  ["React.js", "Angular", "Vue.js", "HTML5", "CSS3", "TypeScript", "Next.js", "Tailwind CSS"],
  Backend:   ["Java Spring", "PHP Laravel", "Node.js", "Python Django", "Ruby on Rails", "ASP.NET", "Ext.js", "CodeIgniter"],
  Mobile:    ["React Native", "Android (Kotlin)", "iOS (Swift)", "Ionic", "Flutter", "PWA"],
  CMS:       ["WordPress", "Joomla", "Drupal", "Wix", "Shopify", "Magento"],
  Database:  ["MySQL", "MongoDB", "PostgreSQL", "Redis", "Firebase", "Oracle"],
  DevOps:    ["Docker", "Kubernetes", "AWS", "Azure", "GCP", "Jenkins", "GitHub Actions", "Nginx"],
};

const PORTFOLIO = [
  { cat: "Web", title: "EduLearn Portal", desc: "E-learning platform with live classes, quizzes and student dashboards.", tag: "Laravel + Vue.js", img: "📚" },
  { cat: "Mobile", title: "FoodSwift App", desc: "On-demand food delivery app with real-time tracking and payment integration.", tag: "React Native", img: "🍕" },
  { cat: "Ecommerce", title: "LuxuryCart", desc: "Premium e-commerce store with AR product try-on and personalized recommendations.", tag: "Shopify + React", img: "🛍️" },
  { cat: "Web", title: "JobBoard Pro", desc: "AI-powered job portal connecting recruiters and candidates with smart matching.", tag: "Node.js + Angular", img: "💼" },
  { cat: "Mobile", title: "HealthTrack", desc: "Fitness & wellness app with wearable sync, nutrition logs, and health analytics.", tag: "Flutter + Firebase", img: "❤️" },
  { cat: "Web", title: "RealEstate CRM", desc: "Full-featured real estate platform with map search, virtual tours and CRM.", tag: "Spring Boot + React", img: "🏠" },
];

const TESTIMONIALS = [
  { name: "Michael Thompson", role: "CEO, TechVentures UK", text: "Pulse Infotech delivered our complex web platform in record time. The quality was exceptional and their communication throughout was flawless. Highly recommended!", stars: 5, avatar: "MT" },
  { name: "Sarah Müller", role: "Product Manager, Berlin Digital", text: "We had difficulties during the project but they solved every problem perfectly. Professional, skilled, and genuinely invested in our success. Would work with them again.", stars: 5, avatar: "SM" },
  { name: "Rajesh Patel", role: "Founder, StartupHub India", text: "Outstanding mobile app development. They understood our vision instantly and delivered a polished product that our users love. Cost-effective and timely.", stars: 5, avatar: "RP" },
  { name: "Emma Williams", role: "Marketing Director, RetailFlow", text: "Our Shopify store was completely transformed. Sales increased 40% after their redesign and SEO work. An incredible team with deep e-commerce expertise.", stars: 5, avatar: "EW" },
];

const CAREERS = [
  { role: "Senior Java Developer", exp: "3–6 years", type: "Full Time", skills: ["Spring Boot", "Microservices", "MySQL"] },
  { role: "React.js Developer", exp: "2–4 years", type: "Full Time", skills: ["React", "TypeScript", "REST APIs"] },
  { role: "UI/UX Designer", exp: "2–5 years", type: "Full Time", skills: ["Figma", "Photoshop", "HTML/CSS"] },
  { role: "Android Developer", exp: "2–4 years", type: "Full Time", skills: ["Kotlin", "Firebase", "REST APIs"] },
  { role: "DevOps Engineer", exp: "3–5 years", type: "Full Time", skills: ["Docker", "Kubernetes", "AWS"] },
  { role: "WordPress Developer", exp: "1–3 years", type: "Full Time", skills: ["WordPress", "PHP", "WooCommerce"] },
];

const WHY_US = [
  { icon: "💎", title: "Premium Quality", desc: "We never compromise on code quality, design standards, or delivery timelines." },
  { icon: "⚡", title: "Fast Delivery", desc: "Agile methodology ensures faster time-to-market without sacrificing quality." },
  { icon: "💰", title: "60% Cost Saving", desc: "World-class development at a fraction of the cost compared to Western agencies." },
  { icon: "🔄", title: "Ongoing Support", desc: "We build long-term partnerships with 24/7 technical support and maintenance." },
  { icon: "🌍", title: "Global Experience", desc: "Delivered 500+ projects for clients across USA, UK, Europe, Australia, and Asia." },
  { icon: "🎯", title: "100% Satisfaction", desc: "Client satisfaction is our only KPI — we iterate until you're truly happy." },
];

/* ─── COMPONENTS ────────────────────────────────────────────────────────── */

function Navbar({ activeSection, setActiveSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (section) => {
    setActiveSection(section);
    setMenuOpen(false);
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 5%",
        background: scrolled ? "rgba(10,22,40,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.35s",
        height: 70, display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("Home")}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: "linear-gradient(135deg, var(--blue), var(--cyan))",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 800, fontFamily: "var(--font-head)",
          }}>S</div>
          <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 18 }}>
            IT <span style={{ color: "var(--cyan)" }}>Solutions</span>
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hide-mobile" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {NAV_LINKS.slice(0, 7).map(link => (
            <span key={link} className={`nav-link ${activeSection === link ? "active" : ""}`}
              onClick={() => scrollTo(link)}>{link}</span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button className="btn-primary hide-mobile" style={{ padding: "10px 22px", fontSize: 13 }}
            onClick={() => scrollTo("Contact")}>Get Free Quote</button>
          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8,
              padding: "8px 10px", cursor: "pointer", color: "white", fontSize: 18,
              display: "none",
            }}
            className="show-mobile">☰</button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-overlay ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)} />
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button onClick={() => setMenuOpen(false)} style={{
          position: "absolute", top: 20, right: 20,
          background: "none", border: "none", color: "white", fontSize: 22, cursor: "pointer",
        }}>✕</button>
        {NAV_LINKS.map(link => (
          <span key={link} onClick={() => scrollTo(link)} style={{
            padding: "12px 16px", borderRadius: 10, cursor: "pointer",
            color: activeSection === link ? "var(--cyan)" : "rgba(255,255,255,0.8)",
            background: activeSection === link ? "rgba(0,198,255,0.08)" : "transparent",
            fontWeight: 500, fontSize: 15, transition: "all 0.2s",
          }}>{link}</span>
        ))}
      </div>
    </>
  );
}

function HeroSection() {
  return (
    <section id="home" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "100px 5% 60px",
      position: "relative", overflow: "hidden",
    }}>
      {/* BG gradient orbs */}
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
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}
          className="grid-2">
          {/* Left */}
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
              From web development to mobile apps, from SEO to cloud solutions — 
              we deliver world-class technology with 60% cost advantage from India.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href="#contact" className="btn-primary" onClick={e => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}>
                Start Your Project →
              </a>
              <a href="#portfolio" className="btn-outline" onClick={e => { e.preventDefault(); document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" }); }}>
                View Our Work
              </a>
            </div>

            {/* Mini stats */}
            <div style={{ display: "flex", gap: 32, marginTop: 48, flexWrap: "wrap" }}>
              {STATS.map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily: "var(--font-head)", fontSize: 28, fontWeight: 700, color: "var(--cyan)" }}>{s.value}</div>
                  <div style={{ color: "var(--gray)", fontSize: 13 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — animated visual */}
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
              {/* Orbiting badges */}
              {[
                { emoji: "⚛️", label: "React", top: "-10%", left: "50%", rotate: 0 },
                { emoji: "☕", label: "Java", top: "50%", right: "-10%", rotate: 0 },
                { emoji: "📱", label: "Mobile", bottom: "-10%", left: "50%", rotate: 0 },
                { emoji: "🔍", label: "SEO", top: "50%", left: "-10%", rotate: 0 },
              ].map((b, i) => (
                <div key={i} style={{
                  position: "absolute", ...b,
                  transform: "translate(-50%, -50%)",
                  background: "var(--card)",
                  border: "1px solid rgba(167,139,250,0.28)",
                  borderRadius: 12, padding: "8px 14px",
                  display: "flex", alignItems: "center", gap: 6,
                  fontSize: 13, fontWeight: 600,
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
  );
}

function TickerSection() {
  const items = ["Web Development", "Mobile Apps", "UI/UX Design", "E-Commerce", "SEO & Marketing", "Cloud Solutions", "CMS Development", "Java Spring", "React.js", "Laravel PHP", "Android & iOS", "DevOps & CI/CD"];
  const doubled = [...items, ...items];
  return (
    <div style={{
      padding: "20px 0", background: "rgba(124,58,237,0.08)",
      borderTop: "1px solid rgba(167,139,250,0.15)", borderBottom: "1px solid rgba(167,139,250,0.15)",
      overflow: "hidden",
    }}>
      <div className="ticker-inner">
        {doubled.map((item, i) => (
          <span key={i} style={{
            padding: "0 32px", color: "rgba(255,255,255,0.7)", fontSize: 14, fontWeight: 500,
            whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 12,
          }}>
            <span style={{ color: "var(--cyan)", fontSize: 10 }}>◆</span> {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" style={{ padding: "100px 5%" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}
          className="grid-2">
          {/* Left visual */}
          <div style={{ position: "relative" }}>
            <div style={{
              background: "linear-gradient(135deg, var(--card), rgba(26,78,219,0.15))",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 20, padding: 40, position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", top: -40, right: -40, width: 150, height: 150,
                background: "radial-gradient(circle, rgba(0,198,255,0.15) 0%, transparent 70%)",
                borderRadius: "50%",
              }} />
              <div style={{ fontSize: 48, marginBottom: 20 }}>🏢</div>
              <h3 style={{ fontFamily: "var(--font-head)", fontSize: 22, fontWeight: 700, marginBottom: 16 }}>
                Pulse Infotech Private Limited
              </h3>
              <p style={{ color: "var(--gray)", lineHeight: 1.8, marginBottom: 24 }}>
                Founded in Ahmedabad, India — we are a software development and outsourcing company 
                with 12+ years of delivering world-class digital solutions to global clients.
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
              Pulse Infotech is a professional web design, development and digital marketing company 
              with a team of skilled professionals in management, programming, design and content.
            </p>
            <p className="section-desc" style={{ marginBottom: 32 }}>
              We provide total web solutions — from domain registration to development, deployment 
              and SEO — with a single motive: <strong style={{ color: "white" }}>100% client satisfaction.</strong>
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 36 }}>
              {WHY_US.slice(0, 4).map((w, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                    background: "rgba(26,78,219,0.15)", border: "1px solid rgba(0,198,255,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
                  }}>{w.icon}</div>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 2 }}>{w.title}</div>
                    <div style={{ color: "var(--gray)", fontSize: 14 }}>{w.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn-primary" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              Work With Us →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" style={{ padding: "100px 5%", background: "rgba(255,255,255,0.015)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-tag">Our Services</div>
          <h2 className="section-title">Comprehensive Digital Solutions</h2>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            From idea to deployment — we cover every aspect of your digital journey with expertise and dedication.
          </p>
        </div>

        <div className="grid-4">
          {SERVICES.map((svc, i) => (
            <div key={i} className="card" style={{
              padding: 28, cursor: "pointer",
              borderTop: `3px solid ${svc.color}`,
              animationDelay: `${i * 0.05}s`,
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: 12,
                background: `${svc.color}20`, border: `1px solid ${svc.color}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 24, marginBottom: 18,
              }}>{svc.icon}</div>
              <h3 style={{ fontFamily: "var(--font-head)", fontSize: 17, fontWeight: 700, marginBottom: 10 }}>
                {svc.title}
              </h3>
              <p style={{ color: "var(--gray)", fontSize: 14, lineHeight: 1.7 }}>{svc.desc}</p>
              <div style={{ marginTop: 20, color: "var(--cyan)", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                Learn More <span style={{ fontSize: 16 }}>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioSection() {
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
              <button key={c} className={`tab-btn ${filter === c ? "active" : ""}`} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
        </div>

        <div className="grid-3">
          {filtered.map((p, i) => (
            <div key={i} className="card" style={{ overflow: "hidden", cursor: "pointer" }}>
              <div style={{
                height: 180,
                background: `linear-gradient(135deg, rgba(26,78,219,0.3), rgba(0,198,255,0.15))`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 64, position: "relative",
              }}>
                {p.img}
                <div style={{
                  position: "absolute", top: 12, right: 12,
                  background: "rgba(0,198,255,0.15)", border: "1px solid rgba(0,198,255,0.3)",
                  borderRadius: 20, padding: "4px 12px", fontSize: 11, color: "var(--cyan)", fontWeight: 600,
                }}>{p.cat}</div>
              </div>
              <div style={{ padding: 24 }}>
                <h3 style={{ fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{p.title}</h3>
                <p style={{ color: "var(--gray)", fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
                <div style={{
                  display: "inline-block", background: "rgba(26,78,219,0.15)",
                  border: "1px solid rgba(26,78,219,0.3)", borderRadius: 20,
                  padding: "4px 14px", fontSize: 12, color: "#93C5FD",
                }}>{p.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechSection() {
  const [activeTab, setActiveTab] = useState("Frontend");

  return (
    <section id="technologies" style={{ padding: "100px 5%", background: "rgba(255,255,255,0.015)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}
          className="grid-2">
          <div>
            <div className="section-tag">Technologies</div>
            <h2 className="section-title">
              Expertise Across <span className="grad-text">Every Stack</span>
            </h2>
            <p className="section-desc" style={{ marginBottom: 32 }}>
              Our team is proficient in a comprehensive range of modern technologies — 
              from React and Angular to Java Spring, Laravel, Flutter, and beyond.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 32 }}>
              {TECH_TABS.map(tab => (
                <button key={tab} className={`tab-btn ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}>{tab}</button>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {TECH_DATA[activeTab].map((tech, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 10, padding: "10px 18px", fontSize: 14, fontWeight: 500,
                  transition: "all 0.2s", cursor: "default",
                  animation: `fadeUp 0.4s ease ${i * 0.05}s both`,
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--cyan)"; e.currentTarget.style.color = "var(--cyan)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "white"; }}>
                  {tech}
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual skill bars */}
          <div className="card" style={{ padding: 36 }}>
            <h3 style={{ fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 700, marginBottom: 28 }}>
              Our Core Expertise
            </h3>
            {[
              { skill: "Web Development", pct: 95 },
              { skill: "Mobile Apps", pct: 90 },
              { skill: "UI/UX Design", pct: 88 },
              { skill: "E-Commerce", pct: 85 },
              { skill: "SEO & Digital Marketing", pct: 82 },
              { skill: "Cloud & DevOps", pct: 78 },
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: 22 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{item.skill}</span>
                  <span style={{ color: "var(--cyan)", fontSize: 14, fontWeight: 600 }}>{item.pct}%</span>
                </div>
                <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 6 }}>
                  <div style={{
                    height: "100%", width: `${item.pct}%`,
                    background: "linear-gradient(90deg, var(--blue), var(--cyan))",
                    borderRadius: 6,
                    transition: "width 1.5s ease",
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section style={{
      padding: "80px 5%",
      background: "linear-gradient(135deg, rgba(26,78,219,0.2), rgba(0,198,255,0.08))",
      borderTop: "1px solid rgba(0,198,255,0.15)", borderBottom: "1px solid rgba(0,198,255,0.15)",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40, textAlign: "center" }}
          className="grid-4">
          {[
            { val: "500+", lbl: "Projects Delivered", icon: "🚀" },
            { val: "200+", lbl: "Happy Clients Worldwide", icon: "🌍" },
            { val: "12+", lbl: "Years of Excellence", icon: "⭐" },
            { val: "60%", lbl: "Cost Savings vs Western Agencies", icon: "💰" },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>{s.icon}</div>
              <div style={{
                fontFamily: "var(--font-head)", fontSize: 44, fontWeight: 800,
                background: "linear-gradient(135deg, var(--cyan), white)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>{s.val}</div>
              <div style={{ color: "var(--gray)", fontSize: 14, marginTop: 6 }}>{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonials" style={{ padding: "100px 5%" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-tag">Testimonials</div>
          <h2 className="section-title">What Our Clients Say</h2>
        </div>

        <div className="grid-2">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="card" style={{ padding: 32, position: "relative" }}
              onClick={() => setActive(i)}>
              <div style={{ fontSize: 48, color: "rgba(0,198,255,0.2)", fontFamily: "serif",
                position: "absolute", top: 20, right: 24, lineHeight: 1 }}>"</div>
              <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                {[...Array(t.stars)].map((_, j) => <span key={j} className="star">★</span>)}
              </div>
              <p style={{ color: "rgba(255,255,255,0.85)", lineHeight: 1.8, fontSize: 15, marginBottom: 24, fontStyle: "italic" }}>
                "{t.text}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--blue), var(--cyan))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700, fontSize: 14,
                }}>{t.avatar}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{t.name}</div>
                  <div style={{ color: "var(--gray)", fontSize: 13 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  return (
    <section style={{ padding: "100px 5%", background: "rgba(255,255,255,0.015)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-tag">Why Choose Us</div>
          <h2 className="section-title">The Pulse Infotech <span className="grad-text">Advantage</span></h2>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            We don't just build products — we build lasting partnerships based on trust, quality, and results.
          </p>
        </div>
        <div className="grid-3">
          {WHY_US.map((w, i) => (
            <div key={i} className="card" style={{ padding: 28, textAlign: "center" }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>{w.icon}</div>
              <h3 style={{ fontFamily: "var(--font-head)", fontSize: 17, fontWeight: 700, marginBottom: 10 }}>{w.title}</h3>
              <p style={{ color: "var(--gray)", fontSize: 14, lineHeight: 1.7 }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CareersSection() {
  const [applied, setApplied] = useState(null);

  return (
    <section id="careers" style={{ padding: "100px 5%" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-tag">Careers</div>
          <h2 className="section-title">Join Our <span className="grad-text">Team</span></h2>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            We believe in equal opportunities, work-life balance, and a dynamic environment where you grow every day.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {CAREERS.map((job, i) => (
            <div key={i} className="card" style={{
              padding: "24px 28px",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              flexWrap: "wrap", gap: 16,
            }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <h3 style={{ fontFamily: "var(--font-head)", fontSize: 17, fontWeight: 700 }}>{job.role}</h3>
                <div style={{ color: "var(--gray)", fontSize: 14, marginTop: 4 }}>
                  Experience: {job.exp} · {job.type}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {job.skills.map((s, j) => (
                  <span key={j} style={{
                    background: "rgba(26,78,219,0.15)", border: "1px solid rgba(26,78,219,0.3)",
                    borderRadius: 20, padding: "4px 12px", fontSize: 12, color: "#93C5FD",
                  }}>{s}</span>
                ))}
              </div>
              <button className={applied === i ? "btn-outline" : "btn-primary"}
                style={{ padding: "10px 22px", fontSize: 14, whiteSpace: "nowrap" }}
                onClick={() => setApplied(i)}>
                {applied === i ? "✓ Applied!" : "Apply Now"}
              </button>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: 32, marginTop: 24, textAlign: "center" }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>📩</div>
          <h3 style={{ fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
            Don't see your role?
          </h3>
          <p style={{ color: "var(--gray)", fontSize: 14, marginBottom: 20 }}>
            We're always looking for talented people. Send your resume to <strong style={{ color: "var(--cyan)" }}>sales@pulseinfotech.com</strong>
          </p>
          <button className="btn-outline" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
            Send Your Resume
          </button>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  };

  return (
    <section id="contact" style={{ padding: "100px 5%", background: "rgba(255,255,255,0.015)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-tag">Contact Us</div>
          <h2 className="section-title">Let's Build Something <span className="grad-text">Great Together</span></h2>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            Get a free consultation and project quote. We respond within 24 hours.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 40, alignItems: "start" }}
          className="grid-2">
          {/* Info */}
          <div>
            {[
              { icon: "📍", title: "Address", val: "Ahmedabad, Gujarat, India — 380015" },
              { icon: "📧", title: "Email", val: "sales@pulseinfotech.com" },
              { icon: "📞", title: "Phone", val: "+91 98765 43210" },
              { icon: "⏰", title: "Working Hours", val: "Mon–Sat: 9:00 AM – 7:00 PM IST" },
            ].map((item, i) => (
              <div key={i} className="card" style={{ padding: "20px 24px", marginBottom: 16, display: "flex", gap: 18, alignItems: "center" }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                  background: "rgba(0,198,255,0.1)", border: "1px solid rgba(0,198,255,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
                }}>{item.icon}</div>
                <div>
                  <div style={{ color: "var(--gray)", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{item.title}</div>
                  <div style={{ fontSize: 15, fontWeight: 500, marginTop: 2 }}>{item.val}</div>
                </div>
              </div>
            ))}

            <div className="card" style={{ padding: 24, marginTop: 8 }}>
              <div style={{ fontWeight: 600, marginBottom: 12 }}>Follow Us</div>
              <div style={{ display: "flex", gap: 10 }}>
                {["LinkedIn", "Twitter", "Facebook", "Instagram"].map((s, i) => (
                  <div key={i} style={{
                    padding: "8px 14px", borderRadius: 8, fontSize: 13,
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                    cursor: "pointer", transition: "all 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(26,78,219,0.2)"; e.currentTarget.style.borderColor = "var(--blue)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="card" style={{ padding: 36 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: 60, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontFamily: "var(--font-head)", fontSize: 22, fontWeight: 700, marginBottom: 10 }}>Message Sent!</h3>
                <p style={{ color: "var(--gray)" }}>We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: "var(--font-head)", fontSize: 20, fontWeight: 700, marginBottom: 28 }}>Get a Free Quote</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
                  <div>
                    <label className="form-label">Your Name *</label>
                    <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="John Smith" />
                  </div>
                  <div>
                    <label className="form-label">Email Address *</label>
                    <input className="form-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@company.com" />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
                  <div>
                    <label className="form-label">Phone Number</label>
                    <input className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 234 567 8900" />
                  </div>
                  <div>
                    <label className="form-label">Service Needed</label>
                    <select className="form-input" name="service" value={form.service} onChange={handleChange}
                      style={{ cursor: "pointer" }}>
                      <option value="">Select a service</option>
                      {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label className="form-label">Your Message *</label>
                  <textarea className="form-input" name="message" value={form.message} onChange={handleChange}
                    placeholder="Tell us about your project, requirements, and timeline..." />
                </div>
                <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={handleSubmit}>
                  Send Message →
                </button>
                <p style={{ color: "var(--gray)", fontSize: 12, textAlign: "center", marginTop: 14 }}>
                  🔒 Your information is secure and will never be shared.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ setActiveSection }) {
  const scrollTo = (section) => {
    setActiveSection(section);
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{
      background: "var(--navy2)", borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "60px 5% 30px",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.5fr", gap: 40, marginBottom: 48 }}
          className="grid-2">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: "linear-gradient(135deg, var(--blue), var(--cyan))",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 800, fontFamily: "var(--font-head)",
              }}>P</div>
              <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 18 }}>
                Pulse <span style={{ color: "var(--cyan)" }}>Infotech</span>
              </span>
            </div>
            <p style={{ color: "var(--gray)", fontSize: 14, lineHeight: 1.8, maxWidth: 280, marginBottom: 20 }}>
              India's trusted IT partner for web development, mobile apps, and digital transformation. 
              Delivering excellence since 2012.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {["in", "tw", "fb", "ig"].map((s, i) => (
                <div key={i} style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, cursor: "pointer", fontWeight: 700, color: "var(--gray)",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "var(--blue)"; e.currentTarget.style.color = "white"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "var(--gray)"; }}>
                  {s.toUpperCase()}
                </div>
              ))}
            </div>
          </div>

          {/* Services links */}
          <div>
            <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: 20, fontSize: 15 }}>Services</div>
            {["Web Development", "Mobile Apps", "UI/UX Design", "E-Commerce", "SEO Marketing", "Cloud DevOps"].map(l => (
              <div key={l} style={{ color: "var(--gray)", fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "var(--cyan)"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--gray)"}>
                {l}
              </div>
            ))}
          </div>

          {/* Quick links */}
          <div>
            <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: 20, fontSize: 15 }}>Company</div>
            {NAV_LINKS.map(l => (
              <div key={l} style={{ color: "var(--gray)", fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                onClick={() => scrollTo(l)}
                onMouseEnter={e => e.currentTarget.style.color = "var(--cyan)"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--gray)"}>
                {l}
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: 20, fontSize: 15 }}>Newsletter</div>
            <p style={{ color: "var(--gray)", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
              Get the latest tech insights and company updates delivered to your inbox.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <input className="form-input" placeholder="Your email" style={{ flex: 1, padding: "12px 14px", fontSize: 14 }} />
              <button className="btn-primary" style={{ padding: "12px 18px", borderRadius: 10, flexShrink: 0 }}>→</button>
            </div>
            <div style={{ marginTop: 20 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 10 }}>Contact</div>
              <div style={{ color: "var(--gray)", fontSize: 13, lineHeight: 2 }}>
                📧 sales@pulseinfotech.com<br />
                📞 +91 98765 43210<br />
                📍 Ahmedabad, India
              </div>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24,
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12,
        }}>
          <div style={{ color: "var(--gray)", fontSize: 13 }}>
            © {new Date().getFullYear()} Pulse Infotech. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(l => (
              <span key={l} style={{ color: "var(--gray)", fontSize: 13, cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "white"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--gray)"}>
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── APP ───────────────────────────────────────────────────────────────── */
export default function App() {
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const matched = NAV_LINKS.find(l => l.toLowerCase() === id);
          if (matched) setActiveSection(matched);
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });

    NAV_LINKS.forEach(link => {
      const el = document.getElementById(link.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <GlobalStyle />
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <HeroSection />
        <TickerSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <StatsSection />
        <TechSection />
        <TestimonialsSection />
        <WhyUsSection />
        <CareersSection />
        <ContactSection />
      </main>
      <Footer setActiveSection={setActiveSection} />

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={{
          position: "fixed", bottom: 28, right: 28, zIndex: 90,
          width: 46, height: 46, borderRadius: "50%",
          background: "linear-gradient(135deg, var(--blue), var(--cyan))",
          border: "none", color: "white", cursor: "pointer",
          fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 6px 24px rgba(26,78,219,0.5)",
          transition: "transform 0.2s",
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px) scale(1.05)"}
        onMouseLeave={e => e.currentTarget.style.transform = "none"}
        title="Back to top">↑</button>
    </>
  );
}
