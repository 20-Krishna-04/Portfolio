import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  FEATURED_PROJECTS,
  type Project,
  type ProjectCategory,
} from '../data/portfolio'
import { AdditionalBuilds } from './AdditionalBuilds'
import { ProjectCard } from './ProjectCard'

interface WorkSectionProps {
  onSelectProject: (project: Project) => void
}

const TABS: ProjectCategory[] = ['All', 'Data Analytics & AI', 'Full-Stack & QA']

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeTab, setActiveTab] = useState<ProjectCategory>('All')

  const visibleProjects =
    activeTab === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeTab)

  return (
    <section id="work" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#10B981]">
              01 / Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
              Featured Projects
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {TABS.map((tab) => {
              const active = activeTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-xl border px-3.5 py-2 font-mono text-[11px] font-medium transition-all ${
                    active
                      ? 'border-[#10B981]/50 bg-[#10B981] text-[#09090B]'
                      : 'border-white/10 bg-[#121216] text-[#A1A1AA] hover:border-white/25 hover:text-[#FAFAFA]'
                  }`}
                >
                  {tab}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
              idx={idx}
            />
          ))}
        </div>

        <AdditionalBuilds />
      </div>
    </section>
  )
}
