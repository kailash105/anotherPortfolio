import { useEffect, useRef } from "react";
import { Activity, ArrowUpRight, Database, Fuel, Workflow, ShieldCheck } from "lucide-react";
import { useMotionPreference } from "./Motion";
export default function ProjectMedia({ project, className = "", controls = false }) {
  const videoRef = useRef(null);
  const { reduced } = useMotionPreference();
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduced) { video.pause(); return; }
    let visible = false;
    function syncPlayback() { if (visible && !document.hidden) video.play().catch(() => {}); else video.pause(); }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncPlayback(); }, { threshold: 0.15 });
    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", syncPlayback); video.pause(); };
  }, [reduced, project.video]);
  if (project.video) return <video ref={videoRef} src={project.video} loop muted playsInline controls={controls} preload="metadata" aria-label={`${project.title} demonstration`} className={`project-media ${className}`} />;
  if (project.img) return <img src={project.img} alt={`${project.title} application interface`} loading="lazy" decoding="async" className={`project-media ${className}`} />;
  const reliability = project.slug === "uptimeguard-ai";
  const business = project.slug === "gas-station-management-system";
  const Icon = reliability ? Activity : business ? Fuel : ShieldCheck;
  return <div className={`project-media designed-preview ${reliability ? "reliability-preview" : business ? "business-preview" : "health-preview"} ${className}`} aria-label={`${project.title} concept illustration`} role="img">
    <div className="preview-window" aria-hidden="true"><div className="preview-toolbar"><span className="preview-brand"><Icon size={15} />{reliability ? "uptimeguard" : business ? "station / os" : "healthstaff"}</span><span className="preview-window-dots">•••</span></div>
      <div className="preview-body"><div className="preview-top"><span className="mono">{reliability ? "SYSTEM OVERVIEW" : "OPERATIONS OVERVIEW"}</span><span className="preview-live">● {reliability ? "MONITORING" : "CONNECTED"}</span></div><strong className="preview-headline">{reliability ? "Stay ahead of the unexpected." : business ? "Every operation. One place." : "Better connected care."}</strong>
        <div className="preview-stat-row">{[reliability ? "Telemetry" : "Inventory", reliability ? "Predictions" : "Transactions", reliability ? "Incidents" : "Reporting"].map((label, index) => <div key={label}>{index === 0 ? <Activity size={18} /> : index === 1 ? <Workflow size={18} /> : <Database size={18} />}<span>{label}</span><span className="preview-stat-line" /></div>)}</div>
        <div className="preview-chart"><span className="mono">{reliability ? "RELIABILITY SIGNALS" : "ACTIVITY SNAPSHOT"}</span><div className="chart-bars">{[32, 46, 38, 65, 53, 73, 57, 67, 85, 75, 93, 82, 100, 92, 108, 98, 116, 108].map((height, index) => <i key={index} style={{ height: `${height / 1.5}px`, animationDelay: `${index * 60}ms` }} />)}</div></div>
      </div><div className="preview-footer"><span>INTERFACE CONCEPT</span><ArrowUpRight size={12} /></div>
    </div>
  </div>;
}
