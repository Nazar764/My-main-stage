import { useMemo, useState } from 'react';
import './ProjectsSection.css';

type ProjectCategory = 'all' | 'frontend' | 'fullstack' | 'uiux';

type ProjectItem = {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  status: string;
  description: string;
  tech: string[];
};

const projectCatalog: ProjectItem[] = [
  {
    id: 'skylink',
    title: 'SKYLINK_AIRLINE',
    category: 'frontend',
    status: 'ONLINE',
    description: 'React & TypeScript architecture, real-time seat allocation, responsive management dashboard and flight service UX.',
    tech: ['REACT_18', 'TYPESCRIPT', 'TAILWIND', 'REDUX_TOOLKIT'],
  },
  {
    id: 'restaurant',
    title: 'RESTAURANT_CATALOG',
    category: 'fullstack',
    status: 'DEPLOYED',
    description: 'Full-stack menu catalog with Express.js API, SQLite persistence, category filters, and CSV export automation.',
    tech: ['EXPRESS.JS', 'SQLITE3', 'NODE.JS', 'CSV_MODULE'],
  },
  {
    id: 'designer',
    title: 'DESIGNER_PORTFOLIO',
    category: 'uiux',
    status: 'ACTIVE',
    description: 'Figma-inspired landing page with custom theme logic, animated media blocks and conversion-focused storytelling.',
    tech: ['FIGMA', 'REACT', 'TAILWIND', 'FRAMER_MOTION'],
  },
  {
    id: 'telemetry',
    title: 'CYBER_TELEMETRY',
    category: 'fullstack',
    status: 'ONLINE',
    description: 'Realtime server observability dashboard with WebSockets, metric charts, live diagnostics and dark terminal UI.',
    tech: ['WEBSOCKET', 'CHART.JS', 'NODE.JS', 'DOCKER'],
  },
];

const filters: { label: string; value: ProjectCategory }[] = [
  { label: '[ ALL_MODULES ]', value: 'all' },
  { label: '[ FULL_STACK ]', value: 'fullstack' },
  { label: '[ FRONTEND ]', value: 'frontend' },
  { label: '[ UI/UX_PORTFOLIOS ]', value: 'uiux' },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [searchValue, setSearchValue] = useState('');

  const visibleProjects = useMemo(() => {
    const query = searchValue.trim().toLowerCase();

    return projectCatalog.filter((project) => {
      const matchesFilter = activeFilter === 'all' || project.category === activeFilter;
      const matchesSearch =
        query.length === 0 ||
        `${project.title} ${project.description} ${project.tech.join(' ')}`.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchValue]);

  return (
    <section className="terminal-section projects-section" id="projects">
      <div className="section-title">[ 03. PROJECTS_REPOSITORY ]</div>

      <div className="projects-shell">
        <div className="projects-toolbar">
          <div className="toolbar-meta">
            <span className="status-dot" />
            <span>SYSTEM_NODE: LOGGED_IN</span>
            <span className="toolbar-divider">|</span>
            <span>SEC_LEVEL: ROOT</span>
          </div>

          <label className="project-search" aria-label="Search projects">
            <span className="search-prefix">&gt;</span>
            <input
              type="text"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="grep search_term..."
            />
          </label>
        </div>

        <div className="projects-filters">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={`filter-btn ${activeFilter === filter.value ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid" aria-live="polite">
          {visibleProjects.length > 0 ? (
            visibleProjects.map((project) => (
              <article key={project.id} className="terminal-project-card">
                <div className="project-card-head">
                  <span className="project-id">ID: {project.id.toUpperCase()}</span>
                  <span className="project-status">STATUS: {project.status}</span>
                </div>

                <h3 className="project-title">[ {project.title} ]</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech-list">
                  {project.tech.map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <a href="https://github.com/Nazar764" target="_blank" rel="noreferrer" className="project-link">
                    GITHUB / NAZAR764 ↗
                  </a>
                  <a href="#projects" className="project-action">
                    VIEW_PROJECT
                  </a>
                </div>
              </article>
            ))
          ) : (
            <div className="project-empty">
              no matches in repository. try another filter or search pattern.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}