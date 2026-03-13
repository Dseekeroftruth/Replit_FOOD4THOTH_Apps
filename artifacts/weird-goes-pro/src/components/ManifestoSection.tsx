export default function ManifestoSection() {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
      gap: '32px'
    }}>
      <div className="manifesto-card glass" style={{ padding: '40px', borderRadius: '28px' }}>
        <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 3.2rem)', letterSpacing: '-.04em', marginTop: 0, marginBottom: '32px' }}>
          The Mode of Thought
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div style={{ padding: '24px', background: 'rgba(255,255,255,0.03)', borderRadius: '18px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <h4 style={{ color: 'var(--cyan)', margin: '0 0 8px' }}>Fast Learning</h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>Absorb frameworks, paradigms, APIs overnight.</p>
          </div>
          <div style={{ padding: '24px', background: 'rgba(255,255,255,0.03)', borderRadius: '18px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <h4 style={{ color: 'var(--pink)', margin: '0 0 8px' }}>Fearless Creation</h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>Ship weird things without permission.</p>
          </div>
          <div style={{ padding: '24px', background: 'rgba(255,255,255,0.03)', borderRadius: '18px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <h4 style={{ color: 'var(--lime)', margin: '0 0 8px' }}>Systems Thinking</h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>See architecture in everything.</p>
          </div>
          <div style={{ padding: '24px', background: 'rgba(255,255,255,0.03)', borderRadius: '18px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <h4 style={{ color: 'var(--violet)', margin: '0 0 8px' }}>Poetic Code</h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>Treat programs as living art forms.</p>
          </div>
        </div>
      </div>

      <div className="quote-card glass glow-cyan" style={{ padding: '48px', borderRadius: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <blockquote style={{ margin: 0, marginBottom: '24px' }}>
          <div style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, lineHeight: 1.1, color: 'white', letterSpacing: '-0.02em', marginBottom: '16px' }}>
            "When the going gets weird, the weird go pro."
          </div>
          <footer style={{ color: 'var(--cyan)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.9rem' }}>
            — Hunter S. Thompson (adopted as operating principle)
          </footer>
        </blockquote>
        
        <div style={{ fontSize: '1.2rem', color: 'var(--muted)', fontStyle: 'italic', marginBottom: '32px' }}>
          "I am not building a portfolio. I am building a portal."
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {['Node.js', 'TypeScript', 'React'].map(tag => (
            <span key={tag} style={{
              padding: '6px 16px',
              borderRadius: '999px',
              background: 'rgba(83,249,255,0.1)',
              border: '1px solid rgba(83,249,255,0.2)',
              color: 'var(--cyan)',
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.05em',
              textTransform: 'uppercase'
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
