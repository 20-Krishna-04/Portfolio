import { motion } from 'framer-motion'
import {
  Activity,
  ArrowDown,
  Check,
  Copy,
  Download,
  MapPin,
  Terminal,
} from 'lucide-react'
import { PROFILE } from '../data/portfolio'

interface HeroProps {
  onCopyEmail: () => void
  copied: boolean
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function Hero({ onCopyEmail, copied }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:pt-20"
    >
      {/* Ambient glows & subtle engineering grid */}
      <div aria-hidden="true" className="glow-hero pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="bg-eng-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_20%,black_30%,transparent_75%)]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Editorial Identity & CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1.5"
          >
            <span className="truncate font-mono text-[10px] font-medium tracking-wider text-[#10B981] sm:text-xs">
              {PROFILE.taglinePill}
            </span>
          </motion.div>

          <motion.h1
            custom={0.06}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-[#FAFAFA] sm:text-6xl lg:text-[4.25rem]"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            custom={0.1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-3 font-display text-xl font-medium text-[#06B6D4] sm:text-2xl"
          >
            {PROFILE.role}
          </motion.p>

          <motion.p
            custom={0.14}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base"
          >
            {PROFILE.bio}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            custom={0.2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#FAFAFA] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#09090B] transition-all hover:bg-[#10B981] hover:shadow-[0_0_28px_rgba(16,185,129,0.28)] active:scale-[0.98]"
            >
              <span>View Selected Work</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>

            {/* Drop your resume PDF at public/Krishna_Dhamdhere_Resume.pdf */}
            <a
              href={PROFILE.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121216] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA] transition-colors hover:border-[#06B6D4]/50 hover:text-[#06B6D4]"
            >
              <span>Download CV</span>
              <Download className="h-3.5 w-3.5" />
            </a>

            {/* Direct Icon Links */}
            <div className="flex items-center gap-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#121216] text-[#FAFAFA] transition-colors hover:border-[#10B981]/50 hover:text-[#10B981]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.6-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" />
                </svg>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#121216] text-[#FAFAFA] transition-colors hover:border-[#06B6D4]/50 hover:text-[#06B6D4]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                aria-label="Copy email address"
                title={`Copy ${PROFILE.email}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#121216] text-[#FAFAFA] transition-colors hover:border-[#10B981]/50 hover:text-[#10B981]"
              >
                {copied ? <Check className="h-4 w-4 text-[#10B981]" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right: Hero Telemetry Bento Card */}
        <motion.aside
          custom={0.16}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl border border-white/10 bg-[#121216] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#FAFAFA]">
                <Terminal className="h-4 w-4 text-[#10B981]" />
                <span>Engineer Telemetry</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#10B981]">
                <Activity className="h-3 w-3" />
                LIVE
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-[#09090B]/70 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Location
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FAFAFA]">
                    <MapPin className="h-4 w-4 text-[#06B6D4]" />
                    {PROFILE.location}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#09090B]/70 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Core Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PROFILE.coreStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#121216] px-2.5 py-1 font-mono text-[11px] text-[#FAFAFA]/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}
