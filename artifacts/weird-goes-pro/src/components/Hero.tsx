import { useEffect, useState } from "react";

function AnimatedNumber({ target, suffix = "" }: { target: number, suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const frames = 30;
    const increment = target / frames;
    const intervalTime = duration / frames;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count}{suffix}</span>;
}

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section style={{ padding: '60px 0', width: 'min(1400px, calc(100% - 32px))', margin: '0 auto' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 500px), 1fr))',
        gap: '24px',
        alignItems: 'stretch'
      }}>
        <div className="hero-card glass glow-cyan" style={{ borderRadius: '28px', padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">DeJahn // Creator • Curator • Collaborator • Builder</div>
            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              lineHeight: 1,
              margin: '16px 0 24px',
              fontFamily: 'var(--font-sans)',
              letterSpacing: '-0.02em',
              fontWeight: 900
            }}>
              <span style={{
                background: 'linear-gradient(90deg, var(--cyan), #fff, var(--pink), var(--lime))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'block'
              }}>FOOD4THOTH</span>
              <span style={{
                color: 'transparent',
                WebkitTextStroke: '1px rgba(255,255,255,0.8)',
                display: 'block'
              }}>WEIRD GOES PRO</span>
            </h1>
            <p className="lede" style={{ marginBottom: '32px', maxWidth: '500px' }}>
              Building Food4Thoth in under a year with AI-assisted development. A real app architecture version of the portfolio: interactive, modular, tool-driven, live-capable.
            </p>
          </div>
          
          <div>
            <div className="hero-actions" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
              <button className="btn primary" onClick={() => scrollTo('portfolio')}>Enter Food4Thoth</button>
              <button className="btn" onClick={() => scrollTo('portfolio')}>View the Cosmos</button>
              <button className="btn" onClick={() => scrollTo('sound-lab')}>Play the Synth</button>
              <button className="btn" onClick={() => scrollTo('story-engine')}>Branch the Story</button>
            </div>
            
            <div style={{
              border: '1px dashed var(--line)',
              background: 'rgba(0,0,0,0.4)',
              padding: '24px',
              borderRadius: '16px'
            }}>
              <blockquote style={{ margin: 0, fontStyle: 'italic', color: 'white', marginBottom: '8px' }}>
                "When the going gets weird, the weird go pro."
              </blockquote>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>
                Exploring the architecture of the portfolio and interactive systems.
              </p>
            </div>
          </div>
        </div>

        <div className="info-stack" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass glow-pink" style={{ borderRadius: '28px', padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.85rem', color: 'var(--pink)', fontWeight: 700, marginBottom: '16px' }}>Portfolio Compression</div>
            <div style={{ fontSize: 'clamp(4rem, 8vw, 7rem)', fontWeight: 900, lineHeight: 1, color: 'white', marginBottom: '16px' }}>
              <AnimatedNumber target={482} />
            </div>
            <p style={{ color: 'var(--muted)', margin: 0, fontSize: '1.1rem' }}>
              Pages of interactive architecture, experiments, and narrative tools unified in one OS.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            <div className="glass glow-lime" style={{ borderRadius: '24px', padding: '32px' }}>
              <div style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem', color: 'var(--lime)', fontWeight: 700, marginBottom: '12px' }}>Tarot Variants</div>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: 'white' }}><AnimatedNumber target={40} suffix="+" /></div>
            </div>
            <div className="glass glow-violet" style={{ borderRadius: '24px', padding: '32px' }}>
              <div style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem', color: 'var(--violet)', fontWeight: 700, marginBottom: '12px' }}>Narrative Nodes</div>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: 'white' }}><AnimatedNumber target={122} /></div>
            </div>
          </div>

          <div className="glass glow-amber" style={{ borderRadius: '24px', padding: '32px' }}>
            <div style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem', color: 'var(--amber)', fontWeight: 700, marginBottom: '12px' }}>Core Identity</div>
            <p style={{ margin: 0, color: 'var(--text)' }}>
              Node.js, TypeScript, React, Next, Vue — the weird stack of the future.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
