import { useState, useMemo } from "react";
import { Sliders, Sparkles } from "lucide-react";

export default function VueToolLab() {
  const [intensity, setIntensity] = useState(42);
  const [phrase, setPhrase] = useState("When the going gets weird, the weird go pro.");

  const transformed = useMemo(() => {
    return `${phrase} // signal:${intensity.toString().padStart(3, '0')}`;
  }, [phrase, intensity]);

  const spin = () => setIntensity(Math.floor(Math.random() * 100));

  return (
    <div className="flex flex-col h-full">
      <div className="text-sm font-mono text-[var(--muted)] flex items-center gap-2 mb-6">
        <Sliders className="w-4 h-4 text-[var(--pink)]" />
        REACT_VUE_EMULATOR.exe
      </div>

      <div className="flex flex-col gap-6 flex-1">
        {/* Intensity Control */}
        <div className="p-6 rounded-[20px] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)]">
          <label className="flex items-center justify-between mb-4 text-sm font-bold text-[var(--muted)] uppercase tracking-wider">
            <span>System Intensity</span>
            <span className="text-[var(--cyan)] font-mono text-lg">{intensity}%</span>
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={intensity}
            onChange={(e) => setIntensity(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Phrase Input */}
        <div className="p-6 rounded-[20px] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)]">
          <label className="block mb-4 text-sm font-bold text-[var(--muted)] uppercase tracking-wider">
            Invocation String
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={phrase}
              onChange={(e) => setPhrase(e.target.value)}
              placeholder="Type a phrase..."
              className="flex-1 bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.12)] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--pink)] focus:ring-1 focus:ring-[var(--pink)] transition-all font-mono text-sm"
            />
            <button
              onClick={spin}
              className="flex items-center gap-2 bg-[rgba(255,79,216,0.15)] hover:bg-[rgba(255,79,216,0.25)] border border-[rgba(255,79,216,0.3)] rounded-xl px-5 py-3 text-white transition-all active:scale-95 cursor-pointer font-medium whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-[var(--pink)]" />
              Transform
            </button>
          </div>
        </div>

        {/* Output Area */}
        <div className="mt-auto">
          <div className="text-xs font-mono text-[var(--muted)] mb-2 uppercase">Output Buffer</div>
          <div className="p-6 rounded-[20px] bg-gradient-to-r from-[rgba(83,249,255,0.1)] to-[rgba(255,79,216,0.1)] border border-[rgba(255,255,255,0.15)] shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]">
            <p className="text-[var(--text)] font-mono text-lg leading-relaxed break-all">
              {transformed}
            </p>
            <div className="mt-4 flex gap-1">
              <div className="h-1.5 flex-1 bg-[var(--cyan)] rounded-full opacity-60"></div>
              <div className="h-1.5 w-12 bg-[var(--pink)] rounded-full opacity-80 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
