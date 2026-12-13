import { Plus } from "lucide-react";
import { faqs } from "../data/portfolio";
import { Reveal, SectionHeading } from "./Motion";

export default function FAQ() {
  return <section id="faq" className="section-shell section-space faq-section" aria-labelledby="faq-heading">
    <SectionHeading number="07" label="GOOD QUESTIONS" title={<span id="faq-heading">The quick answers.</span>} accent="Before you ask."><p>The things people usually want to know about my AI engineering work.</p></SectionHeading>
    <div className="faq-list">{faqs.map((item, index) => <Reveal key={item.q} delay={index * 0.04}><details className="faq-item" open={index === 0 ? true : undefined}>
      <summary><span className="mono">Q{String(index + 1).padStart(2, "0")}</span><h3>{item.q}</h3><span className="expand-icon"><Plus size={20} /></span></summary>
      <p>{item.a}</p>
    </details></Reveal>)}</div>
  </section>;
}
