import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/portfolio'

interface ProjectCardProps {
  project: Project
  onSelect: (project: Project) => void
  idx: number
}

export function ProjectCard({ project, onSelect, idx }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={project.featuredSpan ?? 'lg:col-span-6'}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open case study for ${project.title}`}
        className="group flex h-full w-full flex-col justify-between rounded-3xl border border-white/10 bg-[#121216] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/45 hover:bg-[#15151B] hover:shadow-[0_24px_70px_rgba(0,0,0,0.55),0_0_40px_rgba(16,185,129,0.06)] sm:p-7"
      >
        <div>
          {/* Top row: index + category + case study hint */}
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="rounded-lg border border-white/10 bg-[#09090B] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#10B981]">
                {project.index}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                {project.category}
              </span>
            </div>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#09090B] text-[#A1A1AA] transition-all group-hover:border-[#06B6D4]/50 group-hover:bg-[#06B6D4] group-hover:text-[#09090B]">
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-[1.65rem]">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-[#06B6D4]">{project.subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
            {project.summary}
          </p>

          {/* Tags */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-[#09090B]/70 px-2.5 py-0.5 font-mono text-[11px] text-[#A1A1AA]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Metrics strip */}
        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <p className="truncate font-mono text-sm font-semibold text-[#FAFAFA] sm:text-base">
                {metric.value}
              </p>
              <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </button>
    </motion.article>
  )
}
