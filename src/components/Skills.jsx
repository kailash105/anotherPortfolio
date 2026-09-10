import { Braces, Server, Database, BrainCircuit, Sparkles, Cloud } from "lucide-react";
import { skillCategories } from "../data/portfolio";
import { Reveal, SectionHeading } from "./Motion";
const icons = [Braces, Server, Database, BrainCircuit, Sparkles, Cloud];
export default function Skills() {
  return <section id="skills" className="toolkit-section"><div className="section-shell section-space"><SectionHeading number="04" label="MY TOOLKIT" title="The right tools." accent="For the real problem."><p>From the first pixel to the last API call. A stack that connects the whole picture.</p></SectionHeading><div className="skills-grid">{skillCategories.map((category, index) => { const Icon = icons[index]; return <Reveal key={category.title} className="skill-card" delay={(index % 3) * 0.06}><div className="skill-card-top"><Icon size={25} strokeWidth={1.4} /><span className="mono">0{index + 1}</span></div><h3>{category.title}</h3><div className="skill-tags">{category.skills.map(skill => <span key={skill}>{skill}</span>)}</div></Reveal>; })}</div></div></section>;
}
