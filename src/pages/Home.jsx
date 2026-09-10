import { Asterisk } from "lucide-react";
import Hero from "../components/Hero";
import FeaturedProjects from "../components/FeaturedProjects";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Research from "../components/Research";
import Credentials from "../components/Credentials";
import Contact from "./Contact";
export default function Home() {
  const disciplines = ["FULL-STACK ENGINEERING", "APPLIED AI & ML", "THOUGHTFUL INTERFACES", "RESEARCH & CURIOSITY"];
  return <main id="main-content"><Hero /><div className="discipline-strip" aria-label={disciplines.join(", ")}><div className="marquee-track" aria-hidden="true">{[0, 1].map(copy => <div className="marquee-group" key={copy}>{disciplines.map(item => <span key={item}>{item}<Asterisk size={23} /></span>)}</div>)}</div></div><FeaturedProjects /><About /><Experience /><Skills /><Research /><Credentials /><Contact embedded /></main>;
}
