import { motion } from 'framer-motion'
import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { ADDITIONAL_BUILDS } from '../data/portfolio'

export function AdditionalBuilds() {
  return (
    <div className="mt-14 border-t border-white/10 pt-12">
      <div className="mb-7">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#06B6D4]">
          + Additional Builds
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#FAFAFA]">
          Compact Project Archive
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {ADDITIONAL_BUILDS.map((build, idx) => (
          <motion.article
            key={build.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121216] p-5 transition-colors hover:border-[#06B6D4]/40"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#09090B] text-[#10B981]">
                  <FolderGit2 className="h-4 w-4" />
                </span>
                <h4 className="font-display text-base font-semibold text-[#FAFAFA]">
                  {build.title}
                </h4>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {build.description}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex flex-wrap gap-1.5">
                {build.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-[#09090B]/70 px-2.5 py-0.5 font-mono text-[11px] text-[#A1A1AA]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {build.href && (
                <a
                  href={build.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#10B981] transition-colors hover:bg-[#10B981] hover:text-[#09090B]"
                >
                  <span>{build.linkLabel ?? 'View Link'}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
