import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, Github, Sparkles } from "lucide-react";
import { additionalEngineeringWork, featuredProjects } from "../data/portfolio";
import ProjectMedia from "./ProjectMedia";

function FeaturedCard({ project, index }) {
  return (
    <article
      className={`group relative flex flex-col justify-end overflow-hidden rounded-[2.25rem] border border-[#e7e1d5] bg-white shadow-soft-card transition-all duration-500 hover:-translate-y-1 hover:border-[#b91c1c]/40 hover:shadow-hover-card ${
        index === 0 || index === 3 ? "lg:col-span-7 min-h-[440px]" : "lg:col-span-5 min-h-[440px]"
      }`}
    >
      <ProjectMedia
        project={project}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Dark overlay for contrast on text */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1c1917] via-[#1c1917]/75 to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white sm:p-10">
        <div className="mb-3 flex items-center gap-3">
          <span className="rounded-full border border-white/20 bg-black/40 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-md">
            PROJECT {project.number}
          </span>
          <span className="font-mono text-xs font-semibold text-[#fca5a5]">
            {project.category}
          </span>
        </div>

        <h3 className="font-serif text-3xl font-extrabold leading-snug text-white sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#e7e5e4] sm:text-base">
          {project.desc}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.slice(0, 5).map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-md"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/15 pt-5">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 font-sans text-sm font-bold uppercase tracking-wider text-white transition-colors hover:text-[#fca5a5]"
          >
            View Project Details <ArrowUpRight size={17} />
          </Link>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#d6d3d1] transition-colors hover:text-white"
            >
              <Github size={16} /> GitHub Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProjects() {
  return (
    <section id="projects" className="relative bg-[#fbf9f5] py-24 font-sans text-[#1c1917] sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col gap-6 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#b91c1c]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
                Featured Engineering Work
              </span>
            </div>
            <h2 className="font-serif text-4xl font-extrabold tracking-tight text-[#1c1917] sm:text-5xl md:text-6xl">
              Systems built with technical depth.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#57534e] sm:text-lg">
              Visual AI pipeline editors, predictive maintenance telemetry platforms, full-stack business solutions, and deep learning disease classification.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#d6ccbd] bg-white px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-[#1c1917] shadow-sm transition-all hover:border-[#b91c1c] hover:bg-[#b91c1c] hover:text-white"
          >
            Explore All Projects <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {featuredProjects.map((project, index) => (
            <FeaturedCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-20 border-t border-[#e7e1d5] pt-14 sm:mt-24">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
                Additional Systems &amp; Workflows
              </p>
              <h3 className="mt-2 font-serif text-3xl font-bold text-[#1c1917]">
                Targeted full-stack &amp; automation projects.
              </h3>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#57534e] hover:text-[#b91c1c]"
            >
              Browse Complete Archive <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {additionalEngineeringWork.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="group rounded-[1.75rem] border border-[#e7e1d5] bg-white p-7 shadow-soft-card transition-all hover:-translate-y-1 hover:border-[#b91c1c]/40 hover:shadow-hover-card"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b91c1c]">
                    PROJECT {project.number}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-[#78716c] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#b91c1c]"
                  />
                </div>
                <h4 className="font-serif text-xl font-bold text-[#1c1917]">{project.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-[#57534e]">{project.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2 pt-2 border-t border-[#f0e8db]">
                  {project.techStack.map((technology) => (
                    <span key={technology} className="font-mono text-[11px] font-semibold text-[#78716c]">
                      {technology}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* RECRUITER KEY HIGHLIGHTS BAR */}
        <div className="mt-16 grid overflow-hidden rounded-[2rem] border border-[#e7e1d5] bg-white shadow-soft-card sm:grid-cols-4">
          {featuredProjects[3].keyPoints.slice(0, 4).map((point) => (
            <div
              key={point}
              className="flex items-center gap-3 border-b border-[#f0e8db] px-6 py-5 text-sm font-semibold text-[#44403c] last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
            >
              <CheckCircle2 size={18} className="shrink-0 text-[#b91c1c]" /> {point}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
