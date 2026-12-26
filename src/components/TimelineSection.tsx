import { motion } from 'framer-motion'
import { Award, GraduationCap } from 'lucide-react'
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../data/portfolio'

export function TimelineSection() {
  return (
    <section id="experience" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-10 border-b border-white/10 pb-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D46F88]">
            03 / Experience, Education &amp; Certifications
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
            Timeline
          </h2>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative space-y-4 border-l border-white/10 pl-6 sm:pl-9">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="relative rounded-2xl border border-white/10 bg-[#1A1A1D] p-5 transition-colors hover:border-[#7F1DFF]/45 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-[#131313] bg-[#7F1DFF] sm:-left-[43px]"
              />

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#FAFAFA] sm:text-xl">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[#D46F88]">
                    {item.company}
                  </p>
                </div>
                <span className="w-fit rounded-lg border border-white/10 bg-[#09090B] px-3 py-1 font-mono text-[11px] text-[#A1A1AA]">
                  {item.period}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {item.summary}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Education & Certifications */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#1A1A1D] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[#FAFAFA]">
              <GraduationCap className="h-5 w-5 text-[#7F1DFF]" />
              <h3 className="font-display text-xl font-semibold">Education</h3>
            </div>
            <div className="mt-5 space-y-3">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-2xl border border-white/10 bg-[#09090B]/70 p-4"
                >
                  <p className="font-mono text-[11px] text-[#D46F88]">{edu.period}</p>
                  <h4 className="mt-1 font-display text-base font-semibold text-[#FAFAFA]">
                    {edu.degree}
                  </h4>
                  <p className="mt-0.5 text-sm text-[#A1A1AA]">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#1A1A1D] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[#FAFAFA]">
              <Award className="h-5 w-5 text-[#D46F88]" />
              <h3 className="font-display text-xl font-semibold">Certifications</h3>
            </div>
            <div className="mt-5 space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#09090B]/70 px-4 py-3.5"
                >
                  <div>
                    <h4 className="text-sm font-medium text-[#FAFAFA]">
                      {cert.title}
                    </h4>
                    <p className="mt-0.5 font-mono text-[11px] text-[#A1A1AA]">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
