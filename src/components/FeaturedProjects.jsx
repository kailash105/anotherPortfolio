import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProjects } from "../data/portfolio";
import ProjectMedia from "./ProjectMedia";
import { Reveal, SectionHeading } from "./Motion";
export function ProjectCard({ project, index = 0 }) {
  return <Reveal className="project-card" delay={(index % 2) * 0.1}>
    <Link to={`/projects/${project.slug}`} className={`project-cover project-cover-${project.slug}`} aria-label={`Explore ${project.title}`}>
      <span className="project-number mono">{project.number} / PROJECT</span><ProjectMedia project={project} /><span className="project-open"><ArrowUpRight size={24} /></span>
    </Link>
    <div className="project-info"><div className="project-title-row"><h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3><ArrowUpRight size={20} /></div><p>{project.desc}</p><div className="project-tags">{project.techStack.slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}{project.slug === "uptimeguard-ai" && <span className="concept-tag">Concept</span>}</div></div>
  </Reveal>;
}
export default function FeaturedProjects() {
  return <section id="projects" className="section-shell section-space">
    <SectionHeading number="01" label="SELECTED WORK" title="Built with purpose." accent="Made to work."><p>A selection of systems, experiments, and ideas brought to life.</p><Link to="/projects" className="text-link">All projects <ArrowRight size={17} /></Link></SectionHeading>
    <div className="projects-grid">{featuredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
  </section>;
}
