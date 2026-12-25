import { motion } from 'framer-motion'
import { BarChart3, BrainCircuit, Code2, ShieldCheck } from 'lucide-react'
import { STACK_COLUMNS } from '../data/portfolio'

const ICONS = [BarChart3, BrainCircuit, Code2, ShieldCheck]

export function StackMatrix() {
  return (
    <section id="stack" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-10 border-b border-white/10 pb-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#06B6D4]">
            02 / Technical Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
            Stack Matrix
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STACK_COLUMNS.map((col, idx) => {
            const Icon = ICONS[idx] ?? Code2
            const accentClass = idx % 2 === 0 ? 'text-[#10B981]' : 'text-[#06B6D4]'
            return (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-3xl border border-white/10 bg-[#121216] p-6 transition-colors hover:border-white/20"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#09090B]">
                    <Icon className={`h-5 w-5 ${accentClass}`} />
                  </span>
                  <span className="font-mono text-xs text-[#A1A1AA]">{col.index}</span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-[#FAFAFA]">
                  {col.title}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {col.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-white/10 bg-[#09090B]/75 px-2.5 py-1 font-mono text-[11px] text-[#FAFAFA]/85"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
