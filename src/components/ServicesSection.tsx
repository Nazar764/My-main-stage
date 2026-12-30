import { useEffect, useRef, useState } from 'react';
import './ServicesSection.css';

type Point3D = [number, number, number];
interface Category { id: string; name: string; position: Point3D }
interface SkillData { id: string; name: string; categoryId: string; offset: Point3D }
interface GraphNode { id: string; name: string; category: string; x: number; y: number; z: number; isHub: boolean; projectedX: number; projectedY: number; projectedZ: number; scale: number; pulseAngle: number }
interface Edge { source: GraphNode; target: GraphNode }
interface Telemetry { name: string; category: string; connections: string[] }

const categories: Category[] = [
  { id: 'frontend', name: '01. FRONTEND', position: [-180, 50, 0] },
  { id: 'backend', name: '02. BACKEND & DATABASES', position: [180, 50, 0] },
  { id: 'devops', name: '03. DEVOPS & CLOUD', position: [0, -160, 0] },
];

const skills: SkillData[] = [
  { id: 'react', name: 'React', categoryId: 'frontend', offset: [-60, 80, 60] },
  { id: 'typescript', name: 'TypeScript', categoryId: 'frontend', offset: [-120, -40, -50] },
  { id: 'vite', name: 'Vite', categoryId: 'frontend', offset: [-70, -90, 70] },
  { id: 'css', name: 'Tailwind / CSS', categoryId: 'frontend', offset: [-100, 70, -80] },
  { id: 'node', name: 'Node.js', categoryId: 'backend', offset: [80, 90, -50] },
  { id: 'express', name: 'Express', categoryId: 'backend', offset: [110, -30, 80] },
  { id: 'sqlite', name: 'SQLite3', categoryId: 'backend', offset: [60, -100, -60] },
  { id: 'supabase', name: 'Supabase', categoryId: 'backend', offset: [130, 60, 50] },
  { id: 'linux', name: 'Linux', categoryId: 'devops', offset: [-90, -80, 60] },
  { id: 'docker', name: 'Docker', categoryId: 'devops', offset: [80, -70, -70] },
  { id: 'aws', name: 'AWS', categoryId: 'devops', offset: [0, -110, 90] },
  { id: 'terraform', name: 'Terraform', categoryId: 'devops', offset: [-70, -110, -50] },
  { id: 'ansible', name: 'Ansible', categoryId: 'devops', offset: [90, -100, 60] },
];

