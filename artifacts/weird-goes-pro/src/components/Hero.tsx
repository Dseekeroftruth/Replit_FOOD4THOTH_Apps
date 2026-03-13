import { Terminal } from "lucide-react";

export default function Hero() {
  const scrollToApp = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('os-modules')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-card">
        <div className="eyebrow">DeJahn // Node + TS + React + Next + Vue</div>
        <h1>WEIRD GOES PRO OS</h1>
        <p className="lede max-w-2xl mt-4">
          A real app architecture version of the Food4Thoth portfolio: interactive,
          modular, tool-driven, live-capable, and ready to expand far beyond static HTML.
        </p>
        <div className="hero-actions">
          <a href="#os-modules" onClick={scrollToApp} className="btn primary">
            <Terminal className="w-5 h-5 mr-2" />
            Enter System
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="btn">
            View Source
          </a>
        </div>
      </div>
    </section>
  );
}
