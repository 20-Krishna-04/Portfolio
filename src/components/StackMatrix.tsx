import { motion } from 'framer-motion'
import { BarChart3, BrainCircuit, Code2, Lightbulb, Rocket, ShieldCheck, Smartphone, Zap } from 'lucide-react'
import { STACK_COLUMNS } from '../data/portfolio'

const PILLARS = [
  {
    title: 'Analytical',
    desc: 'Turning messy datasets into clean SQL queries, EDA findings, and decision-ready BI dashboards.',
    icon: Zap,
    highlight: true,
  },
  {
    title: 'Responsive',
    desc: 'Building adaptable React & TypeScript interfaces that feel crisp across desktop and mobile.',
    icon: Smartphone,
  },
  {
    title: 'Intuitive',
    desc: 'Designing clean data workflows and user journeys that require minimal friction to navigate.',
    icon: Lightbulb,
  },
  {
    title: 'Reliable',
    desc: 'Shipping tested full-stack systems with automated suites, validation, and strict type safety.',
    icon: Rocket,
  },
]

const STACK_ICONS = [BarChart3, BrainCircuit, Code2, ShieldCheck]

export function StackMatrix() {
  return (
    <section id="stack" className="scroll-mt-24 px-4 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Centered "My Skills and Development" 4-pillar strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            My Skills and Development
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`rounded-2xl p-[1px] transition-all duration-300 ${
                  pillar.highlight
                    ? 'bg-gradient-to-br from-[#7F1DFF] via-[#D46F88]/60 to-[#F59E0B]/70'
                    : 'bg-white/10 hover:bg-gradient-to-br hover:from-[#7F1DFF]/70 hover:to-[#D46F88]/50'
                }`}
              >
                <div className="flex h-full flex-col rounded-[15px] bg-[#1A1A1D] p-6">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 ${
                      pillar.highlight ? 'text-[#D46F88]' : 'text-white/80'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* 2x2 Technical Stack Cards matching reference */}
        <div className="mt-20">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Technical Solutions
              <br />
              Tailored to Real Problems
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              From exploratory analytics and deep learning pipelines to tested
              production web apps.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {STACK_COLUMNS.map((col, idx) => {
              const Icon = STACK_ICONS[idx] ?? Code2
              return (
                <motion.div
                  key={col.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`rounded-2xl p-[1px] ${
                    idx === 0
                      ? 'bg-gradient-to-br from-[#7F1DFF] via-[#D46F88]/50 to-[#F59E0B]/50'
                      : 'bg-white/10 hover:bg-gradient-to-br hover:from-[#7F1DFF]/50 hover:to-[#D46F88]/40'
                  }`}
                >
                  <div className="flex h-full flex-col rounded-[15px] bg-[#1A1A1D] p-6">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#131313] text-[#D46F88]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {col.title}
                      </h3>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {col.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/10 bg-[#131313] px-2.5 py-1 font-mono text-[11px] text-[#FAFAFA]/85"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
