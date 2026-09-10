import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search, X } from "lucide-react";
import { motion as Motion } from "framer-motion";
import { projects } from "../data/projects";
import { ProjectCard } from "../components/FeaturedProjects";
import { Reveal, useMotionPreference } from "../components/Motion";
const filters = ["All work", "AI & ML", "Full-stack", "Client work"];
const categories = { "AI & ML": [1, 2, 4, 7], "Full-stack": [1, 3, 5, 6, 7], "Client work": [3, 7] };
export default function Projects() {
  const [filter, setFilter] = useState("All work");
  const [query, setQuery] = useState("");
  const { reduced } = useMotionPreference();
  const visible = projects.filter(project => (filter === "All work" || categories[filter].includes(project.id)) && `${project.title} ${project.desc} ${project.techStack.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <main id="main-content" className="section-shell archive-page"><Reveal className="page-heading"><p className="eyebrow">THE PROJECT ARCHIVE</p><h1>Ideas turned into<br /><em>working things.</em></h1><div className="page-heading-bottom"><p>Full-stack products, intelligent systems, and a few experiments along the way.</p><Link to="/freelancing" className="text-link">Client engagements <ArrowUpRight size={17} /></Link></div></Reveal>
    <div className="project-controls"><div className="project-filters" aria-label="Filter projects">{filters.map(item => <button key={item} type="button" aria-pressed={filter === item} className={filter === item ? "selected" : ""} onClick={() => setFilter(item)}>{item}{item === "All work" && <span>{projects.length}</span>}</button>)}</div><div className="search-field"><Search size={17} /><input type="search" aria-label="Search projects" placeholder="Search projects or tools…" value={query} onChange={event => setQuery(event.target.value)} />{query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={16} /></button>}</div></div>
    <p className="result-count mono" role="status">{visible.length} PROJECT{visible.length === 1 ? "" : "S"}</p>
    <Motion.div key={`${filter}-${query}`} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} className="projects-grid">{visible.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</Motion.div>
    {!visible.length && <div className="empty-state"><Search size={32} /><h2>No projects found.</h2><p>Try a different technology or a broader search.</p><button type="button" className="button button-primary" onClick={() => { setFilter("All work"); setQuery(""); }}>Reset filters <X size={16} /></button></div>}
    <div className="archive-cta"><h2>Have something <em>in mind?</em></h2><Link to="/#contact" className="button button-primary">Let’s build it <ArrowUpRight size={18} /></Link></div>
  </main>;
}
