import { ArrowUpRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { experience } from "../data/portfolio";
import { Reveal, SectionHeading } from "./Motion";
export default function Experience() {
  return <section id="experience" className="section-shell section-space experience-section">
    <SectionHeading number="03" label="THE JOURNEY" title="Always learning." accent="Always building."><Link to="/resume" className="text-link">The full résumé <ArrowUpRight size={17} /></Link></SectionHeading>
    <div className="experience-list">{experience.map((item, index) => <Reveal key={item.role} delay={index * 0.07}><details className="experience-item" open={index === 0 ? true : undefined}><summary><span className="experience-date mono">{item.period}</span><div className="experience-role"><h3>{item.role}</h3><span>{item.company}{index === 0 && <span className="current-label">CURRENT</span>}</span></div><span className="expand-icon"><Plus size={21} /></span></summary><div className="experience-content"><p>{item.summary}</p><ul>{item.highlights.map(point => <li key={point}>{point}</li>)}</ul><div className="project-tags">{item.technologies.map(tech => <span key={tech}>{tech}</span>)}</div></div></details></Reveal>)}</div>
  </section>;
}
