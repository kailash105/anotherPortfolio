import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-[#292524] bg-[#1c1917] py-10 font-sans text-[#a8a29e]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="font-mono text-xs font-semibold">
          © {new Date().getFullYear()} Kailash Khadarabad — Software Development Engineer
        </p>
        <div className="flex items-center space-x-5">
          <a
            href="mailto:kailashkbc2@gmail.com"
            aria-label="Email"
            className="transition-colors hover:text-[#fca5a5]"
          >
            <FaEnvelope size={18} />
          </a>
          <a
            href="https://github.com/kailash105"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-[#fca5a5]"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/khadarabad-kailash/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-[#fca5a5]"
          >
            <FaLinkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
