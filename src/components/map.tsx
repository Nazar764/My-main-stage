import { useState } from 'react';
import './map.css';

export default function Map() {
  const [lang, setLang] = useState<'EN' | 'UA'>('EN');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'EN' ? 'UA' : 'EN'));
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header className="bios-header">
      {/* Ліва частина: Логотип + Ім'я + Переключення мови */}
      <div className="header-left-group">
        <div className="brand-badge">
          <img src="/logo3.png" alt="System Logo" className="header-logo-img" />
          <span className="brand-title">NAZAR</span>
        </div>

        <button className="lang-switcher" onClick={toggleLanguage}>
          LANG: <span className="lang-code">[{lang}]</span>
        </button>
      </div>

      {/* Права частина: Навігація + Бургер для мобілок */}
      <div className="header-right-group">
        <button className="burger-btn" onClick={toggleMenu} aria-label="Toggle Menu">
          <span className={`burger-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`burger-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`burger-line ${isMenuOpen ? 'open' : ''}`}></span>
        </button>

        <nav className={`bios-nav ${isMenuOpen ? 'mobile-open' : ''}`}>
          <button className="nav-item active">[ 01. SUMMARY ]</button>
          <button className="nav-item">02. SKILLS</button>
          <button className="nav-item">03. PROJECTS</button>
          <button className="nav-item">04. SERVICES</button>
          <button className="nav-item">05. CONTACT</button>
        </nav>
      </div>
    </header>
  );
}