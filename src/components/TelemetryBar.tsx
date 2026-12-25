import { PROFILE } from '../data/portfolio'

export function TelemetryBar() {
  return (
    <div className="relative z-50 border-b border-white/10 bg-[#09090B]/95 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA] backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <div className="inline-flex items-center gap-2 text-[#FAFAFA]">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
          </span>
          <span>
            SYSTEM STATUS: <span className="text-[#10B981]">ONLINE</span>
          </span>
        </div>

        <span className="hidden md:inline">
          LOCATION: <span className="text-[#FAFAFA]">PUNE, INDIA</span> ({PROFILE.coords})
        </span>

        <span className="hidden sm:inline">
          FOCUS: <span className="text-[#06B6D4]">{PROFILE.focus}</span>
        </span>
      </div>
    </div>
  )
}
