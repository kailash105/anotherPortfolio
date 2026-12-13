import { ArrowDown, ArrowUpRight, ArrowRight, Asterisk, Github, Linkedin, Code2, MapPin } from "lucide-react";
import { motion as Motion, useMotionValue, useSpring } from "framer-motion";
import { Reveal, useMotionPreference } from "./Motion";
import profileImg from "../assets/kailash.jpg";

export default function Hero() {
  const { reduced } = useMotionPreference();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 110, damping: 22 });
  const rotateY = useSpring(y, { stiffness: 110, damping: 22 });
  function tilt(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((0.5 - (event.clientY - rect.top) / rect.height) * 6);
    y.set(((event.clientX - rect.left) / rect.width - 0.5) * 6);
  }
  return <section id="home" className="hero section-shell">
    <div className="hero-topline"><span className="eyebrow">AI Engineer · LLMs · RAG · Full-stack</span><span className="location-label"><MapPin size={13} /> Hyderabad, India</span></div>
    <div className="hero-grid">
      <div className="hero-copy">
        <Reveal><p className="hero-intro"><span className="status-dot" /> Hi, I’m Kailash Khadarabad — AI Engineer.</p></Reveal>
        <h1><span className="sr-only">Kailash Khadarabad, AI Engineer: </span>
          {["Thoughtful", "code. Intelligent", "experiences."].map((line, index) => <span className="headline-line" key={line} aria-hidden="true"><Motion.span
            initial={reduced ? false : { y: "110%", rotate: 3 }} animate={{ y: 0, rotate: 0 }}
            transition={{ duration: reduced ? 0 : 0.85, delay: index * 0.12 + 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={index === 2 ? "accent-serif" : ""}>{line}</Motion.span></span>)}<span className="sr-only">Thoughtful code. Intelligent experiences.</span>
        </h1>
        <Reveal delay={0.35}><p className="hero-description">I build AI products that hold up in production —<br className="desktop-break" /> LLM apps, RAG pipelines and ML models, wrapped in<br className="desktop-break" /> fast, thoughtful full-stack software.</p>
          <div className="hero-actions"><a href="#projects" className="button button-primary">Explore my work <ArrowUpRight size={19} /></a><a href="#ai" className="text-link">What I build with AI <ArrowRight size={17} /></a></div>
          <ul className="hero-proof" aria-label="Highlights"><li><strong>2</strong> IEEE papers</li><li><strong>95%</strong> CV model accuracy</li><li><strong>5+</strong> apps shipped</li></ul>
        </Reveal>
        <Reveal delay={0.5} className="hero-socials"><a href="https://github.com/kailash105" target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={12} /></a><a href="https://www.linkedin.com/in/khadarabad-kailash/" target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} /></a><span className="hero-social-rule" /><span className="mono">A little curiosity. A lot of code.</span></Reveal>
      </div>
      <Reveal delay={0.2} className="hero-visual">
        <div className="portrait-orbit" aria-hidden="true" /><Asterisk className="hero-asterisk" size={94} strokeWidth={1.2} aria-hidden="true" />
        <Motion.div className="portrait-card" style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY }} onPointerMove={tilt} onPointerLeave={() => { x.set(0); y.set(0); }}>
          <div className="portrait-top"><span className="mono">THE HUMAN BEHIND THE CODE</span><span className="portrait-cross" aria-hidden="true">+</span></div>
          <div className="portrait-photo"><img src={profileImg} alt="Kailash Khadarabad, AI Engineer, outdoors in Hyderabad" width="1440" height="1440" fetchPriority="high" /><span className="photo-index mono">01 — HELLO, WORLD.</span></div>
          <div className="portrait-caption"><div><strong>Kailash Khadarabad<span>↗</span></strong><span>AI Engineer · Full-stack</span></div><ArrowUpRight size={27} strokeWidth={1.4} /></div>
        </Motion.div>
        <div className="floating-note"><span className="note-icon"><Code2 size={20} /></span><div><span className="mono">CURRENTLY BUILDING AT</span><strong>VassarDigital.ai <span className="status-dot" /></strong></div></div>
        <span className="visual-side-label mono">CRAFT + LOGIC + CURIOSITY</span>
      </Reveal>
    </div>
    <div className="hero-bottom"><a href="#projects" className="scroll-link"><span><ArrowDown size={16} /></span> Scroll to discover</a><span className="mono">FROM MODEL TO INTERFACE. AND EVERYTHING IN BETWEEN.</span><span className="edition-label mono">PORTFOLIO — {new Date().getFullYear()}</span></div>
  </section>;
}
