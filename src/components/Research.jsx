import React from "react";
import { motion } from "framer-motion";
import { BookOpen, ExternalLink, FileText } from "lucide-react";
import { researchPublications } from "../data/portfolio";

export default function Research() {
  return (
    <section id="research" className="relative overflow-hidden bg-[#f5f0e6] px-6 py-24 font-sans text-[#1c1917] sm:py-32">
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl sm:mb-16">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#b91c1c]" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
              Research &amp; Publications
            </span>
          </div>
          <h2 className="font-serif text-4xl font-extrabold tracking-tight text-[#1c1917] sm:text-5xl md:text-6xl">
            Applied research for intelligent systems.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#57534e] sm:text-lg">
            Peer-reviewed research in applied machine learning, cybersecurity, hardware Trojan localization, and phishing detection.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {researchPublications.map((publication, index) => (
            <motion.article
              key={publication.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="group flex h-full flex-col rounded-[2rem] border border-[#e7e1d5] bg-white p-8 shadow-soft-card transition-all duration-300 hover:-translate-y-1 hover:border-[#b91c1c]/40 hover:shadow-hover-card sm:p-9"
            >
              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#fee2e2] bg-[#fef2f2] text-[#b91c1c]">
                  <BookOpen size={22} />
                </div>
                <span className="rounded-full border border-[#fee2e2] bg-[#fef2f2] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#b91c1c]">
                  {publication.conference}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-bold leading-snug text-[#1c1917]">
                {publication.link ? (
                  <a
                    href={publication.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#b91c1c]"
                  >
                    {publication.title}
                  </a>
                ) : (
                  publication.title
                )}
              </h3>

              <p className="mt-4 leading-relaxed text-[#57534e]">{publication.summary}</p>

              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {publication.domains.map((domain) => (
                  <span
                    key={domain}
                    className="rounded-full border border-[#e7e1d5] bg-[#f8f4ec] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#57534e]"
                  >
                    {domain}
                  </span>
                ))}
              </div>

              {publication.link ? (
                <a
                  href={publication.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-between border-t border-[#f0e8db] pt-5 font-mono text-xs font-bold uppercase tracking-wider text-[#b91c1c] transition-colors hover:text-[#991b1b]"
                >
                  <span className="flex items-center gap-2">
                    <FileText size={15} /> View Publication on IEEE Xplore
                  </span>
                  <ExternalLink size={14} />
                </a>
              ) : (
                <div className="mt-8 flex items-center gap-2 border-t border-[#f0e8db] pt-5 font-mono text-xs font-semibold text-[#78716c]">
                  <FileText size={15} /> Publication Info
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
