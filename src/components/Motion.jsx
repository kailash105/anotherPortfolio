import { createContext, useContext, useEffect, useState } from "react";
import { motion as Motion, MotionConfig, useReducedMotion } from "framer-motion";

const MotionContext = createContext({ reduced: false, paused: false, toggle: () => {} });
export function MotionProvider({ children }) {
  const systemReduced = useReducedMotion();
  const [paused, setPaused] = useState(() => {
    try { return localStorage.getItem("portfolio-motion") === "paused"; } catch { return false; }
  });
  const reduced = Boolean(systemReduced || paused);
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
    try { localStorage.setItem("portfolio-motion", paused ? "paused" : "full"); } catch { /* Storage is optional. */ }
  }, [reduced, paused]);
  return <MotionContext.Provider value={{ reduced, paused, systemReduced: Boolean(systemReduced), toggle: () => setPaused(value => !value) }}>
    <MotionConfig reducedMotion={reduced ? "always" : "never"}>{children}</MotionConfig>
  </MotionContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export function useMotionPreference() { return useContext(MotionContext); }
export function Reveal({ children, className = "", delay = 0, ...props }) {
  const { reduced } = useMotionPreference();
  return <Motion.div className={className} initial={reduced ? false : { opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }} {...props}>{children}</Motion.div>;
}
export function SectionHeading({ number, label, title, accent, children }) {
  return <Reveal className="section-heading">
    <div><p className="eyebrow"><span>{number} /</span> {label}</p><h2>{title} {accent && <em>{accent}</em>}</h2></div>
    {children && <div className="section-heading-aside">{children}</div>}
  </Reveal>;
}
