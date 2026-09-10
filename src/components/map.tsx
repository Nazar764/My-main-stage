import { useState } from 'react';
import './map.css';

export default function Map() {
  const [lang, setLang] = useState<'EN' | 'UA'>('EN');

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'EN' ? 'UA' : 'EN'));
  };

  return (
    <header className="bios-header">
      {/* 1. Верхній рядок: Логотип із зображення + Ім'я + Мова */}
      <div className="header-top-bar">
        <div className="brand-badge">
          {/* Якщо файл у public називається logo3.png — вказуємо /logo3.png */}
          <img src="/logo3.png" alt="System Logo" className="header-logo-img" />
          <div className="brand-info">
            <span className="brand-title">NAZAR</span>
            <span className="brand-subtitle">NR BIOS (TM) © 2026</span>
          </div>
        </div>

        <div className="header-controls">
          <span className="sys-ver">VER 1.0.0 // SYS_CRT_PORT_03</span>
          <button className="lang-switcher" onClick={toggleLanguage}>
            LANG: <span className="lang-code">[{lang}]</span>
          </button>
        </div>
      </div>

      {/* 2. Середній рядок: Системні параметри */}
      <div className="hardware-spec">
        <span>CPU: INTERSTELLAR-CORE @ 4.20GHz</span>
        <span>MEMORY: 64KB BASE MEMORY (OK)</span>
        <span>DISK: SOLID STATE PORTFOLIO DETECTED</span>
      </div>

      {/* 3. Нижній рядок: Навігація */}
      <nav className="bios-nav">
        <button className="nav-item active">[ 01. SUMMARY ]</button>
        <button className="nav-item">02. SKILLS</button>
        <button className="nav-item">03. PROJECTS</button>
        <button className="nav-item">04. SERVICES</button>
        <button className="nav-item">05. CONTACT</button>
      </nav>
    </header>
  );
}