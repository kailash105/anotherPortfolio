import { Asterisk } from "lucide-react";
import Hero from "../components/Hero";
import FeaturedProjects from "../components/FeaturedProjects";
import AIEngineering from "../components/AIEngineering";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Research from "../components/Research";
import Credentials from "../components/Credentials";
import FAQ from "../components/FAQ";
import Contact from "./Contact";
export default function Home() {
  const disciplines = ["AI ENGINEERING", "LLM APPS & AGENTS", "RAG & SEMANTIC SEARCH", "COMPUTER VISION", "FULL-STACK ENGINEERING", "ML RESEARCH"];
  return <main id="main-content"><Hero /><div className="discipline-strip" aria-label={disciplines.join(", ")}><div className="marquee-track" aria-hidden="true">{[0, 1].map(copy => <div className="marquee-group" key={copy}>{disciplines.map(item => <span key={item}>{item}<Asterisk size={23} /></span>)}</div>)}</div></div><FeaturedProjects /><AIEngineering /><About /><Experience /><Skills /><Research /><Credentials /><FAQ /><Contact embedded /></main>;
}
