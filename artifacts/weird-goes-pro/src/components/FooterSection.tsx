export default function FooterSection() {
  const scrollTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="glass glow-violet" style={{
      borderRadius: '32px',
      padding: '64px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%',
        background: 'radial-gradient(circle at center, rgba(154,123,255,0.1), transparent 60%)',
        pointerEvents: 'none', zIndex: 0
      }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', margin: '0 0 16px', lineHeight: 1.1 }}>
          Let's Build Something Weird
        </h2>
        
        <p style={{ color: 'var(--muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 40px' }}>
          Open to roles, collaborations, and ambitious projects that demand a blend of architectural thinking and unrestrained creativity.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '64px' }}>
          <button className="btn primary" onClick={() => window.open('https://food4thoth.com', '_blank')}>Enter Food4Thoth</button>
          <button className="btn" onClick={() => scrollTo('top')}>Back to Top ↑</button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
          textAlign: 'left'
        }}>
          {[
            { title: "Food4Thoth.com", desc: "482-page interactive platform", link: "#" },
            { title: "GitHub", desc: "Open source experiments", link: "#" },
            { title: "Signal Game", desc: "Interactive canvas demo", link: "#os-modules" },
            { title: "Civic Map", desc: "Eugene community data", link: "#os-modules" }
          ].map((item, i) => (
            <a key={i} href={item.link} style={{
              padding: '24px',
              borderRadius: '16px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              display: 'block'
            }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}>
              <div style={{ color: 'white', fontWeight: 700, marginBottom: '8px' }}>{item.title}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{item.desc}</div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
