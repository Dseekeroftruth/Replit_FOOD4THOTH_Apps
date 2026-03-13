export default function Ticker() {
  const items = [
    "tarot engines", "three.js portals", "tone.js synthesizers", 
    "leaflet community maps", "web comics", "branching narrative games", 
    "ritual interfaces", "psychedelic UI systems", 
    "digital mystery school architecture", "webaudio synths", 
    "react canvas games", "node.js APIs", "typescript systems"
  ];

  const allItems = [...items, ...items];

  return (
    <div style={{
      borderTop: '1px solid rgba(255,255,255,.12)',
      borderBottom: '1px solid rgba(255,255,255,.12)',
      background: 'rgba(0,0,0,0.5)',
      overflow: 'hidden',
      padding: '16px 0',
      position: 'relative',
      whiteSpace: 'nowrap',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)'
    }}>
      <div style={{
        display: 'inline-flex',
        gap: '32px',
        animation: 'ticker 28s linear infinite',
        fontWeight: 800,
        textTransform: 'uppercase',
        fontSize: '1.2rem',
        letterSpacing: '0.05em'
      }}>
        {allItems.map((item, i) => (
          <span key={i} style={{
            color: i % 3 === 0 ? 'var(--cyan)' : i % 3 === 1 ? 'var(--pink)' : 'var(--lime)'
          }}>
            {item} <span style={{ color: 'var(--muted)', opacity: 0.3, marginLeft: '32px' }}>//</span>
          </span>
        ))}
      </div>
    </div>
  );
}
