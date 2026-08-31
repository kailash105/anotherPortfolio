import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { projects } from "../data/projects";
import ProjectMedia from "../components/ProjectMedia";

export default function Projects() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fbf9f5] px-6 py-32 font-sans text-[#1c1917] md:px-12">
      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="mb-16 max-w-4xl md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="text-[#b91c1c]" size={20} />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#b91c1c]">
                Project Archive
              </span>
            </div>
            <h1 className="font-serif text-5xl font-extrabold leading-[1.05] tracking-tight text-[#1c1917] md:text-7xl">
              Engineering <span className="text-[#b91c1c]">showcase.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#57534e]">
              Selected enterprise software systems, visual AI pipeline tools, predictive telemetry platforms, and deep learning projects.
            </p>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-[#e7e1d5] bg-white shadow-soft-card transition-all duration-500 hover:-translate-y-1 hover:border-[#b91c1c]/40 hover:shadow-hover-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#f5f0e6]">
                <ProjectMedia
                  project={project}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex grow flex-col p-8 md:p-10">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
                    PROJECT {project.number}
                  </span>
                  <span className="rounded-full border border-[#e2d8c7] bg-[#f8f4ec] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#57534e]">
                    {project.category}
                  </span>
                </div>

                <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1c1917] transition-colors group-hover:text-[#b91c1c]">
                  {project.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#57534e]">
                  {project.desc}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.techStack.slice(0, 5).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-[#e7e1d5] bg-[#f8f4ec] px-3 py-1 font-mono text-[11px] font-semibold text-[#44403c]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1c1917] transition-colors hover:text-[#b91c1c]"
                >
                  View System Details <ArrowUpRight size={17} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
