import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { credentials } from "../data/portfolio";
import { Reveal } from "./Motion";
export default function Credentials() {
  return <section id="credentials" className="section-shell credentials-section"><Reveal className="credentials-heading"><p className="eyebrow"><BadgeCheck size={17} /> ALWAYS A STUDENT</p><h2>Learning that goes <em>into the work.</em></h2></Reveal><div className="credentials-grid">{credentials.map((credential, index) => <Reveal key={credential.title} delay={index * 0.06}><a className="credential-card" href={credential.link} target="_blank" rel="noopener noreferrer"><div><span className={`credential-brand brand-${index}`}>{["IBM", "ORACLE", "Google Cloud", "GitHub"][index]}</span><ArrowUpRight size={17} /></div><h3>{credential.title}</h3><span className="mono">VERIFIED CREDENTIAL {credential.year && `· ${credential.year}`}</span></a></Reveal>)}</div></section>;
}
