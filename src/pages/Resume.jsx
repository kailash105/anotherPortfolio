import React from "react";
import { motion as Motion } from "framer-motion";
import { Award, Briefcase, Download, GraduationCap, Mail, MapPin, ScrollText } from "lucide-react";
import { credentials, experience, researchPublications, skillCategories } from "../data/portfolio";

export default function Resume() {
  return (
    <main id="main-content" className="legacy-page min-h-screen bg-[#fbf9f5] px-6 pb-20 pt-28 font-sans text-[#1c1917] sm:pt-36">
      <Motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-5xl rounded-[2.5rem] border border-[#e7e1d5] bg-white p-7 shadow-soft-card sm:p-10 md:p-14"
      >
        <header className="flex flex-col gap-7 border-b border-[#f0e8db] pb-10 md:flex-row md:items-start md:justify-between">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
              Official Resume / Curriculum Vitae
            </span>
            <h1 className="mt-2 font-serif text-4xl font-extrabold tracking-tight text-[#1c1917] sm:text-5xl">
              Kailash Khadarabad
            </h1>
            <p className="mt-2 font-serif text-lg font-semibold text-[#57534e]">
              Software Development Engineer | Applied AI/ML &amp; Full-Stack Systems
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#57534e]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} className="text-[#b91c1c]" /> Hyderabad, Telangana, India
              </span>
              <a
                href="mailto:kailashkbc2@gmail.com"
                className="inline-flex items-center gap-1.5 font-semibold text-[#1c1917] hover:text-[#b91c1c]"
              >
                <Mail size={15} className="text-[#b91c1c]" /> kailashkbc2@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/khadarabad-kailash/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1c1917] underline decoration-[#e7e1d5] underline-offset-4 hover:text-[#b91c1c]"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/kailash105"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1c1917] underline decoration-[#e7e1d5] underline-offset-4 hover:text-[#b91c1c]"
              >
                GitHub
              </a>
            </div>
          </div>
          <a
            href="/KailashCV.pdf"
            download
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1c1917] px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-[#b91c1c]"
          >
            <Download size={16} /> Download CV
          </a>
        </header>

        <section className="border-b border-[#f0e8db] py-8">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#b91c1c]">
            Professional Executive Summary
          </h2>
          <p className="mt-3.5 max-w-4xl text-base leading-relaxed text-[#57534e]">
            Software Development Engineer with hands-on production engineering experience building Angular/React frontend applications, Node.js and FastAPI REST microservices, and applied AI/ML systems. Author of 2 IEEE-indexed research publications in cybersecurity and machine learning.
          </p>
        </section>

        <div className="grid gap-12 py-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-12">
            <section>
              <div className="flex items-center gap-3">
                <Briefcase className="text-[#b91c1c]" size={21} />
                <h2 className="font-serif text-2xl font-bold uppercase tracking-wider text-[#1c1917]">
                  Experience
                </h2>
              </div>
              <div className="mt-7 space-y-9 border-l-2 border-[#e7e1d5] pl-6">
                {experience.map((item) => (
                  <article key={item.role} className="relative">
                    <span className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#b91c1c] shadow-sm" />
                    <h3 className="font-serif text-xl font-bold text-[#1c1917]">{item.role}</h3>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#b91c1c]">
                      {item.company} · {item.period}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#57534e]">{item.summary}</p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#44403c]">
                      {item.highlights.slice(0, 4).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3">
                <ScrollText className="text-[#b91c1c]" size={21} />
                <h2 className="font-serif text-2xl font-bold uppercase tracking-wider text-[#1c1917]">
                  Research &amp; Publications
                </h2>
              </div>
              <div className="mt-6 space-y-6">
                {researchPublications.map((publication) => (
                  <article key={publication.title} className="border-l-2 border-[#b91c1c] pl-5">
                    <h3 className="font-serif text-lg font-bold leading-snug text-[#1c1917]">
                      {publication.link ? (
                        <a
                          href={publication.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-[#e7e1d5] underline-offset-4 hover:text-[#b91c1c]"
                        >
                          {publication.title}
                        </a>
                      ) : (
                        publication.title
                      )}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#b91c1c]">
                      {publication.conference}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#57534e]">
                      {publication.summary}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-10">
            <section>
              <div className="flex items-center gap-3">
                <GraduationCap className="text-[#b91c1c]" size={21} />
                <h2 className="font-serif text-2xl font-bold uppercase tracking-wider text-[#1c1917]">
                  Education
                </h2>
              </div>
              <div className="mt-6 border-l-2 border-[#e7e1d5] pl-5">
                <h3 className="font-serif text-lg font-bold text-[#1c1917]">
                  B.Tech, Computer Science &amp; Engineering
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold text-[#b91c1c]">
                  Mohan Babu University · 2022 - 2026
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#57534e]">
                  Specialization in Artificial Intelligence and Machine Learning through the IBM Innovation Center for Education.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-bold uppercase tracking-wider text-[#1c1917]">
                Technical Skills
              </h2>
              <div className="mt-5 space-y-4">
                {skillCategories.map((category) => (
                  <div key={category.title}>
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#b91c1c]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-[#44403c]">
                      {category.skills.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3">
                <Award className="text-[#b91c1c]" size={21} />
                <h2 className="font-serif text-2xl font-bold uppercase tracking-wider text-[#1c1917]">
                  Verified Credentials
                </h2>
              </div>
              <ul className="mt-5 space-y-3 text-xs leading-relaxed text-[#44403c]">
                {credentials.map((credential) => (
                  <li key={credential.title}>
                    <strong className="font-semibold text-[#1c1917]">{credential.issuer}:</strong>{" "}
                    {credential.link ? (
                      <a
                        href={credential.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#e7e1d5] underline-offset-4 hover:text-[#b91c1c]"
                      >
                        {credential.title}
                      </a>
                    ) : (
                      credential.title
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </Motion.section>
    </main>
  );
}
