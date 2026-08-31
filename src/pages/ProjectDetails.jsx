import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github } from "lucide-react";
import { projects } from "../data/projects";
import ProjectMedia from "../components/ProjectMedia";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#fbf9f5] px-6 font-sans text-[#1c1917]">
        <h1 className="font-serif text-4xl font-bold text-[#1c1917]">Project not found.</h1>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#b91c1c] hover:underline"
        >
          <ArrowLeft size={16} /> Back to projects
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fbf9f5] font-sans text-[#1c1917]">
      <section className="relative isolate flex min-h-[580px] items-end overflow-hidden px-6 pb-16 pt-32 text-white sm:pb-20">
        <ProjectMedia project={project} className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1c1917] via-[#1c1917]/85 to-[#1c1917]/40" />
        <div className="mx-auto w-full max-w-7xl">
          <Link
            to="/projects"
            className="mb-10 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#fca5a5] transition-colors hover:text-white"
          >
            <ArrowLeft size={16} /> All Projects
          </Link>
          <div className="max-w-4xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#fca5a5]">
              Project {project.number} · {project.category}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-extrabold leading-tight text-white sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#e7e5e4] sm:text-xl">
              {project.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-[#1c1917] shadow-md transition-all hover:bg-[#b91c1c] hover:text-white"
                >
                  <Github size={17} /> View Code on GitHub <ArrowUpRight size={15} />
                </a>
              )}
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-white hover:text-[#1c1917]"
              >
                Discuss Similar System <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-28">
        <article className="rounded-[2.25rem] border border-[#e7e1d5] bg-white p-8 shadow-soft-card sm:p-12">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
            System Architecture
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#1c1917] sm:text-4xl">
            Engineering Overview
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#57534e] sm:text-lg">
            {project.overview || project.desc}
          </p>

          <div className="mt-12 border-t border-[#f0e8db] pt-10">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
              Key Highlights &amp; Features
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.keyPoints.map((point) => (
                <li key={point} className="flex gap-3 text-sm font-medium leading-relaxed text-[#44403c]">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#b91c1c]" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </article>

        <aside className="h-fit rounded-[2.25rem] border border-[#e7e1d5] bg-white p-8 shadow-soft-card sm:p-10">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
            Technology Stack
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {project.techStack.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-[#e7e1d5] bg-[#f8f4ec] px-4 py-2 font-mono text-xs font-semibold text-[#44403c]"
              >
                {technology}
              </span>
            ))}
          </div>
          <dl className="mt-10 space-y-5 border-t border-[#f0e8db] pt-8 text-sm">
            <div>
              <dt className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#78716c]">
                Category
              </dt>
              <dd className="mt-1.5 font-serif text-lg font-bold text-[#1c1917]">{project.category}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#78716c]">
                Timeline / Type
              </dt>
              <dd className="mt-1.5 font-serif text-lg font-bold text-[#1c1917]">{project.duration}</dd>
            </div>
          </dl>
        </aside>
      </section>
    </main>
  );
}
