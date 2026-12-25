import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

interface FooterCTAProps {
  onCopyEmail: () => void
  copied: boolean
}

const CURRENT_YEAR = new Date().getFullYear()

export function FooterCTA({ onCopyEmail, copied }: FooterCTAProps) {
  return (
    <footer
      id="contact"
      className="relative mt-8 scroll-mt-24 overflow-hidden border-t border-white/10 px-5 pb-12 pt-20 sm:px-8 sm:pt-24"
    >
      <div aria-hidden="true" className="glow-footer pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-white/10 bg-[#121216]/90 p-8 sm:p-12 lg:p-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#10B981]">
            04 / Contact
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#09090B] transition-all hover:bg-[#34D399] active:scale-[0.98]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#09090B] px-5 py-3.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#06B6D4]/50"
            >
              <Mail className="h-4 w-4 text-[#06B6D4]" />
              <span>{PROFILE.email}</span>
            </a>

            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#09090B] px-5 py-3.5 font-mono text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#10B981]/50"
            >
              <Phone className="h-4 w-4 text-[#10B981]" />
              <span>{PROFILE.phone}</span>
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/10 pt-8 sm:grid-cols-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#09090B]/70 px-5 py-4 transition-colors hover:border-[#10B981]/40"
            >
              <div>
                <p className="font-display text-base font-semibold text-[#FAFAFA]">GitHub</p>
                <p className="font-mono text-xs text-[#A1A1AA]">github.com/20-Krishna-04</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#10B981]" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#09090B]/70 px-5 py-4 transition-colors hover:border-[#06B6D4]/40"
            >
              <div>
                <p className="font-display text-base font-semibold text-[#FAFAFA]">LinkedIn</p>
                <p className="font-mono text-xs text-[#A1A1AA]">in/krishna-dhamdhere</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#06B6D4]" />
            </a>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 px-1 font-mono text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} Krishna Dhamdhere. Built with React, TypeScript &amp; Tailwind CSS.</p>
          <p>Pune, Maharashtra, India</p>
        </div>
      </div>
    </footer>
  )
}
