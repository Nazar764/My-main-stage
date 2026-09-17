import { useEffect, useState } from 'react';
import GlitchText from './GlitchText';
import SkillRadar from './SkillRadar';
import './LegacyProfile.css';

const TERMINAL_BIO = [
  '0x0001 >> SUBJECT: Nazar // Product Architect',
  '0x0002 >> CLASS: Full-Stack Engineer & Systems Designer',
  '0x0003 >> ALIGNMENT: High-integrity code & retro aesthetics.',
  '0x0004 >> STATUS: Active in production. Developing web systems...',
];

export default function LegacyProfile() {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= TERMINAL_BIO.length) return;
    const currentLine = TERMINAL_BIO[lineIndex];
    if (charIndex < currentLine.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines((previous) => {
          const updated = [...previous];
          updated[lineIndex] = (updated[lineIndex] || '') + currentLine[charIndex];
          return updated;
        });
        setCharIndex((previous) => previous + 1);
      }, 25);
      return () => clearTimeout(timeout);
    }
    const lineTimeout = setTimeout(() => {
      setLineIndex((previous) => previous + 1);
      setCharIndex(0);
    }, 150);
    return () => clearTimeout(lineTimeout);
  }, [lineIndex, charIndex]);

  return (
    <section className="legacy-profile" id="profile">
      <div className="rpg-profile-container">
        <div className="rpg-left-column">
          <section className="rpg-panel personal-data-panel">
            <div className="panel-header">[ PERSONAL DATA ]</div>
            <div className="personal-stats-grid">
              <div className="stat-row"><span className="stat-label">FULL NAME:</span><span className="stat-value">NAZAR <GlitchText text="ZE-----IY" /></span></div>
              <div className="stat-row"><span className="stat-label">DATE OF BIRTH:</span><span className="stat-value">14 OCTOBER 2008</span></div>
              <div className="stat-row"><span className="stat-label">CLASS:</span><span className="stat-value">SOFTWARE ENGINEER</span></div>
              <div className="stat-row"><span className="stat-label">LOCATION:</span><span className="stat-value">UKRAINE / REMOTE</span></div>
              <div className="stat-row"><span className="stat-label">CORE STACK:</span><span className="stat-value">REACT / TS / NODE / AWS</span></div>
              <div className="stat-row"><span className="stat-label">STATUS:</span><span className="stat-value highlight-status">ALIVE</span></div>
            </div>
            <div className="terminal-divider">/// TERMINAL_LOGS ///</div>
            <div className="terminal-box">
              {displayedLines.map((line, index) => <div key={index} className="terminal-line">{line}{index === lineIndex && <span className="cmd-cursor">█</span>}</div>)}
              {lineIndex >= TERMINAL_BIO.length && <div className="terminal-line">0x0005 &gt;&gt; <span className="cmd-cursor">█</span></div>}
            </div>
          </section>
          <div className="rpg-mid-row">
            <section className="rpg-panel radar-panel"><div className="panel-header">[ RADAR_SKILLS_MODULE ]</div><div className="placeholder-content"><SkillRadar /></div></section>
            <section className="rpg-panel philosophy-panel"><div className="panel-header">[ TWISTED PHILOSOPHY ]</div><div className="placeholder-content"><span>“IN THIS WORLD, EVIL CAN ARISE FROM THE BEST OF INTENTIONS. AND THERE IS GOOD WHICH CAN COME FROM EVIL INTENTIONS”</span></div></section>
          </div>
        </div>
        <div className="rpg-right-column">
          <div className="character-header"><h2 className="character-name">NAZAR</h2><span className="character-sub">FILE_NO // 06</span></div>
          <div className="portrait-frame"><div className="scanline-effect" /><div className="crt-overlay" /><img src="/logo.png" alt="Nazar portrait" className="portrait-img" /><div className="lifespan-badge-corner"><span className="lifespan-label">LIFESPAN</span><span className="badge-number">17</span></div></div>
          <section className="rpg-panel character-summary-panel"><div className="panel-header">[ CHARACTER SUMMARY ]</div><p className="summary-text">[ FULL-STACK WEB DEVELOPER / SYSTEMS THINKER ]</p></section>
        </div>
      </div>
    </section>
  );
}