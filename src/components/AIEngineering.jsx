import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Bot, BrainCircuit, Eye, FlaskConical, ScanSearch, ShieldCheck, Workflow } from "lucide-react";
import { aiCapabilities } from "../data/portfolio";
import { Reveal, SectionHeading, useMotionPreference } from "./Motion";

const icons = { llm: Bot, rag: ScanSearch, evals: FlaskConical, workflow: Workflow, vision: Eye, security: ShieldCheck };

const pipeline = [
  { id: "query", label: "Query", log: ['user', '"Which wheat disease is on this leaf?"'] },
  { id: "embed", label: "Embed", log: ["embed", "query → 768-d vector"] },
  { id: "retrieve", label: "Retrieve", log: ["retrieve", "vector_db.search(top_k=8)"] },
  { id: "rerank", label: "Rerank", log: ["rerank", "8 chunks → 3 relevant"] },
  { id: "reason", label: "LLM + Tools", log: ["tool_call", "classify_image(leaf.jpg)"] },
  { id: "guard", label: "Guardrails", log: ["eval", "grounded ✓  cited ✓  safe ✓"] },
  { id: "answer", label: "Answer", log: ["answer", '"Leaf rust — here is why, with sources."'] },
];

function AgentTrace() {
  const { reduced } = useMotionPreference();
  const [step, setStep] = useState(reduced ? pipeline.length - 1 : 0);
  useEffect(() => {
    if (reduced) { setStep(pipeline.length - 1); return; }
    const id = window.setInterval(() => setStep(value => (value + 1) % (pipeline.length + 2)), 1100);
    return () => window.clearInterval(id);
  }, [reduced]);
  const active = Math.min(step, pipeline.length - 1);
  return <div className="agent-trace" role="img" aria-label="Illustration of a retrieval-augmented, tool-using LLM pipeline: query, embed, retrieve, rerank, LLM with tools, guardrails, answer.">
    <div className="trace-bar" aria-hidden="true"><span className="trace-dots"><i /><i /><i /></span><span className="mono">agent.run(query) — live trace</span><span className="trace-status mono"><span className="status-dot" /> {step >= pipeline.length ? "DONE" : "RUNNING"}</span></div>
    <ol className="trace-rail" aria-hidden="true">
      {pipeline.map((node, index) => <li key={node.id} className={index < active || step >= pipeline.length ? "done" : index === active ? "active" : ""}>
        <span className="trace-node"><span className="mono">{String(index + 1).padStart(2, "0")}</span>{node.label}</span>
        {index < pipeline.length - 1 && <span className="trace-link"><i /></span>}
      </li>)}
    </ol>
    <div className="trace-log mono" aria-hidden="true">
      {pipeline.slice(0, active + 1).map((node, index) => <p key={node.id} className={index === active && step < pipeline.length ? "typing" : ""}><span className="trace-tag">{node.log[0]}</span><span>{node.log[1]}</span><span className="trace-ms">{index === 0 ? "" : `${[0, 38, 61, 44, 812, 27, 9][index]}ms`}</span></p>)}
      <span className="trace-caption">ILLUSTRATIVE TRACE · THE KIND OF SYSTEM I BUILD</span>
    </div>
  </div>;
}

export default function AIEngineering() {
  return <section id="ai" className="ai-section" aria-labelledby="ai-heading"><div className="section-shell section-space">
    <SectionHeading number="02" label="AI ENGINEERING" title={<span id="ai-heading">From model to product.</span>} accent="AI that actually ships."><p>I build LLM apps, RAG pipelines and ML models — and the APIs, interfaces and evaluations that make them dependable.</p><Link to="/projects" className="text-link">See AI projects <ArrowUpRight size={17} /></Link></SectionHeading>
    <Reveal><AgentTrace /></Reveal>
    <div className="ai-grid">{aiCapabilities.map((item, index) => { const Icon = icons[item.key] || BrainCircuit; return <Reveal key={item.key} className="ai-card" delay={(index % 3) * 0.07}>
      <div className="ai-card-top"><span className="ai-icon"><Icon size={22} strokeWidth={1.5} /></span><span className="mono">0{index + 1}</span></div>
      <h3>{item.title}</h3><p>{item.summary}</p>
      <span className="ai-proof mono">↳ {item.proof}</span>
      <div className="skill-tags">{item.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
    </Reveal>; })}</div>
  </div></section>;
}
