import React from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, ExternalLink } from "lucide-react";
import { credentials } from "../data/portfolio";

export default function Credentials() {
  return (
    <section id="credentials" className="bg-[#fbf9f5] px-6 py-24 font-sans text-[#1c1917] sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#b91c1c]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
                Industry Credentials
              </span>
            </div>
            <h2 className="font-serif text-4xl font-extrabold tracking-tight text-[#1c1917] sm:text-5xl">
              Verified certifications &amp; learning.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57534e] sm:text-right">
            Verified certifications across applied AI, Generative AI, cloud infrastructure, and software delivery foundations.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {credentials.map((credential, index) => (
            <motion.article
              key={credential.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className={`relative flex flex-col rounded-[1.75rem] border p-7 transition-all duration-300 hover:-translate-y-1 ${
                credential.featured
                  ? "border-[#fca5a5] bg-[#fff5f5] shadow-[0_14px_35px_-24px_rgba(185,28,28,0.25)]"
                  : "border-[#e7e1d5] bg-white shadow-soft-card hover:border-[#b91c1c]/30 hover:shadow-hover-card"
              }`}
            >
              <div className="mb-6 flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                    credential.featured
                      ? "bg-[#b91c1c] text-white"
                      : "bg-[#f8f4ec] border border-[#e2d8c7] text-[#b91c1c]"
                  }`}
                >
                  {credential.featured ? <BadgeCheck size={21} /> : <Award size={20} />}
                </div>
                {credential.year && (
                  <span className="font-mono text-xs font-semibold text-[#78716c]">
                    {credential.year}
                  </span>
                )}
              </div>

              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#b91c1c]">
                {credential.issuer}
              </p>

              <h3 className="mt-2.5 font-serif text-xl font-bold leading-snug text-[#1c1917]">
                {credential.link ? (
                  <a
                    href={credential.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#b91c1c]"
                  >
                    {credential.title}
                  </a>
                ) : (
                  credential.title
                )}
              </h3>

              {credential.detail && (
                <p className="mt-3.5 text-xs leading-relaxed text-[#57534e]">
                  {credential.detail}
                </p>
              )}

              {credential.link && (
                <a
                  href={credential.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-6 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#b91c1c] transition-colors hover:text-[#991b1b]"
                >
                  Verify Badge <ExternalLink size={13} />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
