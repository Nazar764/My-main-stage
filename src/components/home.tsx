import { useEffect, useState, type ReactElement } from 'react';
import GlitchText from './GlitchText';
import './home.css';

export default function Home(): ReactElement {
  const prefix = "HELLO, I'M ";
  const name = 'NAZAR';
  const suffix = '.';
  const [typedCharacters, setTypedCharacters] = useState(0);
  const [phase, setPhase] = useState<'booting' | 'resizing' | 'typing' | 'complete'>('booting');
  const [showCursor, setShowCursor] = useState(true);

  const isTypingDone = phase === 'complete';
  const prefixCount = prefix.length;
  const nameCount = name.length;
  const typedPrefix = prefix.slice(0, Math.min(typedCharacters, prefixCount));
  const typedNameCount = Math.max(0, Math.min(typedCharacters - prefixCount, nameCount));
  const typedName = name.slice(0, typedNameCount);
  const typedSuffix = typedCharacters > prefixCount + nameCount ? suffix : '';

  useEffect(() => {
    // 1. Курсор підходить до нижнього правого кута малого вікна
    const resizeTimer = window.setTimeout(() => setPhase('resizing'), 600);
    // 2. Рамки розтягнулися — вмикаємо контент і друк
    const typingPhaseTimer = window.setTimeout(() => setPhase('typing'), 1450);

    let characterTimer = 0;
    let fadeTimer = 0;

    const beginTyping = window.setTimeout(() => {
      characterTimer = window.setInterval(() => {
        setTypedCharacters((current) => {
          const next = current + 1;
          if (next >= prefix.length + name.length + suffix.length) {
            window.clearInterval(characterTimer);
            fadeTimer = window.setTimeout(() => {
              setPhase('complete');
              window.setTimeout(() => setShowCursor(false), 500);
            }, 500);
          }
          return next;
        });
      }, 70);
    }, 1500);

    return () => {
      window.clearTimeout(resizeTimer);
      window.clearTimeout(typingPhaseTimer);
      window.clearTimeout(beginTyping);
      window.clearTimeout(fadeTimer);
      window.clearInterval(characterTimer);
    };
  }, [prefix.length, name.length, suffix.length]);

  return (
    <section className="home-section" id="summary">
      <div className={`hero-terminal phase-${phase}`}>
        {showCursor && (
          <div className={`simulated-cursor cursor-${phase}`} aria-hidden="true">
            <svg className="cursor-svg" viewBox="0 0 18 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L17 17H9.5L13.5 23L10.5 24.5L6.5 18.5L1 23V1Z" fill="#FFFFFF" stroke="#000000" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </div>
        )}

        <div className={`hero-content hero-content-${phase}`}>
          <div className="hero-kicker">NAZAR.SYS // KERNEL_v2.06</div>

          <div className="hero-status-row">
            <span className="status-dot" />
            <span className="blinking-status">[SYSTEM STATUS: ONLINE // READY]</span>
            <span className="hero-time">BUILD 2026.09</span>
          </div>

          <div className="hero-prompt">root@nazar:~$ ./initialize_profile</div>

          <h1 className="typing-header" aria-label="HELLO, I'M NAZAR.">
            {typedPrefix}
            {typedNameCount > 0 && (typedNameCount === nameCount ? <GlitchText text="NAZAR" /> : typedName)}
            {typedSuffix}
            {!isTypingDone && <span className="typing-caret" aria-hidden="true">|</span>}
          </h1>

          <p className="hero-subtitle">FULL-STACK WEB DEVELOPER / <span className="random-glitch-word">SYSTEMS</span> THINKER</p>
          <p className="hero-copy">I build precise, resilient interfaces and web systems with a terminal-first mindset.</p>

          <div className="hero-actions">
            <a href="#projects" className="terminal-action">[ VIEW_PROJECTS ]</a>
            <a href="#contact" className="terminal-action muted-action">[ OPEN_CHANNEL ]</a>
          </div>

          <div className="hero-footer-line">
            0x0001 &gt;&gt; ACCESS GRANTED <span className="cmd-cursor">_</span>
          </div>
        </div>
      </div>
    </section>
  );
}