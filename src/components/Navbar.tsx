import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PROFILE } from '../data/portfolio'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? 'border-white/15 bg-[#09090B]/88 shadow-[0_16px_48px_rgba(0,0,0,0.55)] backdrop-blur-xl'
              : 'border-white/10 bg-[#121216]/75 backdrop-blur-md'
          }`}
        >
          {/* Left: Monogram */}
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-[#FAFAFA] transition-opacity hover:opacity-85"
          >
            {PROFILE.monogram.slice(0, -1)}
            <span className="text-[#10B981]">.</span>
          </a>

          {/* Center: Numbered Anchor Links */}
          <div className="hidden items-center gap-1 md:flex">
            {PROFILE.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#A1A1AA] transition-colors hover:bg-white/[0.06] hover:text-[#FAFAFA]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-xl bg-[#FAFAFA] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#09090B] transition-all hover:bg-[#10B981] hover:text-[#09090B] active:scale-[0.98] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#FAFAFA] transition-colors hover:bg-white/[0.08] md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-2xl border border-white/10 bg-[#121216]/95 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {PROFILE.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#FAFAFA] transition-colors hover:bg-white/[0.06]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FAFAFA] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#09090B]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
