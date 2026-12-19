import { useState } from 'react';
import { Menu, Search, Sun, Moon, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'ML Stack' },
  { href: '#publications', label: 'Publications' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({ scrolled, activeSection, theme, onToggleTheme, onOpenSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`} id="mainHeader" role="banner">
      <div className="wrap">
        <a className="brand" href="#home" aria-label="Partha Paul Home">
          <div className="brand-avatar-wrapper">
            <img src={PROFILE.avatarUrl} alt="Partha Paul Profile" className="brand-img" />
            <span className="online-status" title="Available for MLE Roles" />
          </div>
          <div className="brand-text">
            <div className="brand-name">
              {PROFILE.name}
              <span className="dot">.</span>
            </div>
            <div className="brand-tag">{PROFILE.role} · PyTorch &amp; LoRA</div>
          </div>
        </a>

        <nav className="nav" role="navigation" aria-label="Main Navigation">
          <ul className={`nav-list ${menuOpen ? 'show' : ''}`}>
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="search-shortcut-btn"
            onClick={onOpenSearch}
            title="Quick Navigation Search (Ctrl+K)"
            aria-label="Open Search"
          >
            <Search size={15} />
            <span>Search</span>
            <span className="kbd-badge">⌘K</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Toggle Theme"
            title="Switch Light/Dark Theme"
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <button
            type="button"
            className="menu-btn icon-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
