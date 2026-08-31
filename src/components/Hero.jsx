import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { FileText, Sparkles } from "lucide-react";
import profileImg from "../assets/kailash.jpg";
import AnimatedBackground from "./AnimatedBackground";

const credibility = [
  "SDE I @ VassarDigital.ai",
  "2 Research Publications (IEEE)",
  "AI/ML & GenAI",
  "Full-Stack Engineering",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#fbf9f5] px-4 pt-28 pb-16 font-sans text-[#1c1917] lg:py-32"
    >
      <AnimatedBackground />

      <div className="container relative z-10 mx-auto max-w-7xl px-2 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2.5rem] border border-[#e7e1d5] bg-white p-7 shadow-[0_20px_50px_-15px_rgba(28,25,23,0.07)] sm:p-12 lg:p-16"
        >
          {/* Decorative Subtle Background Pattern */}
          <div className="pointer-events-none absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(#e5dec9_1px,transparent_1px)] [background-size:24px_24px] opacity-35" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN - EXECUTIVE TEXT & CALL TO ACTIONS */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="order-2 flex flex-col justify-center space-y-6 lg:order-1 lg:col-span-7 sm:space-y-7"
            >
              {/* STATUS BADGE */}
              <div className="inline-flex self-start overflow-hidden rounded-full border border-[#e2d8c7] bg-[#f8f4ec] px-4 py-2 shadow-sm">
                <span className="mr-3 relative flex h-2.5 w-2.5 items-center justify-center self-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b91c1c]">
                  Software Development Engineer I
                </span>
              </div>

              {/* HEADLINE */}
              <div className="space-y-3">
                <h1 className="font-serif text-4xl font-extrabold leading-[1.12] tracking-tight text-[#1c1917] sm:text-5xl md:text-6xl xl:text-7xl">
                  Hi, I&apos;m <br className="hidden sm:block" />
                  <span className="text-[#b91c1c]">Kailash Khadarabad</span>{" "}
                  <span className="inline-block origin-[70%_70%] animate-[wave_2s_ease-in-out_infinite]">
                    👋
                  </span>
                </h1>
                <p className="font-serif text-xl font-semibold text-[#57534e] sm:text-2xl xl:text-3xl">
                  Engineering production software &amp; intelligent systems.
                </p>
              </div>

              {/* BIO SUMMARY */}
              <p className="max-w-2xl text-base leading-relaxed text-[#57534e] sm:text-lg">
                Full-Stack &amp; AI Engineer with production engineering experience at VassarDigital.ai. Specialized in building enterprise Angular/React web applications, RESTful microservices, and applied AI/ML systems.
              </p>

              {/* HIGHLIGHT CHIPS */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {credibility.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e1d5] bg-[#f8f4ec] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#44403c]"
                  >
                    <Sparkles size={12} className="text-[#b91c1c]" />
                    {item}
                  </span>
                ))}
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col gap-3.5 pt-3 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href="#projects"
                  className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-[#1c1917] px-8 py-4 font-sans text-sm font-bold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:bg-[#b91c1c] hover:shadow-lg sm:w-auto"
                >
                  Explore Work{" "}
                  <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="/resume"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#d6ccbd] bg-[#fbf9f5] px-8 py-4 font-sans text-sm font-bold uppercase tracking-wider text-[#1c1917] shadow-sm transition-all duration-300 hover:border-[#b91c1c] hover:bg-white hover:text-[#b91c1c] sm:w-auto"
                >
                  <FileText size={17} /> View Resume
                </a>
              </div>

              {/* SOCIAL LINKS */}
              <div className="flex items-center gap-3 pt-2">
                {[
                  { icon: FaEnvelope, link: "mailto:kailashkbc2@gmail.com", label: "Email" },
                  { icon: FaGithub, link: "https://github.com/kailash105", label: "GitHub" },
                  { icon: FaLinkedin, link: "https://www.linkedin.com/in/khadarabad-kailash/", label: "LinkedIn" },
                ].map(({ icon: Icon, link, label }) => (
                  <a
                    key={label}
                    href={link}
                    aria-label={label}
                    target={label === "Email" ? undefined : "_blank"}
                    rel={label === "Email" ? undefined : "noopener noreferrer"}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e2d8c7] bg-[#fbf9f5] text-[#57534e] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b91c1c] hover:bg-[#b91c1c] hover:text-white"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* RIGHT COLUMN - PROFESSIONAL PORTRAIT & FLOATING BADGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
              className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
            >
              <div className="relative w-full max-w-[290px] sm:max-w-[340px] xl:max-w-[390px]">
                {/* Decorative border backdrop */}
                <div className="absolute -inset-2 rotate-2 rounded-[2.25rem] bg-[#f0e7d8] border border-[#e0d5c1] shadow-sm" />

                <div className="group relative z-10 overflow-hidden rounded-[2rem] border border-[#e7e1d5] bg-white p-3 shadow-xl">
                  <div className="relative overflow-hidden rounded-[1.5rem]">
                    <img
                      src={profileImg}
                      alt="Kailash Khadarabad, Software Development Engineer"
                      className="aspect-[4/5] w-full rounded-[1.5rem] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* FLOATING RECRUITER BADGE */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="absolute -bottom-4 -left-4 z-20 flex items-center gap-3 rounded-2xl border border-[#e7e1d5] bg-white p-4 shadow-xl sm:-left-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#b91c1c] text-white shadow-sm font-bold text-lg">
                    💻
                  </div>
                  <div className="flex flex-col">
                    <span className="font-serif text-sm font-bold text-[#1c1917]">
                      SDE I @ VassarDigital.ai
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b91c1c]">
                      Full-Stack &amp; Applied AI/ML
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
