import { PROFILE } from '../data/portfolio'

export function MarqueeTicker() {
  const repeated = [...PROFILE.marqueeItems, ...PROFILE.marqueeItems]

  return (
    <div
      aria-label="Core engineering focus ticker"
      className="overflow-hidden border-y border-white/10 bg-[#121216]/80 py-3.5"
    >
      <div className="animate-marquee flex items-center gap-8 font-mono text-xs font-medium tracking-[0.18em] text-[#FAFAFA]/90">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex shrink-0 items-center gap-8">
            <span className="inline-flex items-center gap-2.5">
              <span className={idx % 2 === 0 ? 'text-[#10B981]' : 'text-[#06B6D4]'}>★</span>
              <span>{item}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
