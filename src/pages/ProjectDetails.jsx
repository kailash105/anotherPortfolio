import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github } from "lucide-react";
import { projects } from "../data/projects";
import ProjectMedia from "../components/ProjectMedia";
import { Reveal } from "../components/Motion";
export default function ProjectDetails() {
  const { slug } = useParams();
  const index = projects.findIndex(item => item.slug === slug);
  const project = projects[index];
  if (!project) return <main id="main-content" className="section-shell not-found"><span>404.</span><h1>This project is off the map.</h1><p>Explore the archive to find something worth a closer look.</p><Link to="/projects" className="button button-primary"><ArrowLeft size={17} /> Back to projects</Link></main>;
  const next = projects[(index + 1) % projects.length];
  return <main id="main-content" className="section-shell detail-page"><Link to="/projects" className="detail-back"><ArrowLeft size={15} /> Back to all work</Link><Reveal className="detail-heading"><p className="eyebrow"><span>PROJECT {project.number} /</span> {project.category}</p><h1>{project.title}</h1><p>{project.summary}</p><div className="detail-actions">{project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer" className="button button-primary"><Github size={17} /> View source <ArrowUpRight size={17} /></a>}<Link to="/#contact" className="button button-outline">Discuss a similar project <ArrowUpRight size={17} /></Link></div></Reveal><Reveal className={`detail-media project-cover-${project.slug}`}><ProjectMedia project={project} controls /></Reveal><div className="detail-content"><Reveal><article><span className="eyebrow">THE THINKING BEHIND THE BUILD</span><h2>Engineering overview</h2><p>{project.overview || project.desc}</p><ul>{project.keyPoints.map(point => <li key={point}><Check size={16} />{point}</li>)}</ul></article></Reveal><Reveal delay={0.1}><aside><p className="eyebrow">BUILT WITH</p><div className="project-tags">{project.techStack.map(technology => <span key={technology}>{technology}</span>)}</div><dl><dt>DISCIPLINE</dt><dd>{project.category}</dd><dt>TIMELINE / TYPE</dt><dd>{project.duration}</dd></dl></aside></Reveal></div><Link to={`/projects/${next.slug}`} className="next-project"><div><p className="eyebrow">KEEP EXPLORING</p><h2>{next.title}</h2></div><ArrowRight size={35} strokeWidth={1.2} /></Link></main>;
}
