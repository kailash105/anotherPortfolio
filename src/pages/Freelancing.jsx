import React from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { ArrowLeft, ExternalLink, ShieldCheck, Zap, Layers } from "lucide-react";

const freelanceProjects = [
  {
    id: 1,
    title: "Gas Station Management System",
    type: "Enterprise Solution",
    desc: "A comprehensive full-stack platform for real-time inventory tracking, staff management, and operational reporting for gas station networks.",
    icon: <ShieldCheck className="text-[#b91c1c]" size={36} />,
    color: "bg-[#fef2f2]",
    border: "border-[#fee2e2]",
    link: "https://gas-station-app-v2.web.app/",
    metrics: ["+50% Operational Efficiency", "Cloud Scale Architecture", "Secure Role Integration"],
  },
  {
    id: 2,
    title: "TechProjectsHub",
    type: "Web Application",
    desc: "A modern collaborative platform designed for engineers to document workflows, share technical insights, and manage complex projects efficiently.",
    icon: <Zap className="text-[#1e3a8a]" size={36} />,
    color: "bg-[#eff6ff]",
    border: "border-[#dbeafe]",
    link: "https://www.techprojectshub.in",
    metrics: ["Microservices Architecture", "Strategic UX Design", "Automated CI/CD Pipeline"],
  },
];

export default function Freelancing() {
  return (
    <main id="main-content" className="legacy-page relative min-h-screen overflow-hidden bg-[#fbf9f5] px-6 pb-32 pt-32 font-sans text-[#1c1917] md:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/projects"
          className="mb-14 inline-flex items-center gap-2 rounded-full border border-[#d6ccbd] bg-white px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1c1917] shadow-sm transition-all hover:border-[#b91c1c] hover:bg-[#b91c1c] hover:text-white"
        >
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        <header className="mb-20">
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="font-serif text-5xl font-extrabold leading-[0.95] tracking-tight text-[#1c1917] md:text-8xl">
              Freelance <br />
              <span className="text-[#b91c1c]">Engagements.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-xl font-medium leading-relaxed text-[#57534e]">
              Delivering high-impact full-stack software solutions through technical excellence, clean code, and practical architecture.
            </p>
          </Motion.div>
        </header>

        <div className="grid grid-cols-1 gap-10">
          {freelanceProjects.map((project) => (
            <Motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center gap-8 rounded-[2.5rem] border border-[#e7e1d5] bg-white p-8 shadow-soft-card transition-all duration-500 hover:shadow-hover-card md:flex-row md:gap-12 md:p-12"
            >
              <div className={`shrink-0 rounded-[2rem] border p-7 ${project.color} ${project.border}`}>
                {project.icon}
              </div>

              <div className="grow">
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-full border border-[#e2d8c7] bg-[#f8f4ec] px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
                    {project.type}
                  </span>
                </div>
                <h3 className="font-serif text-3xl font-extrabold text-[#1c1917] md:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#57534e]">
                  {project.desc}
                </p>

                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {project.metrics.map((metric, mIndex) => (
                    <span
                      key={mIndex}
                      className="flex items-center gap-2 font-mono text-xs font-semibold text-[#78716c]"
                    >
                      <Layers size={14} className="text-[#b91c1c]" /> {metric}
                    </span>
                  ))}
                </div>

                <div className="mt-8">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#1c1917] px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#b91c1c] hover:shadow-lg"
                  >
                    View Live Deployment <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </Motion.div>
          ))}
        </div>

        {/* CTA BANNER */}
        <div className="mt-32 overflow-hidden rounded-[3rem] border border-[#292524] bg-[#1c1917] p-12 text-center text-white shadow-2xl md:p-20">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.4em] text-[#fca5a5]">
            Engineering Partnership
          </p>
          <h2 className="mt-4 font-serif text-4xl font-extrabold tracking-tight text-white md:text-6xl">
            Let&apos;s build software <br />
            <span className="text-[#fca5a5] italic">that drives real value.</span>
          </h2>
          <div className="mt-10">
            <Link
              to="/#contact"
              className="inline-block rounded-full bg-white px-12 py-4 font-sans text-xs font-bold uppercase tracking-wider text-[#1c1917] shadow-lg transition-all hover:bg-[#b91c1c] hover:text-white"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
