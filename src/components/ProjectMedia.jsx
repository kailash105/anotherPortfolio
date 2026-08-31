import React from "react";
import { Braces } from "lucide-react";

export default function ProjectMedia({ project, className = "" }) {
  if (project.video) {
    return (
      <video
        src={project.video}
        autoPlay
        loop
        muted
        playsInline
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  if (project.img) {
    return (
      <img
        src={project.img}
        alt={`${project.title} project preview`}
        className={`h-full w-full object-cover ${className}`}
        loading="lazy"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${project.visualClass || "from-slate-700 to-slate-950"} ${className}`}
    >
      <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 text-white shadow-2xl backdrop-blur-sm">
        {project.visualLabel ? (
          <span className="font-mono text-3xl font-bold tracking-tighter">{project.visualLabel}</span>
        ) : (
          <Braces size={42} />
        )}
      </div>
    </div>
  );
}
