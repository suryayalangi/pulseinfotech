import { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';
import './styles/global.css';

const NAV_LINKS = ['Home', 'Services', 'Portfolio', 'About', 'Contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('Home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const matched = NAV_LINKS.find(l => l.toLowerCase() === id);
            if (matched) setActiveSection(matched);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    NAV_LINKS.forEach(link => {
      const el = document.getElementById(link.toLowerCase());
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (section) => {
    setActiveSection(section);
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Router>
      <Navbar activeSection={activeSection} setActiveSection={scrollTo} />
      <main style={{ paddingTop: 70 }}>
        <div id="home"><Home /></div>
        <div id="services"><Services /></div>
        <div id="portfolio"><Portfolio /></div>
        <div id="about"><About /></div>
        <div id="contact"><Contact /></div>
      </main>
      <Footer />
      <BackToTopButton />
    </Router>
  );
}

function BackToTopButton() {
  const handleClick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button
      onClick={handleClick}
      style={{
        position: 'fixed',
        bottom: 28,
        right: 28,
        zIndex: 90,
        width: 46,
        height: 46,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, var(--blue), var(--cyan))',
        border: 'none',
        color: 'white',
        cursor: 'pointer',
        fontSize: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 6px 24px rgba(124, 58, 237, 0.5)',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'none')}
      title="Back to top"
    >
      ↑
    </button>
  );
}
