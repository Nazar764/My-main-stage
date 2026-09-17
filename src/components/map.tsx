import { useState, useEffect, useRef } from 'react';
import './map.css';

interface NavItem {
  id: string;
  num: string;
  label: { EN: string; UA: string };
}

const NAV_ITEMS: NavItem[] = [
  { id: 'summary', num: '01', label: { EN: 'SUMMARY', UA: 'ГОЛОВНА' } },
  { id: 'profile', num: '02', label: { EN: 'PROFILE', UA: 'ПРОФІЛЬ' } },
  { id: 'skills', num: '03', label: { EN: 'SKILLS', UA: 'НАВИЧКИ' } },
  { id: 'projects', num: '04', label: { EN: 'PROJECTS', UA: 'ПРОЄКТИ' } },
  { id: 'contact', num: '05', label: { EN: 'CONTACT', UA: 'КОНТАКТИ' } },
];

export default function Map() {
  const [lang, setLang] = useState<'EN' | 'UA'>('EN');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('summary');

  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef<HTMLDivElement>(null);
  
  // Прапорець для блокування ScrollSpy під час плавного скролу за кліком
  const isManualClickRef = useRef(false);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toggleLanguage = () => setLang((prev) => (prev === 'EN' ? 'UA' : 'EN'));
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  // ScrollSpy (працює при звичайному скролі мишкою)
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '-30% 0px -50% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      // Якщо користувач клікнув по меню — ігноруємо проміжні секції при польоті
      if (isManualClickRef.current) return;

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  // Оновлення позиції неонової рамки
  useEffect(() => {
    if (!navRef.current) return;

    const activeItemEl = navRef.current.querySelector<HTMLAnchorElement>(
      `[data-nav-id="${activeSection}"]`
    );

    if (activeItemEl) {
      setIndicatorStyle({
        left: activeItemEl.offsetLeft,
        width: activeItemEl.offsetWidth,
        opacity: 1,
      });
    }
  }, [activeSection, lang]);

  // Обробник кліку по кнопці навігації
  const handleNavClick = (id: string) => {
    // 1. Встановлюємо активну секцію відразу
    setActiveSection(id);
    setIsMenuOpen(false);

    // 2. Блокуємо ScrollSpy, щоб рамка летіла рівно в ціль без смикань
    isManualClickRef.current = true;

    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }

    // 3. Через 800мс (коли скрол завершився) повертаємо звичайне відстеження
    clickTimeoutRef.current = setTimeout(() => {
      isManualClickRef.current = false;
    }, 800);
  };

  return (
    <header className="bios-header">
      {/* Ліва частина */}
      <div className="header-left-group">
        <div className="brand-badge">
          <img src="/logo3.png" alt="System Logo" className="header-logo-img" />
          <span className="brand-title">NAZAR</span>
        </div>

        <button className="lang-switcher" onClick={toggleLanguage} aria-label="Switch Language">
          LANG: <span className="lang-code">[{lang}]</span>
        </button>
      </div>

      {/* Права частина */}
      <div className="header-right-group">
        <button 
          className={`burger-btn ${isMenuOpen ? 'open' : ''}`} 
          onClick={toggleMenu} 
          aria-label="Toggle Menu"
        >
          <span className="burger-line"></span>
          <span className="burger-line"></span>
          <span className="burger-line"></span>
        </button>

        <nav className={`bios-nav ${isMenuOpen ? 'mobile-open' : ''}`} ref={navRef}>
          {/* Плаваюча неонова рамка, яка пролітає плавно і чітко */}
          <div 
            className="nav-glow-indicator" 
            style={{
              transform: `translateX(${indicatorStyle.left}px)`,
              width: `${indicatorStyle.width}px`,
              opacity: indicatorStyle.opacity,
            }}
          />

          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const text = `${item.num}. ${item.label[lang]}`;

            return (
              <a
                key={item.id}
                data-nav-id={item.id}
                href={`#${item.id}`}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {isActive ? `[ ${text} ]` : text}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}