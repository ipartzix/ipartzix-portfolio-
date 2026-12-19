import { useState, useEffect, useCallback } from 'react';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Publications from './components/Publications';
import Education from './components/Education';
import Contact from './components/Contact';
import CommandPalette from './components/CommandPalette';
import ParticleBackground from './components/ParticleBackground';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('light-mode', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollPct(docHeight > 0 ? (top / docHeight) * 100 : 0);
      setScrolled(top > 30);

      const sections = document.querySelectorAll('section[id]');
      let current = 'home';
      sections.forEach((sec) => {
        if (top >= sec.offsetTop - 150) {
          current = sec.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('main section');
    sections.forEach((sec, idx) => {
      if (idx > 0) sec.classList.add('reveal-section');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    sections.forEach((sec, idx) => {
      if (idx > 0) observer.observe(sec);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handlePointerMove = (e) => {
      const card = e.target.closest?.('.glass-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const copyEmail = () => {
    navigator.clipboard
      .writeText(PROFILE.email)
      .then(() => showToast(`Email copied: ${PROFILE.email}`))
      .catch(() => showToast(`Email: ${PROFILE.email}`));
  };

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    showToast(`Switched to ${next} mode`);
  };

  return (
    <>
      <div id="scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <div className="grid-backdrop" aria-hidden="true" />
      <ParticleBackground theme={theme} />
      <div className="ambient-blob blob-1" aria-hidden="true" />
      <div className="ambient-blob blob-2" aria-hidden="true" />
      <div className="ambient-blob blob-3" aria-hidden="true" />

      <Header
        scrolled={scrolled}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main-content" role="main">
        <Hero onCopyEmail={copyEmail} onShowToast={showToast} />
        <About />
        <Projects />
        <Skills />
        <Publications />
        <Education />
        <Contact onCopyEmail={copyEmail} onShowToast={showToast} />
      </main>

      <footer className="footer" role="contentinfo">
        <div className="wrap footer-inner">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.role}. All rights reserved.
          </div>
          <div className="footer-links">
            <a href="https://github.com/ipartzix" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/ipartzix" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://kaggle.com/ipartzix" target="_blank" rel="noreferrer">
              Kaggle
            </a>
            <a href="https://huggingface.co/ipartzix" target="_blank" rel="noreferrer">
              Hugging Face
            </a>
            <a href="https://leetcode.com/ipartzix" target="_blank" rel="noreferrer">
              LeetCode
            </a>
          </div>
        </div>
      </footer>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />

      <nav className="floating-dock" aria-label="Quick Section Dock">
        {[
          { id: 'home', label: 'Home' },
          { id: 'projects', label: 'Projects' },
          { id: 'skills', label: 'Stack' },
          { id: 'publications', label: 'Papers' },
          { id: 'contact', label: 'Contact' },
        ].map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`dock-item ${activeSection === item.id ? 'active' : ''}`}
          >
            {item.label}
          </a>
        ))}
        <button type="button" className="dock-item" onClick={() => setSearchOpen(true)}>
          ⌘K
        </button>
      </nav>

      <button
        type="button"
        className={`scroll-top-btn ${scrolled ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        title="Back to top"
      >
        <ArrowUp size={18} />
      </button>

      <div id="toast-container" aria-live="polite">
        {toasts.map((t) => (
          <div className="toast" key={t.id}>
            <span>✓</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </>
  );
}
