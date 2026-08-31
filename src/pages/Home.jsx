import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import FeaturedProjects from "../components/FeaturedProjects";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Research from "../components/Research";
import Credentials from "../components/Credentials";
import Contact from "./Contact";
import Footer from "../components/Footer";

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.querySelector(hash);
    const timeout = window.setTimeout(() => target?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    return () => window.clearTimeout(timeout);
  }, [hash]);

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* 🏁 Hero Section */}
      <Hero />

      {/* 💼 Experience */}
      <Experience />

      {/* 🎞️ Featured Projects */}
      <FeaturedProjects />

      {/* 📚 Research */}
      <Research />

      {/* 💡 Skills */}
      <Skills />

      {/* 👤 About */}
      <About />

      {/* 🏅 Credentials */}
      <Credentials />

      {/* ✉️ Contact Section */}
      <Contact />

      {/* ⚓ Footer */}
      <Footer />
    </main>
  );
}
