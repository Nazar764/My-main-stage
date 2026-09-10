export default function ProjectsSection() {
  return (
    <section className="terminal-section">
      <div className="section-title">[ 03. PROJECTS_REPOSITORY ]</div>
      <div className="projects-grid">
        <div className="terminal-card">
          <div className="card-subtitle">[ SKYLINK_AIRLINE ]</div>
          <p className="card-text">React & TypeScript architecture, flight service management, responsive UI.</p>
          <span className="status-badge">STATUS: ONLINE</span>
        </div>
        <div className="terminal-card">
          <div className="card-subtitle">[ RESTAURANT_CATALOG ]</div>
          <p className="card-text">Full-stack dish catalog, Express.js & SQLite backend, CSV export features.</p>
          <span className="status-badge">STATUS: DEPLOYED</span>
        </div>
        <div className="terminal-card">
          <div className="card-subtitle">[ DESIGNER_PORTFOLIO ]</div>
          <p className="card-text">Figma-to-React landing page, interactive galleries, theme switchers.</p>
          <span className="status-badge">STATUS: ACTIVE</span>
        </div>
      </div>
    </section>
  );
}