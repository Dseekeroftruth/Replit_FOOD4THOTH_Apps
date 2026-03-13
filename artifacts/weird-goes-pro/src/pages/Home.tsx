import BackgroundEffects from "@/components/BackgroundEffects";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import StatsSection from "@/components/StatsSection";
import ManifestoSection from "@/components/ManifestoSection";
import ProjectsGrid from "@/components/ProjectsGrid";
import SoundLab from "@/components/SoundLab";
import StoryEngine from "@/components/StoryEngine";
import SignalCanvas from "@/components/SignalCanvas";
import LiveSignalFeed from "@/components/LiveSignalFeed";
import CivicMap from "@/components/CivicMap";
import VueToolLab from "@/components/VueToolLab";
import Timeline from "@/components/Timeline";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <>
      <BackgroundEffects />
      <div style={{ position: 'relative', zIndex: 2 }}>
        {/* Hero */}
        <Hero />
        
        {/* Ticker */}
        <Ticker />
        
        {/* Container wrapper for all sections */}
        <div id="os-modules" style={{ width: 'min(calc(100% - 32px), 1400px)', margin: '0 auto' }}>
          {/* Stats */}
          <section style={{ padding: '54px 0' }}>
            <StatsSection />
          </section>
          
          {/* Manifesto */}
          <section style={{ padding: '54px 0' }}>
            <ManifestoSection />
          </section>
          
          {/* Projects */}
          <section id="portfolio" style={{ padding: '54px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 22, flexWrap: 'wrap', gap: 16 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 'clamp(1.7rem, 4vw, 3.2rem)', letterSpacing: '-.04em' }}>The Cosmos</h2>
                <p style={{ margin: 0, color: 'var(--muted)', maxWidth: '50ch' }}>Interactive systems, audio engines, narrative worlds</p>
              </div>
            </div>
            <ProjectsGrid />
          </section>
          
          {/* Sound Lab */}
          <section id="sound-lab" style={{ padding: '54px 0' }}>
            <div style={{ marginBottom: 22 }}>
              <h2 style={{ margin: '0 0 8px', fontSize: 'clamp(1.7rem, 4vw, 3.2rem)', letterSpacing: '-.04em' }}>Sound Lab</h2>
              <p style={{ margin: 0, color: 'var(--muted)' }}>Live Web Audio API synthesizer. Play notes, shape oscillators, sculpt filter.</p>
            </div>
            <SoundLab />
          </section>
          
          {/* Story Engine */}
          <section id="story-engine" style={{ padding: '54px 0' }}>
            <div style={{ marginBottom: 22 }}>
              <h2 style={{ margin: '0 0 8px', fontSize: 'clamp(1.7rem, 4vw, 3.2rem)', letterSpacing: '-.04em' }}>Story Engine</h2>
              <p style={{ margin: 0, color: 'var(--muted)' }}>Branching narrative powered by a live Node.js API. Choose your path.</p>
            </div>
            <StoryEngine />
          </section>
          
          {/* Signal Game + Live Feed */}
          <section style={{ padding: '54px 0' }}>
            <div style={{ marginBottom: 22 }}>
              <h2 style={{ margin: '0 0 8px', fontSize: 'clamp(1.7rem, 4vw, 3.2rem)', letterSpacing: '-.04em' }}>Signal Systems</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 450px), 1fr))', gap: 18 }}>
              <div className="glass glow-amber" style={{ borderRadius: 26, padding: 22 }}>
                <h3 style={{ margin: '0 0 8px' }}>React Canvas Game</h3>
                <p style={{ margin: '0 0 16px', color: 'var(--muted)' }}>WASD or arrows. Collect cyan orbs.</p>
                <SignalCanvas />
              </div>
              <div className="glass glow-pink" style={{ borderRadius: 26, padding: 22 }}>
                <h3 style={{ margin: '0 0 8px' }}>Live Node Signal Feed</h3>
                <p style={{ margin: '0 0 16px', color: 'var(--muted)' }}>Real-time telemetry from the API.</p>
                <LiveSignalFeed />
              </div>
            </div>
          </section>
          
          {/* Civic Map + Vue Lab */}
          <section style={{ padding: '54px 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 450px), 1fr))', gap: 18 }}>
              <div className="glass glow-cyan" style={{ borderRadius: 26, padding: 22, minHeight: 620, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ margin: '0 0 8px' }}>Civic Map — Eugene, OR</h3>
                <p style={{ margin: '0 0 16px', color: 'var(--muted)' }}>Leaflet + clustered markers from live API.</p>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <CivicMap />
                </div>
              </div>
              <div className="glass glow-violet" style={{ borderRadius: 26, padding: 22 }}>
                <h3 style={{ margin: '0 0 8px' }}>Vue Tool Lab</h3>
                <p style={{ margin: '0 0 16px', color: 'var(--muted)' }}>Reactive controls and symbolic transformation.</p>
                <VueToolLab />
              </div>
            </div>
          </section>
          
          {/* Timeline */}
          <section style={{ padding: '54px 0' }}>
            <div style={{ marginBottom: 22 }}>
              <h2 style={{ margin: '0 0 8px', fontSize: 'clamp(1.7rem, 4vw, 3.2rem)', letterSpacing: '-.04em' }}>Origin Story</h2>
            </div>
            <Timeline />
          </section>
        </div>
        
        {/* Footer */}
        <div style={{ padding: '60px 0 90px', width: 'min(calc(100% - 32px), 1400px)', margin: '0 auto' }}>
          <FooterSection />
        </div>
      </div>
    </>
  );
}
