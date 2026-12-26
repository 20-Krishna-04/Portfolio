import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import krishnaAvatarImg from '../assets/krishna-avatar.png'
import { PROFILE } from '../data/portfolio'

interface HeroProps {
  onCopyEmail: () => void
  copied: boolean
}

const ROLES = ['Data Analyst', 'Full-Stack Dev', 'AI/ML Builder']

export function Hero({ onCopyEmail, copied }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#131313] px-4 pb-10 pt-8 sm:px-8 sm:pt-12"
    >
      {/* Subtle violet & warm gold wave ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_45%_at_18%_45%,rgba(127,29,255,0.22),transparent_70%),radial-gradient(40%_45%_at_82%_40%,rgba(212,111,136,0.16),transparent_70%),radial-gradient(35%_35%_at_70%_70%,rgba(255,235,52,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Main Hero Stage matching the IT Engineer Portfolio reference */}
        <div className="relative grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          {/* Left Column: Hello, tagline, role lines */}
          <div className="relative z-20 pb-2 lg:col-span-4 lg:-translate-x-10 lg:pb-12 xl:-translate-x-16">
            <h1 className="font-display text-4xl leading-[1.25] tracking-normal text-white sm:text-5xl">
              Hello,
            </h1>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
              Building predictive ML models, BI dashboards, and scalable
              full-stack software that turn ideas into reality.
            </p>

            {/* Role node lines */}
            <ul className="mt-8 space-y-4">
              {ROLES.map((role) => (
                <li key={role} className="flex items-center gap-3 text-sm text-[#FAFAFA]">
                  <span className="h-[1px] w-10 bg-white/40" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Column: Transparent Avatar anchored flush onto About card */}
          <div className="relative flex justify-center lg:col-span-4">
            <img
              src={krishnaAvatarImg}
              alt="Krishna Dhamdhere"
              className="relative z-10 h-[340px] w-auto max-w-none origin-bottom translate-y-4 scale-[1.15] object-contain object-bottom drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)] sm:h-[400px] sm:translate-y-5 lg:h-[430px]"
            />
          </div>

          {/* Right Column: Connected Social Badges + "I am Krishna Dhamdhere" */}
          <div className="z-10 flex flex-col items-start justify-between pb-4 lg:col-span-4 lg:translate-x-10 lg:items-end lg:pb-12 xl:translate-x-16">
            {/* Connected social icons */}
            <div className="mb-8 flex items-center gap-0">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#131313] shadow-lg transition-transform hover:scale-105"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.6-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" />
                </svg>
              </a>
              <span className="h-[1px] w-7 bg-white/40" />
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#131313] shadow-lg transition-transform hover:scale-105"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
              <span className="h-[1px] w-7 bg-white/40" />
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                title="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#131313] shadow-lg transition-transform hover:scale-105"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <div className="lg:text-right">
              <p className="font-display text-xl leading-[1.4] text-white/90 sm:text-2xl">
                I am
              </p>
              <p className="mt-1 font-display text-2xl leading-[1.35] text-white sm:text-3xl">
                Krishna
                <br />
                Dhamdhere
              </p>
            </div>
          </div>
        </div>

        {/* Docked About Me Card flush against portrait bottom */}
        <div
          id="about"
          className="relative z-20 grid grid-cols-1 gap-8 rounded-3xl border border-white/10 bg-[#0B0B0D] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              About Me
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {PROFILE.bio}
            </p>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <a
              href={PROFILE.resumeUrl}
              download
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#131313] px-4 py-3.5 transition-colors hover:border-[#7F1DFF]/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7F1DFF] text-white">
                  <Download className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Download Resume</p>
                  <p className="text-xs text-[#A1A1AA]">PDF · B.Tech CSE, DESPU</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-[#131313] px-4 py-3.5 text-left transition-colors hover:border-[#D46F88]/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D46F88] text-white">
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {copied ? 'Email Copied!' : 'Copy Email Address'}
                  </p>
                  <p className="truncate text-xs text-[#A1A1AA]">{PROFILE.email}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
