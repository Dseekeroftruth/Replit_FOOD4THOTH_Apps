export default function Timeline() {
  const milestones = [
    { year: "2023", title: "Zero to Food4Thoth", desc: "Began with no programming experience. Discovered AI-assisted development. First page shipped within weeks." },
    { year: "2023", title: "482 Pages Deep", desc: "Built an entire experimental platform spanning tarot, WebGL, narrative systems, maps, games, and audio tools." },
    { year: "2024", title: "Weird Goes Pro", desc: "Translated the Food4Thoth approach into professional full-stack architecture: Node.js, TypeScript, React, APIs, databases." },
    { year: "2025", title: "Systems Poet", desc: "Mastered the full stack. Building faster, weirder, and more powerful than ever. Available for ambitious projects." }
  ];

  return (
    <div style={{ position: 'relative', paddingLeft: '32px' }}>
      <div style={{
        position: 'absolute', top: 0, bottom: 0, left: '11px',
        width: '2px', background: 'linear-gradient(180deg, var(--cyan), var(--pink), var(--lime))',
        opacity: 0.3
      }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
        {milestones.map((m, i) => (
          <div key={i} style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', left: '-30px', top: '6px',
              width: '18px', height: '18px', borderRadius: '50%',
              background: 'var(--bg)', border: '2px solid var(--cyan)',
              boxShadow: '0 0 15px var(--cyan)'
            }} />
            
            <div className="glass glow-cyan" style={{
              padding: '32px', borderRadius: '24px', marginLeft: '16px'
            }}>
              <div style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '8px' }}>
                {m.year}
              </div>
              <h4 style={{ fontSize: '1.5rem', margin: '0 0 12px', color: 'white' }}>{m.title}</h4>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>{m.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
