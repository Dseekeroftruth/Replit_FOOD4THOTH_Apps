export default function ProjectsGrid() {
  const projects = [
    {
      title: "Tarot Engine System",
      desc: "40+ variant tarot reading systems with WebGL portals, custom card rendering, and symbolic navigation architecture.",
      tags: ["Three.js", "WebGL", "Canvas", "JavaScript"],
      color: "cyan",
      span: 8
    },
    {
      title: "Tone.js Sound Lab",
      desc: "Browser-based synthesizer with oscillators, filters, sequencers, and live audio manipulation.",
      tags: ["Tone.js", "Web Audio", "React"],
      color: "pink",
      span: 4
    },
    {
      title: "Story Branch Engine",
      desc: "122-node interactive narrative systems with choice architecture and symbolic world-building.",
      tags: ["Node.js", "TypeScript", "React"],
      color: "lime",
      span: 4
    },
    {
      title: "Civic Map Platform",
      desc: "Leaflet-powered community mapping with clustered markers and real-time API data.",
      tags: ["Leaflet", "React", "Express"],
      color: "violet",
      span: 4
    },
    {
      title: "Signal Canvas Game",
      desc: "Keyboard + touch canvas game with requestAnimationFrame loop and real-time scoring.",
      tags: ["Canvas API", "React", "TypeScript"],
      color: "amber",
      span: 4
    },
    {
      title: "Food4Thoth.com",
      desc: "482-page experimental platform blending Hermetics, solarpunk futurism, community art, and playable web design.",
      tags: ["HTML/CSS/JS", "WebGL", "Tone.js", "Leaflet"],
      color: "pink",
      span: 8
    }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(12, 1fr)',
      gap: '24px'
    }}>
      <style>{`
        @media (max-width: 900px) {
          .project-card { grid-column: span 12 !important; }
        }
      `}</style>
      
      {projects.map((proj, i) => (
        <div key={i} className={`project-card glass glow-${proj.color}`} style={{
          gridColumn: `span ${proj.span}`,
          borderRadius: '24px',
          padding: '32px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: '999px',
            background: `rgba(var(--${proj.color}-rgb, 255,255,255), 0.1)`,
            border: `1px solid var(--${proj.color})`,
            color: `var(--${proj.color})`,
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '20px',
            alignSelf: 'flex-start'
          }}>
            Project {i + 1}
          </div>
          
          <h3 style={{ fontSize: '1.5rem', margin: '0 0 12px', color: 'white' }}>{proj.title}</h3>
          
          <p style={{ color: 'var(--muted)', margin: '0 0 24px', lineHeight: 1.6, flex: 1 }}>
            {proj.desc}
          </p>
          
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {proj.tags.map(tag => (
              <span key={tag} style={{
                padding: '4px 10px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.05)',
                color: '#aaa',
                fontSize: '0.8rem',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