export default function ServicesSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const autoRotateRef = useRef(true);
  const zoomRef = useRef(1.2);
  const [telemetry, setTelemetry] = useState<Telemetry | null>(null);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [zoomPercent, setZoomPercent] = useState(120);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !stage || !context) return undefined;

    const nodes: GraphNode[] = [];
    const edges: Edge[] = [];
    const pulses: { edge: Edge; progress: number; speed: number }[] = [];
    const categoryMap = new Map<string, GraphNode>();
    let width = 0;
    let height = 0;
    let rotationX = 0.2;
    let rotationY = 0;
    let targetRotationX = 0.2;
    let targetRotationY = 0;
    let hoveredNode: GraphNode | null = null;
    let isDragging = false;
    let previousMouse = { x: 0, y: 0 };
    let animationFrame = 0;

    const createNode = (id: string, name: string, category: string, position: Point3D, isHub: boolean) => {
      const [x, y, z] = position;
      const node: GraphNode = { id, name, category, x, y, z, isHub, projectedX: 0, projectedY: 0, projectedZ: 0, scale: 1, pulseAngle: Math.random() * Math.PI * 2 };
      nodes.push(node);
      return node;
    };
    const addEdge = (source: GraphNode | undefined, target: GraphNode | undefined) => {
      if (source && target) edges.push({ source, target });
    };

    categories.forEach((category) => categoryMap.set(category.id, createNode(category.id, category.name, category.name, category.position, true)));
    addEdge(categoryMap.get('frontend'), categoryMap.get('backend'));
    addEdge(categoryMap.get('backend'), categoryMap.get('devops'));
    addEdge(categoryMap.get('devops'), categoryMap.get('frontend'));
    skills.forEach((skill) => {
      const hub = categoryMap.get(skill.categoryId);
      if (!hub) return;
      const [x, y, z] = skill.offset;
      addEdge(hub, createNode(skill.id, skill.name, hub.name, [hub.x + x, hub.y + y, hub.z + z], false));
    });
    const findNode = (id: string) => nodes.find((node) => node.id === id);
    addEdge(findNode('typescript'), findNode('node'));
    addEdge(findNode('express'), findNode('docker'));
    addEdge(findNode('supabase'), findNode('react'));
    edges.forEach((edge) => pulses.push({ edge, progress: Math.random(), speed: 0.003 + Math.random() * 0.004 }));

    const resize = () => {
      const bounds = stage.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.max(1, Math.floor(width * ratio));
      canvas.height = Math.max(1, Math.floor(height * ratio));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const project = (node: GraphNode) => {
      const cosY = Math.cos(rotationY); const sinY = Math.sin(rotationY);
      const x1 = node.x * cosY - node.z * sinY; const z1 = node.z * cosY + node.x * sinY;
      const cosX = Math.cos(rotationX); const sinX = Math.sin(rotationX);
      const y2 = node.y * cosX - z1 * sinX; const z2 = node.z * cosX + node.y * sinX;
      node.scale = (400 / (400 + z2 + 600)) * zoomRef.current;
      node.projectedX = x1 * node.scale + width / 2; node.projectedY = y2 * node.scale + height / 2; node.projectedZ = z2;
    };
    const drawNode = (node: GraphNode) => {
      const radius = Math.max(1, (node.isHub ? 12 : 6) * node.scale);
      const highlighted = hoveredNode === node;
      const connected = Boolean(hoveredNode && edges.some((edge) => (edge.source === hoveredNode && edge.target === node) || (edge.target === hoveredNode && edge.source === node)));
      context.save(); context.translate(node.projectedX, node.projectedY);
      if (highlighted) {
        node.pulseAngle += 0.08; context.beginPath(); context.arc(0, 0, Math.max(1, radius + Math.sin(node.pulseAngle) * 8 * node.scale), 0, Math.PI * 2);
        context.strokeStyle = 'rgba(0, 255, 204, 0.8)'; context.setLineDash([4, 4]); context.stroke(); context.setLineDash([]);
      }
      context.beginPath(); context.arc(0, 0, radius, 0, Math.PI * 2);
      context.fillStyle = highlighted ? '#00ffcc' : node.isHub ? '#00a8c6' : connected ? '#00f0ff' : 'rgba(0, 240, 255, 0.6)';
      context.shadowColor = highlighted || node.isHub ? '#00f0ff' : 'transparent'; context.shadowBlur = (highlighted ? 20 : node.isHub ? 15 : 0) * node.scale; context.fill();
      const fontSize = Math.max(9, Math.floor((node.isHub ? 13 : 11) * node.scale));
      context.font = `${node.isHub ? 'bold' : 'normal'} ${fontSize}px 'Fira Code', monospace`; context.fillStyle = highlighted || connected ? '#ffffff' : 'rgba(216, 248, 255, 0.7)';
      context.textAlign = 'center'; context.shadowColor = '#000000'; context.shadowBlur = 4; context.fillText(node.name, 0, radius + fontSize + 2); context.restore();
    };
    const getHoveredNode = (event: MouseEvent) => {
      const bounds = canvas.getBoundingClientRect(); const mouseX = event.clientX - bounds.left; const mouseY = event.clientY - bounds.top;
      return [...nodes].sort((a, b) => a.projectedZ - b.projectedZ).find((node) => Math.hypot(mouseX - node.projectedX, mouseY - node.projectedY) < Math.max(12, node.scale * (node.isHub ? 12 : 6) * 1.5)) || null;
    };
    const handleMouseDown = (event: MouseEvent) => { isDragging = true; previousMouse = { x: event.clientX, y: event.clientY }; canvas.style.cursor = 'grabbing'; };
    const handleMouseMove = (event: MouseEvent) => {
      if (isDragging) { targetRotationY += (event.clientX - previousMouse.x) * 0.005; targetRotationX += (event.clientY - previousMouse.y) * 0.005; previousMouse = { x: event.clientX, y: event.clientY }; return; }
      hoveredNode = getHoveredNode(event); canvas.style.cursor = hoveredNode ? 'pointer' : 'grab';
    };
    const handleMouseUp = () => { isDragging = false; canvas.style.cursor = hoveredNode ? 'pointer' : 'grab'; };
    const handleClick = () => {
      if (!hoveredNode) return;
      const connections = edges.flatMap((edge) => edge.source === hoveredNode ? [edge.target.name] : edge.target === hoveredNode ? [edge.source.name] : []);
      setTelemetry({ name: hoveredNode.name, category: hoveredNode.category, connections });
    };
    const animate = () => {
      context.clearRect(0, 0, width, height); if (autoRotateRef.current && !isDragging) targetRotationY += 0.002;
      rotationX += (targetRotationX - rotationX) * 0.1; rotationY += (targetRotationY - rotationY) * 0.1; nodes.forEach(project);
      edges.forEach((edge) => {
        const highlighted = Boolean(hoveredNode && (hoveredNode === edge.source || hoveredNode === edge.target));
        context.beginPath(); context.moveTo(edge.source.projectedX, edge.source.projectedY); context.lineTo(edge.target.projectedX, edge.target.projectedY);
        context.strokeStyle = highlighted ? 'rgba(0, 255, 204, 0.8)' : 'rgba(0, 240, 255, 0.15)'; context.lineWidth = (highlighted ? 2 : 1) * Math.min(edge.source.scale, edge.target.scale); context.stroke();
      });
      pulses.forEach((pulse) => { pulse.progress = (pulse.progress + pulse.speed) % 1; const { source, target } = pulse.edge; const x = source.projectedX + (target.projectedX - source.projectedX) * pulse.progress; const y = source.projectedY + (target.projectedY - source.projectedY) * pulse.progress; context.beginPath(); context.arc(x, y, 2.5, 0, Math.PI * 2); context.fillStyle = '#00ffcc'; context.shadowColor = '#00ffcc'; context.shadowBlur = 10; context.fill(); context.shadowBlur = 0; });
      [...nodes].sort((a, b) => a.projectedZ - b.projectedZ).forEach(drawNode); animationFrame = requestAnimationFrame(animate);
    };
    canvas.addEventListener('mousedown', handleMouseDown); window.addEventListener('mousemove', handleMouseMove); window.addEventListener('mouseup', handleMouseUp); canvas.addEventListener('click', handleClick); window.addEventListener('resize', resize);
    resize(); animate();
    return () => { cancelAnimationFrame(animationFrame); canvas.removeEventListener('mousedown', handleMouseDown); window.removeEventListener('mousemove', handleMouseMove); window.removeEventListener('mouseup', handleMouseUp); canvas.removeEventListener('click', handleClick); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <section className="skills-section terminal-section" id="skills">
      <div className="skills-grid-overlay" aria-hidden="true" /><div className="skills-scanlines" aria-hidden="true" />
      <div className="skills-header-box"><span className="skills-status-badge" /><div><div className="skills-title">[ 02. SKILLS_MATRIX ]</div><div className="skills-subtitle">SYSTEM TELEMETRY // 3D GRAPH NODE NETWORK</div></div></div>
      <div className="skills-canvas-stage" ref={stageRef}><canvas ref={canvasRef} aria-label="Interactive 3D skills graph" /></div>
      <div className="skills-zoom-control" aria-label="Skills graph zoom">
        <span className="skills-zoom-label">ZOOM</span>
        <input
          aria-label="Zoom skills graph"
          type="range"
          min="70"
          max="180"
          step="1"
          value={zoomPercent}
          onChange={(event) => {
            const nextZoom = Number(event.target.value);
            zoomRef.current = nextZoom / 100;
            setZoomPercent(nextZoom);
          }}
        />
        <output>{zoomPercent}%</output>
      </div>
      <div className="skills-controls"><button type="button" className={`skills-rotate-toggle${isAutoRotating ? ' is-active' : ''}`} onClick={() => { const nextValue = !autoRotateRef.current; autoRotateRef.current = nextValue; setIsAutoRotating(nextValue); }}>{isAutoRotating ? '[ AUTO-ROTATE: ON ]' : '[ AUTO-ROTATE: OFF ]'}</button><span>[ DRAG ] ROTATE CAMERA &nbsp;|&nbsp; [ SLIDER ] ZOOM &nbsp;|&nbsp; [ CLICK ] INSPECT TELEMETRY</span></div>
      {telemetry && <aside className="skills-hud" aria-live="polite"><div className="skills-hud-header"><span>// NODE TELEMETRY DATA</span><button type="button" onClick={() => setTelemetry(null)}>[X]</button></div><div className="skills-node-name">{telemetry.name}</div><div className="skills-field"><span>SYSTEM STATUS</span><strong>ACTIVE</strong></div><div className="skills-field"><span>CATEGORY HUB</span><p>{telemetry.category}</p></div><div className="skills-field"><span>SUB-NODES &amp; TOOLS</span><div className="skills-connections">{telemetry.connections.map((connection) => <b key={connection}>{connection}</b>)}</div></div><div className="skills-field"><span>SIGNAL INTENSITY</span><p>99.8% OPTIMAL</p></div></aside>}
    </section>
  );
}
