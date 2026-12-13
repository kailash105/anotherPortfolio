import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, LoaderCircle, MapPin, Send } from "lucide-react";
import { Reveal } from "../components/Motion";
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyF92v8IY_xu2HAr3Wve8zNm9x5B61gRhpaUgNY0jmUfd4fsAeoplpFMkCxkusvTQU/exec";
const email = "kailashkbc2@gmail.com";
export default function Contact({ embedded = false }) {
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);
  const controller = useRef(null);
  const copyTimer = useRef(null);
  useEffect(() => () => { controller.current?.abort(); window.clearTimeout(copyTimer.current); }, []);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.clearTimeout(copyTimer.current); copyTimer.current = window.setTimeout(() => setCopied(false), 2400); }
    catch { setCopied(false); }
  }
  async function submit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!String(data.get("name")).trim() || !String(data.get("message")).trim()) { setStatus("invalid"); return; }
    setStatus("sending");
    controller.current = new AbortController();
    const timer = window.setTimeout(() => controller.current?.abort(), 15000);
    try {
      const response = await fetch(SCRIPT_URL, { method: "POST", body: new URLSearchParams(data), signal: controller.current.signal });
      const text = await response.text();
      let result;
      try { result = JSON.parse(text); } catch { result = null; }
      const confirmed = result?.result === "success" || result?.status === "success" || result?.success === true || text.trim().toLowerCase() === "success";
      if (!response.ok || !confirmed) throw new Error("Unconfirmed response");
      setStatus("success");
      form.reset();
    } catch { setStatus("error"); }
    finally { window.clearTimeout(timer); }
  }
  const Tag = embedded ? "section" : "main";
  const Heading = embedded ? "h2" : "h1";
  return <Tag id={embedded ? "contact" : "main-content"} className={`contact-section ${embedded ? "" : "contact-page"}`}><div className="section-shell section-space"><Reveal className="contact-heading"><p className="eyebrow"><span>08 /</span> THE NEXT GOOD THING STARTS WITH A HELLO</p><Heading>Let’s make<br /><em>something matter.</em><ArrowUpRight className="contact-heading-arrow" strokeWidth={0.8} /></Heading></Reveal>
    <div className="contact-grid"><Reveal className="contact-copy"><p>Have a project, a role, or an interesting problem?<br />I’d love to hear what you’re thinking.</p><div className="email-row"><a href={`mailto:${email}`}>{email}</a><button type="button" onClick={copyEmail} aria-label={copied ? "Email copied" : "Copy email address"}>{copied ? <Check size={18} /> : <Copy size={18} />}</button></div><span className="copy-status mono" role="status">{copied ? "EMAIL COPIED" : ""}</span><div className="contact-location"><MapPin size={17} /><span>Hyderabad, Telangana, India</span></div><a href="tel:+917995438218" className="contact-phone">+91 79954 38218 <ArrowUpRight size={13} /></a><div className="contact-socials"><a href="https://github.com/kailash105" target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={15} /></a><a href="https://www.linkedin.com/in/khadarabad-kailash/" target="_blank" rel="noopener noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={15} /></a></div></Reveal>
      <Reveal delay={0.1}><form className="contact-form" onSubmit={submit}><div className="form-row"><div><label htmlFor="contact-name">YOUR NAME</label><input id="contact-name" name="name" autoComplete="name" placeholder="Alex Morgan" required maxLength={120} disabled={status === "sending"} /></div><div><label htmlFor="contact-email">EMAIL ADDRESS</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="alex@company.com" required maxLength={254} disabled={status === "sending"} /></div></div><label htmlFor="contact-message">WHAT ARE YOU THINKING?</label><textarea id="contact-message" name="message" placeholder="A little about your project or opportunity…" rows={3} required minLength={10} maxLength={5000} disabled={status === "sending"} /><div className="form-bottom"><span>No perfect brief needed.<br />Just start a conversation.</span><button className="button button-accent" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}{status === "sending" ? <LoaderCircle className="spinner" size={17} /> : <Send size={17} />}</button></div><div className={`form-status ${status}`} aria-live="polite" role="status">{status === "success" && "Message received. Thanks for reaching out!"}{status === "invalid" && "Please enter your name and a message."}{status === "error" && <>I couldn’t confirm delivery. Please <a href={`mailto:${email}`}>email me directly</a> to make sure we connect.</>}</div></form></Reveal>
    </div></div></Tag>;
}
