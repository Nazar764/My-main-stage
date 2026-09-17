import GlitchText from './GlitchText';
import './home.css';

export default function Home() {
  return (
    <section className="home-section" id="summary">
      <div className="hero-terminal">
        <div className="hero-kicker">BIOS // NAZAR764 // PORTFOLIO_KERNEL v2.06</div>
        <div className="hero-status-row">
          <span className="status-dot" />
          <span>[SYSTEM STATUS: ONLINE // READY]</span>
          <span className="hero-time">BUILD 2026.09</span>
        </div>
        <div className="hero-prompt">root@nazar:~$ ./initialize_profile</div>
        <h1>HELLO, I&apos;M <GlitchText text="NAZAR" />.</h1>
        <p className="hero-subtitle">FULL-STACK WEB DEVELOPER / SYSTEMS THINKER</p>
        <p className="hero-copy">I build precise, resilient interfaces and web systems with a terminal-first mindset.</p>
        <div className="hero-actions">
          <a href="#projects" className="terminal-action">[ VIEW_PROJECTS ]</a>
          <a href="#contact" className="terminal-action muted-action">[ OPEN_CHANNEL ]</a>
        </div>
        <div className="hero-footer-line">0x0001 &gt;&gt; ACCESS GRANTED <span className="cmd-cursor">_</span></div>
      </div>
    </section>
  );
}