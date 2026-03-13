import Hero from "@/components/Hero";
import SignalCanvas from "@/components/SignalCanvas";
import LiveSignalFeed from "@/components/LiveSignalFeed";
import CivicMap from "@/components/CivicMap";
import VueToolLab from "@/components/VueToolLab";

export default function Home() {
  return (
    <main className="page-shell">
      <Hero />

      <div id="os-modules" className="scroll-mt-8">
        <section className="section grid-two">
          <div className="panel">
            <h2>React Canvas Signal Game</h2>
            <p className="mb-6">
              Real interactive creation inside the app. Keyboard + touch-ready. Collect cyan anomalies to increase the signal.
            </p>
            <SignalCanvas />
          </div>

          <div className="panel">
            <h2>Live Node Signal Feed</h2>
            <p className="mb-6">
              Real-time API-powered stream from the Node/TypeScript service. Emitting system telemetry continuously.
            </p>
            <LiveSignalFeed />
          </div>
        </section>

        <section className="section grid-two">
          <div className="panel panel-tall">
            <h2>Civic Map</h2>
            <p className="mb-6">
              React component using Leaflet and clustered markers driven by dynamic API data.
            </p>
            <CivicMap />
          </div>

          <div className="panel panel-tall">
            <h2>Vue Tool Lab</h2>
            <p className="mb-6">
              A reactive sidecar tool for experimental controls and symbolic transformation.
            </p>
            <VueToolLab />
          </div>
        </section>
      </div>
    </main>
  );
}
