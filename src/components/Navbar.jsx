import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion as Motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useMotionPreference } from "./Motion";
const navigation = [{ label: "Work", id: "projects" }, { label: "AI", id: "ai" }, { label: "About", id: "about" }, { label: "Experience", id: "experience" }, { label: "Research", id: "research" }];
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("");
  const location = useLocation();
  const menuButton = useRef(null);
  const menu = useRef(null);
  const { reduced } = useMotionPreference();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  useEffect(() => {
    if (location.pathname !== "/") return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-15% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector("a")?.focus();
    function handleKey(event) {
      if (event.key === "Escape") { setIsOpen(false); menuButton.current?.focus(); }
      if (event.key === "Tab") {
        const links = menu.current?.querySelectorAll("a");
        if (!links?.length) return;
        if (event.shiftKey && (document.activeElement === menuButton.current || document.activeElement === links[0])) { event.preventDefault(); (document.activeElement === links[0] ? menuButton.current : links[links.length - 1])?.focus(); }
        else if (!event.shiftKey && document.activeElement === links[links.length - 1]) { event.preventDefault(); menuButton.current?.focus(); }
      }
    }
    function handleResize() { if (window.innerWidth > 900) setIsOpen(false); }
    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", handleKey); window.removeEventListener("resize", handleResize); };
  }, [isOpen]);
  return <header className="site-header">
    <Motion.div className="reading-progress" style={{ scaleX: reduced ? scrollYProgress : progress }} />
    <nav className="nav-inner section-shell" aria-label="Primary navigation">
      <Link to="/" className="wordmark" aria-label="Kailash, home" onClick={() => setIsOpen(false)}>kailash<span className="wordmark-dot">.</span><span className="wordmark-caption">AI ENGINEER</span></Link>
      <div className="desktop-nav">{navigation.map(item => <Link key={item.id} to={`/#${item.id}`} className={(location.pathname === "/" && active === item.id) || (item.id === "projects" && location.pathname.startsWith("/projects")) ? "active" : ""}>{item.label}</Link>)}<Link to="/resume" className={location.pathname === "/resume" ? "active" : ""}>Résumé</Link></div>
      <Link to="/#contact" className="nav-contact">Let’s talk <ArrowUpRight size={16} /></Link>
      <button ref={menuButton} className="menu-toggle" type="button" aria-label={isOpen ? "Close navigation" : "Open navigation"} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen(value => !value)}>{isOpen ? <X /> : <Menu />}</button>
    </nav>
    <AnimatePresence>{isOpen && <Motion.div ref={menu} id="mobile-navigation" className="mobile-navigation" initial={{ opacity: 0, y: reduced ? 0 : -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -12 }} transition={{ duration: reduced ? 0 : 0.2 }}>
      {[...navigation, { label: "Résumé", route: "/resume" }, { label: "Let’s talk", id: "contact" }].map((item, index) => <Link key={item.label} to={item.route || `/#${item.id}`} onClick={() => setIsOpen(false)}><span className="mono">0{index + 1}</span>{item.label}<ArrowUpRight size={24} /></Link>)}<p className="mono">Based in Hyderabad. Building AI for the web.</p>
    </Motion.div>}</AnimatePresence>
  </header>;
}
