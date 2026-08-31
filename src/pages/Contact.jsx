import React, { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import { motion } from "framer-motion";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyF92v8IY_xu2HAr3Wve8zNm9x5B61gRhpaUgNY0jmUfd4fsAeoplpFMkCxkusvTQU/exec";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="contact"
      className="relative flex min-h-screen items-center justify-center bg-[#f5f0e6] px-6 py-20 font-sans text-[#1c1917] sm:py-32"
    >
      <div className="relative z-10 w-full max-w-6xl">
        <div className="grid gap-10 rounded-[2.5rem] border border-[#e7e1d5] bg-white p-8 shadow-[0_20px_50px_-15px_rgba(28,25,23,0.08)] sm:p-12 md:grid-cols-12 md:gap-12 md:p-16">
          {/* Left Column - Contact Form */}
          <div className="md:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#b91c1c]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#b91c1c]">
                Get In Touch
              </span>
            </div>

            <motion.h2
              className="font-serif text-4xl font-extrabold leading-tight tracking-tight text-[#1c1917] sm:text-5xl"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Let&apos;s build something <br />
              <span className="text-[#b91c1c] italic">intelligent together.</span>
            </motion.h2>

            <p className="mt-4 mb-8 text-sm leading-relaxed text-[#57534e] sm:text-base">
              Interested in full-time SDE roles, AI/ML engineering, or technical collaboration? Send a message and I&apos;ll get back to you promptly.
            </p>

            {/* Hidden iframe for form submission */}
            <iframe
              name="hidden_iframe"
              style={{ display: "none" }}
              onLoad={() => setSubmitted(true)}
              title="hidden_iframe"
            />

            <form
              action={SCRIPT_URL}
              method="POST"
              target="hidden_iframe"
              onSubmit={() => setSubmitted(false)}
              className="space-y-4"
            >
              <div>
                <label className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-[#57534e]">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Alex Morgan"
                  required
                  className="w-full rounded-xl border border-[#e2d8c7] bg-[#fbf9f5] px-4 py-3 font-sans text-sm text-[#1c1917] placeholder-[#a8a29e] transition-all focus:border-[#b91c1c] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-[#57534e]">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="e.g. alex@company.com"
                  required
                  className="w-full rounded-xl border border-[#e2d8c7] bg-[#fbf9f5] px-4 py-3 font-sans text-sm text-[#1c1917] placeholder-[#a8a29e] transition-all focus:border-[#b91c1c] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-[#57534e]">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell me about the role, project, or opportunity..."
                  required
                  className="w-full rounded-xl border border-[#e2d8c7] bg-[#fbf9f5] px-4 py-3 font-sans text-sm text-[#1c1917] placeholder-[#a8a29e] transition-all focus:border-[#b91c1c] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1c1917] px-8 py-4 font-sans text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#b91c1c] hover:shadow-lg sm:w-auto"
              >
                <Send size={15} /> Send Message
              </button>

              {submitted && (
                <p className="mt-4 rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3 font-mono text-xs font-semibold text-[#166534]">
                  ✨ Thank you! Your message has been sent successfully.
                </p>
              )}
            </form>
          </div>

          {/* Right Column - Contact Details */}
          <div className="flex flex-col justify-between border-t border-[#f0e8db] pt-10 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-10">
            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#1c1917]">
                  Direct Contact
                </h3>
                <div className="mt-4 space-y-3 font-sans text-sm text-[#57534e]">
                  <p className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#fee2e2] bg-[#fef2f2] text-[#b91c1c]">
                      <Mail size={16} />
                    </span>
                    <a
                      href="mailto:kailashkbc2@gmail.com"
                      className="font-semibold text-[#1c1917] transition-colors hover:text-[#b91c1c]"
                    >
                      kailashkbc2@gmail.com
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#fee2e2] bg-[#fef2f2] text-[#b91c1c]">
                      <Phone size={16} />
                    </span>
                    <span className="font-semibold text-[#1c1917]">
                      +91 79954 38218
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#fee2e2] bg-[#fef2f2] text-[#b91c1c]">
                      <MapPin size={16} />
                    </span>
                    <span className="font-semibold text-[#1c1917]">
                      Hyderabad, Telangana, India
                    </span>
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-[#1c1917]">
                  Professional Networks
                </h3>
                <div className="mt-4 flex items-center gap-3">
                  <a
                    href="https://www.linkedin.com/in/khadarabad-kailash/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d5] bg-[#fbf9f5] text-[#1c1917] transition-all hover:border-[#b91c1c] hover:bg-[#b91c1c] hover:text-white"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href="https://github.com/kailash105"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e1d5] bg-[#fbf9f5] text-[#1c1917] transition-all hover:border-[#b91c1c] hover:bg-[#b91c1c] hover:text-white"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-[#f0e8db] pt-6 font-mono text-xs text-[#78716c]">
              <p>Designed &amp; Built by</p>
              <p className="font-serif text-sm font-bold text-[#1c1917]">
                Kailash Khadarabad
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
