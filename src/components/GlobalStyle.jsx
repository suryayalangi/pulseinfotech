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

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--navy); }
    ::-webkit-scrollbar-thumb { background: var(--blue); border-radius: 10px; }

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
    @keyframes ticker {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }

    .fade-up  { animation: fadeUp 0.7s ease forwards; }
    .floating { animation: float 4s ease-in-out infinite; }

    .grad-text {
      background: linear-gradient(135deg, var(--accent), var(--blue), var(--cyan));
      background-size: 200% 200%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradient-shift 4s ease infinite;
    }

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

    .ticker-wrap { overflow: hidden; }
    .ticker-inner {
      display: flex; gap: 0;
      animation: ticker 30s linear infinite;
      width: max-content;
    }
    .ticker-inner:hover { animation-play-state: paused; }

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
      .show-mobile { display: block !important; }
    }

    .tab-btn { 
      padding: 10px 22px; border-radius: 50px; border: 1px solid rgba(255,255,255,0.12);
      background: transparent; color: var(--gray); cursor: pointer;
      font-family: var(--font-body); font-size: 14px; font-weight: 500;
      transition: all 0.25s;
    }
    .tab-btn:hover { color: white; border-color: rgba(255,255,255,0.3); }
    .tab-btn.active {
      background: var(--blue); color: white; border-color: var(--blue);
      box-shadow: 0 6px 20px rgba(124,58,237,0.4);
    }

    .star { color: #FFB800; font-size: 14px; }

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

export default GlobalStyle;
