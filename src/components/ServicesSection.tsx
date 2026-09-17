import './ServicesSection.css';

const skillGroups = [
  { index: '01.', title: 'FRONTEND', items: ['React', 'TypeScript', 'Vite', 'Tailwind / CSS'] },
  { index: '02.', title: 'BACKEND & DATABASES', items: ['Node.js', 'Express', 'SQLite3', 'Supabase'] },
  { index: '03.', title: 'DEVOPS & CLOUD', items: ['Linux', 'Docker', 'AWS', 'Terraform', 'Ansible'] },
];

export default function ServicesSection() {
  return (
    <section className="skills-section terminal-section" id="skills">
      <div className="section-title">[ 02. SKILLS_MATRIX ]</div>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-group" key={group.index}>
            <div className="skill-group-heading"><span>{group.index}</span> {group.title}</div>
            <div className="skill-list">
              {group.items.map((skill) => <div className="skill-row" key={skill}><span>{skill}</span><span className="skill-status">[ACTIVE]</span></div>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}