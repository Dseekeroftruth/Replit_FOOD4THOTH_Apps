import { useEffect, useState } from "react";

function StatNumber({ target, suffix = "", display }: { target: string, suffix?: string, display?: string }) {
  const [count, setCount] = useState(0);
  const numTarget = parseInt(target);
  const isNumber = !isNaN(numTarget) && String(numTarget) === target;

  useEffect(() => {
    if (!isNumber) return;
    let start = 0;
    const duration = 1500;
    const frames = 30;
    const increment = numTarget / frames;
    const intervalTime = duration / frames;

    const timer = setInterval(() => {
      start += increment;
      if (start >= numTarget) {
        setCount(numTarget);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [numTarget, isNumber]);

  if (display) return <span>{display}</span>;
  return <span>{isNumber ? count : target}{suffix}</span>;
}

export default function StatsSection() {
  const stats = [
    { num: "482", label: "Pages Built", desc: "Interactive pages of architecture...", color: "cyan" },
    { num: "40", suffix: "+", label: "Tarot Variants", desc: "Reading systems reimagined...", color: "pink" },
    { num: "122", label: "Story Nodes", desc: "Branching choice architecture...", color: "lime" },
    { num: "1", display: "1yr", label: "Time to Build", desc: "Under a year from zero to full-stack architect.", color: "violet" },
    { num: "∞", display: "∞", label: "Imagination", desc: "No ceiling on the weird...", color: "amber" }
  ];

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ margin: '0 0 8px', fontSize: 'clamp(1.7rem, 4vw, 3.2rem)', letterSpacing: '-.04em' }}>
          The Architecture
        </h2>
        <p style={{ margin: 0, color: 'var(--muted)', maxWidth: '600px' }}>
          Scale and volume of the underlying systems powering the experience.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '24px'
      }}>
        {stats.map((stat, i) => (
          <div key={i} className={`stat glass glow-${stat.color}`} style={{
            padding: '32px',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: 'white', marginBottom: '8px', lineHeight: 1 }}>
              <StatNumber target={stat.num} suffix={stat.suffix} display={stat.display} />
            </div>
            <div style={{ fontWeight: 700, color: `var(--${stat.color})`, marginBottom: '12px' }}>
              {stat.label}
            </div>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.5 }}>
              {stat.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
