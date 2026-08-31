import React from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
  FaRocket
} from "react-icons/fa6";

export default function About() {
  const roles = [
    "Software Development Engineer",
    "Full-Stack Engineering",
    "Applied AI/ML",
    "CS Research",
  ];

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-[#f5f0e6] py-24 font-sans text-[#1c1917] sm:py-32"
    >
      <div className="container relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: IMAGE & BADGE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative flex w-full justify-center lg:col-span-5"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[350px] xl:max-w-[400px]">
              <div className="absolute -inset-3 rotate-2 rounded-[2.5rem] bg-[#e9e1d3] border border-[#d6ccbd]" />

              <div className="relative z-10 overflow-hidden rounded-[2rem] border border-[#e7e1d5] bg-white p-3 shadow-xl">
                <img
                  src="/KailashKK.png"
                  alt="Kailash Khadarabad"
                  className="w-full rounded-[1.5rem] object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute -bottom-5 -left-5 z-20 flex items-center gap-3.5 rounded-2xl border border-[#e7e1d5] bg-white p-4 shadow-xl sm:-left-8"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#b91c1c] text-white shadow-sm">
                  <FaRocket size={18} />
                </div>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b91c1c]">
                    Current Role
                  </p>
                  <p className="font-serif text-sm font-bold text-[#1c1917]">
                    SDE I @ VassarDigital.ai
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: EXECUTIVE SUMMARY & DETAILS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="flex flex-col justify-center space-y-6 lg:col-span-7 sm:space-y-8"
          >
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-[#b91c1c]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
                About Me
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-4xl font-extrabold leading-tight tracking-tight text-[#1c1917] sm:text-5xl lg:text-5xl xl:text-6xl">
                Engineering software &amp; <br className="hidden xl:block" />
                <span className="text-[#b91c1c]">intelligent systems.</span>
              </h2>

              {/* Role Chips */}
              <div className="flex flex-wrap gap-2 pt-2">
                {roles.map((role, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-[#e7e1d5] bg-white px-4 py-2 font-mono text-xs font-semibold text-[#44403c] shadow-sm transition-all hover:border-[#b91c1c] hover:text-[#b91c1c]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 font-sans text-base leading-relaxed text-[#57534e] sm:text-lg">
              <p>
                I am a <strong className="font-semibold text-[#1c1917]">Software Development Engineer</strong> with hands-on experience across frontend, backend, microservices, and full-stack systems. Alongside production engineering at VassarDigital.ai, I conduct computer science research in applied AI, cybersecurity, and hardware Trojan detection.
              </p>
              <p>
                I focus on building production-ready web applications (Angular, React, Node.js, FastAPI) while exploring practical ways machine learning, computer vision, and GenAI can solve high-impact industry problems.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
              <a
                href="/resume"
                className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-[#1c1917] px-8 py-4 font-sans text-sm font-bold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:bg-[#b91c1c] hover:shadow-lg sm:w-auto"
              >
                <span>View Full Resume</span>
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>

              <div className="flex items-center gap-3">
                {[
                  { icon: FaLinkedin, link: "https://www.linkedin.com/in/khadarabad-kailash/", label: "LinkedIn" },
                  { icon: FaGithub, link: "https://github.com/kailash105", label: "GitHub" },
                  { icon: FaEnvelope, link: "mailto:kailashkbc2@gmail.com", label: "Email" },
                ].map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.link}
                      aria-label={social.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#e7e1d5] bg-white text-[#57534e] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b91c1c] hover:bg-[#b91c1c] hover:text-white"
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
