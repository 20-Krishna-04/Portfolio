import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, ExternalLink, GitBranch, X } from 'lucide-react'
import { useEffect } from 'react'
import type { Project } from '../data/portfolio'

interface CaseStudyDrawerProps {
  project: Project | null
  onClose: () => void
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-white/10 bg-[#0D0D11] shadow-[-24px_0_80px_rgba(0,0,0,0.75)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 sm:px-8">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                <span className="rounded-md border border-[#7F1DFF]/40 bg-[#7F1DFF]/15 px-2 py-0.5 text-[#D46F88]">
                  {project.index}
                </span>
                <span>Case Study</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#121216] text-[#FAFAFA] transition-colors hover:border-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#D46F88]">
                {project.category}
              </p>
              <h2
                id="case-study-title"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA]"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#A1A1AA]">
                {project.subtitle}
              </p>

              {/* Metrics */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-[#121216] p-3"
                  >
                    <p className="font-mono text-sm font-semibold text-[#D46F88]">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[#A1A1AA]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="mt-7 border-t border-white/10 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Overview
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#FAFAFA]/90">
                  {project.summary}
                </p>
              </div>

              {/* Key Implementation Highlights */}
              <div className="mt-7 border-t border-white/10 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Engineering Details
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.caseStudyDetails.map((detail, i) => (
                    <li
                      key={i}
                      className="flex gap-3 rounded-xl border border-white/10 bg-[#121216] p-4 text-sm leading-relaxed text-[#A1A1AA]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7F1DFF]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="mt-7 flex flex-wrap gap-1.5 border-t border-white/10 pt-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-[#121216] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="mt-7 flex flex-wrap gap-3">
                {project.links.map((link) => {
                  const isLive = link.type === 'live'
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                        isLive
                          ? 'gradient-cta text-white hover:opacity-90'
                          : 'bg-white text-[#131313] hover:bg-[#D46F88] hover:text-white'
                      }`}
                    >
                      {isLive ? (
                        <ExternalLink className="h-4 w-4" />
                      ) : (
                        <GitBranch className="h-4 w-4" />
                      )}
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )
                })}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
