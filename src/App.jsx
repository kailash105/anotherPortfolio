import { useEffect, useLayoutEffect, useRef } from "react";
import { Routes, Route, Link, useLocation, useNavigationType } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Resume from "./pages/Resume";
import ProjectDetails from "./pages/ProjectDetails";
import Freelancing from "./pages/Freelancing";
import Footer from "./components/Footer";
import { MotionProvider, useMotionPreference } from "./components/Motion";
import { projects } from "./data/portfolio";

function RouteEffects() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const { reduced } = useMotionPreference();
  const positions = useRef(new Map());
  const lastLocation = useRef(null);
  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => { window.history.scrollRestoration = previous; };
  }, []);
  useLayoutEffect(() => {
    const locationToken = `${location.key}:${location.hash}`;
    if (lastLocation.current === locationToken) return;
    lastLocation.current = locationToken;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { id = ""; }
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
    else window.scrollTo({ top: navigationType === "POP" ? positions.current.get(location.key) || 0 : 0, behavior: "instant" });
  }, [location.key, location.hash, navigationType, reduced]);
  useLayoutEffect(() => {
    const currentKey = location.key;
    const savedPositions = positions.current;
    return () => { savedPositions.set(currentKey, window.scrollY); };
  }, [location.key]);
  useEffect(() => {
    const project = projects.find(item => location.pathname === `/projects/${item.slug}`);
    const titles = { "/": "Kailash Khadarabad | Full-Stack & Applied AI Engineer", "/projects": "Selected Work | Kailash Khadarabad", "/resume": "Résumé | Kailash Khadarabad", "/contact": "Let’s Talk | Kailash Khadarabad", "/freelancing": "Client Engagements | Kailash Khadarabad" };
    const description = project?.summary || "Thoughtful code. Intelligent experiences. Explore Kailash Khadarabad’s work in full-stack engineering, applied AI, and machine learning research.";
    document.title = project ? `${project.title} | Kailash Khadarabad` : titles[location.pathname] || "Page Not Found | Kailash Khadarabad";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  }, [location.pathname]);
  return null;
}
function NotFound() {
  return <main id="main-content" className="section-shell not-found"><span>404.</span><h1>A little off the beaten path.</h1><p>This page doesn’t exist. There’s plenty to explore back home.</p><Link to="/" className="button button-primary">Back to home ↗</Link></main>;
}
function Site() {
  const { pathname } = useLocation();
  const { reduced } = useMotionPreference();
  return <><a className="skip-link" href="#main-content">Skip to content</a><Navbar /><RouteEffects /><Motion.div key={pathname} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : 0.35 }}><Routes><Route path="/" element={<Home />} /><Route path="/projects" element={<Projects />} /><Route path="/projects/:slug" element={<ProjectDetails />} /><Route path="/contact" element={<Contact />} /><Route path="/resume" element={<Resume />} /><Route path="/freelancing" element={<Freelancing />} /><Route path="*" element={<NotFound />} /></Routes></Motion.div><Footer /></>;
}
export default function App() { return <MotionProvider><Site /></MotionProvider>; }
