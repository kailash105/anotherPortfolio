import { ArrowUpRight, FileText } from "lucide-react";
import { researchPublications } from "../data/portfolio";
import { Reveal, SectionHeading } from "./Motion";
export default function Research() {
  return <section id="research" className="section-shell section-space"><SectionHeading number="06" label="BEYOND THE BUILD" title="Ideas, investigated." accent="Research, published."><p>Exploring how machine learning can make digital systems more secure.</p></SectionHeading><div className="research-grid">{researchPublications.map((publication, index) => <Reveal key={publication.title} delay={index * 0.1}><a className="research-card" href={publication.link} target="_blank" rel="noopener noreferrer"><div className="research-card-top"><FileText size={24} strokeWidth={1.4} /><span className="mono">{publication.conference} <span>↗</span></span></div><h3>{publication.title}</h3><p>{publication.summary}</p><div className="project-tags">{publication.domains.map(domain => <span key={domain}>{domain}</span>)}</div><div className="research-link">Read on IEEE Xplore <ArrowUpRight size={20} /></div></a></Reveal>)}</div></section>;
}
