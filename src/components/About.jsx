import { ArrowUpRight, Asterisk, Braces } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./Motion";
export default function About() {
  return <section id="about" className="about-section"><div className="section-shell section-space">
    <Reveal className="about-grid"><div><p className="eyebrow"><span>03 /</span> A LITTLE ABOUT ME</p><h2>Curious by nature.<br />Engineer <em>by choice.</em></h2><Asterisk size={108} strokeWidth={1} className="about-asterisk" aria-hidden="true" /></div>
      <div className="about-copy"><span className="about-code mono"><Braces size={17} /> THERE’S A PERSON BEHIND EVERY COMMIT.</span><p>I’m Kailash, a software engineer who enjoys connecting the dots between <strong>good design, reliable systems, and intelligent technology.</strong></p><p>At VassarDigital.ai, I build production applications with Angular and TypeScript. Beyond the day job I work as an AI engineer — LLM apps, RAG and computer vision — ship full-stack products, and publish research on machine learning for security.</p><p>My approach is simple: understand the problem, make thoughtful decisions, and keep improving what ships.</p><Link to="/resume" className="text-link">More about my background <ArrowUpRight size={18} /></Link></div>
    </Reveal>
    <Reveal className="stats-strip"><div><strong>5<span>+</span></strong><span>Full-stack applications delivered</span></div><div><strong>2</strong><span>IEEE research publications</span></div><div><strong>95<span>%</span></strong><span>Agro-AURA test accuracy</span></div><div><strong>15<span>k+</span></strong><span>Images used in ML training</span></div></Reveal>
  </div></section>;
}
