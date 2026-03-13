import { useGetSignals } from "@workspace/api-client-react";
import { Activity, Radio } from "lucide-react";

export default function LiveSignalFeed() {
  const { data: signals, isLoading, isError } = useGetSignals({
    query: {
      refetchInterval: 1500,
    }
  });

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-mono text-[var(--muted)] flex items-center gap-2">
          <Activity className="w-4 h-4 text-[var(--pink)]" />
          POLLING /api/signals
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--pink)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--pink)] shadow-[0_0_10px_var(--pink)]"></span>
          </span>
          <span className="text-xs font-bold text-[var(--pink)] tracking-widest uppercase">Live</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-3 min-h-[280px]">
        {isLoading && (
          <div className="flex-1 flex items-center justify-center text-[var(--muted)] animate-pulse font-mono text-sm">
            [ ESTABLISHING CONNECTION... ]
          </div>
        )}

        {isError && (
          <div className="flex-1 flex items-center justify-center text-[var(--pink)] border border-[var(--pink)] rounded-xl bg-[rgba(255,79,216,0.05)] p-4 font-mono text-sm text-center">
            [ SIGNAL INTERRUPTED - OFFLINE ]
          </div>
        )}

        {!isLoading && !isError && signals?.length === 0 && (
          <div className="flex-1 flex items-center justify-center text-[var(--muted)] font-mono text-sm">
            [ WAITING FOR TELEMETRY... ]
          </div>
        )}

        {signals?.map((item, index) => (
          <div 
            key={item.id} 
            className="flex items-center justify-between p-4 rounded-[14px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] transition-all animate-in fade-in slide-in-from-right-4"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-3">
              <Radio className="w-4 h-4 text-[var(--muted)]" />
              <strong className="text-white font-medium">{item.label}</strong>
            </div>
            <div className="font-mono text-[var(--cyan)] font-bold text-lg bg-[rgba(83,249,255,0.1)] px-3 py-1 rounded-lg border border-[rgba(83,249,255,0.2)]">
              {item.value.toString().padStart(3, '0')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
