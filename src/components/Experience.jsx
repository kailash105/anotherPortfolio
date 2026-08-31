import React from "react";
import { motion } from "framer-motion";
import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="bg-[#f5f0e6] px-6 py-24 font-sans text-[#1c1917] sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl sm:mb-16">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#b91c1c]" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
              Professional Experience
            </span>
          </div>
          <h2 className="font-serif text-4xl font-extrabold tracking-tight text-[#1c1917] sm:text-5xl md:text-6xl">
            Engineering in production environments.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#57534e] sm:text-lg">
            Building scalable application features, intelligent workflows, and client systems across the full software lifecycle.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {experience.map((item, index) => (
            <motion.article
              key={item.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#e7e1d5] bg-white p-8 shadow-[0_10px_30px_-10px_rgba(28,25,23,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b91c1c]/40 hover:shadow-[0_20px_40px_-15px_rgba(185,28,28,0.12)] sm:p-9"
            >
              <div className="mb-7 flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#fee2e2] bg-[#fef2f2] text-[#b91c1c]">
                  <BriefcaseBusiness size={22} />
                </div>
                <span className="rounded-full border border-[#e7e1d5] bg-[#f8f4ec] px-3 py-1 text-right font-mono text-xs font-semibold text-[#57534e]">
                  {item.period}
                </span>
              </div>

              <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#b91c1c]">
                {item.company}
              </p>
              <h3 className="font-serif text-2xl font-bold leading-tight text-[#1c1917]">
                {item.role}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#57534e]">{item.summary}</p>

              <ul className="mt-6 space-y-3.5 border-t border-[#f0e8db] pt-6 text-sm leading-relaxed text-[#44403c]">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#b91c1c]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {item.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-[#e7e1d5] bg-[#f8f4ec] px-3 py-1 font-mono text-[11px] font-semibold text-[#57534e]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
