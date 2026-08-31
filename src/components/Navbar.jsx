import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, FileText } from "lucide-react";

const navigation = [
  { label: "Home", id: "home" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Research", id: "research" },
  { label: "Skills", id: "skills" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#e7e0d3] bg-[#fbf9f5]/90 shadow-sm backdrop-blur-md py-3.5"
          : "bg-transparent py-5"
      }`}
      aria-label="Primary navigation"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link
          to="/#home"
          className="group flex items-center gap-2 font-serif text-2xl font-bold tracking-tight text-[#1c1917]"
        >
          <span>Kailash</span>
          <span className="h-2 w-2 rounded-full bg-[#b91c1c] transition-transform group-hover:scale-125" />
        </Link>

        <div className="hidden items-center gap-6 font-sans text-xs font-semibold uppercase tracking-wider md:flex xl:gap-8">
          {navigation.map((item) => (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              className="text-[#57534e] transition-colors hover:text-[#b91c1c]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/resume"
            className="inline-flex items-center gap-2 rounded-full border border-[#d6ccbd] bg-white px-4 py-2 font-sans text-xs font-bold uppercase tracking-wider text-[#1c1917] shadow-sm transition-all hover:border-[#b91c1c] hover:bg-[#b91c1c] hover:text-white"
          >
            <FileText size={14} /> Resume
          </Link>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="rounded-xl border border-[#e2d8c7] bg-white p-2 text-[#1c1917] md:hidden"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="absolute left-0 top-full w-full space-y-1.5 border-b border-[#e7e0d3] bg-[#fbf9f5] px-6 py-6 shadow-xl md:hidden">
          {navigation.map((item) => (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              onClick={() => setIsOpen(false)}
              className="block rounded-xl px-4 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-[#44403c] transition-colors hover:bg-white hover:text-[#b91c1c]"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              to="/resume"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1c1917] px-4 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#b91c1c]"
            >
              <FileText size={15} /> View Resume
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
