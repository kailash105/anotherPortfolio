import React from "react";
import { motion } from "framer-motion";
import { skillCategories } from "../data/portfolio";

const categoryAccents = [
  "bg-[#b91c1c]", // Terracotta Crimson for Frontend Engineering
  "bg-[#1e3a8a]", // Cobalt Navy for Backend Development
  "bg-[#059669]", // Emerald Teal for Databases & Data Pipelines
  "bg-[#7c3aed]", // Violet for Applied AI & ML Systems
  "bg-[#d97706]", // Warm Amber for Booming AI Tools & GenAI
  "bg-[#475569]", // Slate Gray for Cloud & DevOps (Minimal)
];

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-[#fbf9f5] px-6 py-24 font-sans text-[#1c1917] sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-3xl sm:mb-16"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#b91c1c]" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
              Technical Toolkit &amp; Ecosystem
            </span>
          </div>
          <h2 className="font-serif text-4xl font-extrabold tracking-tight text-[#1c1917] sm:text-5xl md:text-6xl">
            Full-stack engineering &amp; GenAI tools.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#57534e] sm:text-lg">
            A production-tested tech stack spanning modern frontend frameworks, backend microservices, database pipelines, applied AI/ML systems, and booming GenAI ecosystem tools.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className={`rounded-[2rem] border p-7 shadow-soft-card transition-all duration-300 hover:-translate-y-1 hover:shadow-hover-card sm:p-8 ${
                category.title.includes("Booming AI Tools")
                  ? "border-[#fcd34d] bg-[#fffdf5] hover:border-[#d97706]"
                  : "border-[#e7e1d5] bg-white hover:border-[#b91c1c]/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-2.5 w-8 shrink-0 rounded-full ${
                    categoryAccents[index % categoryAccents.length]
                  }`}
                />
                <h3 className="font-serif text-xl font-bold text-[#1c1917]">
                  {category.title}
                </h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                      category.title.includes("Booming AI Tools")
                        ? "border-[#fde68a] bg-[#fef3c7] text-[#92400e] hover:bg-[#d97706] hover:text-white"
                        : "border-[#e7e1d5] bg-[#f8f4ec] text-[#44403c] hover:border-[#b91c1c] hover:bg-[#b91c1c] hover:text-white"
                    }`}
                  >
                    {skill}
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
