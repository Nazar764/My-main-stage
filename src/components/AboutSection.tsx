import './AboutSection.css';

export default function AboutSection() {
  return (
    <section className="about-section terminal-section" id="about">
      <div className="section-title">[ 01. ABOUT_PROFILE ]</div>
      <div className="about-layout">
        <div className="about-portrait">
          <img src="/logo.png" alt="Nazar profile" />
          <span>SUBJECT_ID: NZR_06</span>
        </div>
        <div className="about-copy">
          <p className="about-lead">Computer science student focused on building thoughtful web products from interface to infrastructure.</p>
          <p>My work centers on React and TypeScript, with a growing foundation in Node.js, Linux, AWS, and DevOps practices. I care about clear architecture, accessible interaction, and systems that stay understandable after launch.</p>
          <div className="about-meta"><span>LOCATION: UKRAINE / REMOTE</span><span>MODE: BUILDING</span><span>STATUS: [ACTIVE]</span></div>
        </div>
      </div>
    </section>
  );
}