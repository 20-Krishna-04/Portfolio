import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const LINKS = [
  { label: 'About Me', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-8 sm:pt-5">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Left brand mark */}
        <a
          href="#top"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7F1DFF] to-[#D46F88] font-display text-sm font-bold text-white shadow-[0_0_24px_rgba(127,29,255,0.35)]"
        >
          KD
        </a>

        {/* Centered floating pill nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-white/15 bg-[#131313]/85 px-2 py-1.5 backdrop-blur-md md:flex"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-xs font-medium text-[#FAFAFA]/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right gradient Contact Me pill */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="gradient-cta hidden rounded-full px-5 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(127,29,255,0.3)] transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#131313]/80 text-white md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/15 bg-[#18181B]/95 p-3 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm text-[#FAFAFA]/85 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="gradient-cta mt-2 rounded-xl px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Contact Me
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
