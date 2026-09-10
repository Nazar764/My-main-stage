import { useState, useEffect } from 'react';
import './SkillRadar.css';

interface Skill {
  name: string;
  level: number;
}

const INITIAL_SKILLS: Skill[] = [
  { name: 'REACT / TS', level: 85 },
  { name: 'NODE.JS', level: 75 },
  { name: 'AWS & LINUX', level: 60 },
  { name: 'DATABASES', level: 30 },
  { name: 'UI / UX', level: 40 },
];

export default function SkillRadar() {
  const [skills] = useState<Skill[]>(INITIAL_SKILLS);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    // API fetch placeholder
  }, []);

  const size = 210; // Збільшили розмір самого радара
  const center = size / 2;
  const radius = 64;  // Збільшили радіус павутини
  const labelRadius = 92; // Відстань для текстів навколо
  const totalPoints = skills.length;

  const points = skills.map((skill, i) => {
    const angle = (Math.PI * 2 / totalPoints) * i - Math.PI / 2;
    const x = center + radius * (skill.level / 100) * Math.cos(angle);
    const y = center + radius * (skill.level / 100) * Math.sin(angle);
    
    const labelX = center + labelRadius * Math.cos(angle);
    const labelY = center + labelRadius * Math.sin(angle);

    return { x, y, labelX, labelY, angle, ...skill };
  });

  const polygonPoints = points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div className="skill-radar-container">
      <div className="radar-svg-wrapper">
        <svg width={size} height={size} className="radar-svg">
          {/* Фонові кола */}
          {[0.25, 0.5, 0.75, 1].map((lvl, idx) => {
            const r = radius * lvl;
            return (
              <circle
                key={idx}
                cx={center}
                cy={center}
                r={r}
                fill="none"
                stroke="rgba(0, 240, 255, 0.15)"
                strokeWidth="1"
                strokeDasharray={idx < 3 ? "2 2" : "none"}
              />
            );
          })}

          {/* Промені сітки */}
          {skills.map((_, i) => {
            const angle = (Math.PI * 2 / totalPoints) * i - Math.PI / 2;
            const x2 = center + radius * Math.cos(angle);
            const y2 = center + radius * Math.sin(angle);
            return (
              <line
                key={i}
                x1={center}
                y1={center}
                x2={x2}
                y2={y2}
                stroke="rgba(0, 240, 255, 0.2)"
                strokeWidth="1"
              />
            );
          })}

          {/* Полігон */}
          <polygon
            points={polygonPoints}
            className="radar-polygon-anim"
            fill="rgba(0, 240, 255, 0.2)"
            stroke="var(--cyan-bright, #00f0ff)"
            strokeWidth="1.5"
          />

          {/* Статичні підписи навколо кола */}
          {points.map((p, i) => {
            const textAnchor = Math.abs(Math.cos(p.angle)) < 0.2 ? "middle" : Math.cos(p.angle) > 0 ? "start" : "end";
            return (
              <text
                key={i}
                x={p.labelX}
                y={p.labelY}
                textAnchor={textAnchor}
                dominantBaseline="central"
                className="radar-label-text"
              >
                {p.name}
              </text>
            );
          })}

          {/* Інтерактивні точки */}
          {points.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="5.5"
              className="radar-point-node"
              fill="#ff3366"
              stroke="#fff"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          ))}
        </svg>

        {/* Тултип, який з'являється чітко біля активної точки/курсора */}
        {hoveredIndex !== null && (
          <div 
            className="cursor-radar-tooltip"
            style={{
              left: `${points[hoveredIndex].x + 12}px`,
              top: `${points[hoveredIndex].y - 20}px`
            }}
          >
            <span className="c-tooltip-name">{points[hoveredIndex].name}</span>
            <span className="c-tooltip-val">{points[hoveredIndex].level}/100</span>
          </div>
        )}
      </div>
    </div>
  );
}