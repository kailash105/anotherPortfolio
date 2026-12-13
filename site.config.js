// Single source of truth for SEO. Used by vite.config.js (index.html meta + JSON-LD),
// scripts/seo-build.mjs (per-route HTML, sitemap, robots) and the React app at runtime.
// ⚠️ Set SITE_URL to your real production domain (no trailing slash).
const envUrl = globalThis.process?.env?.SITE_URL;
export const SITE_URL = (envUrl || "https://kailashkhadarabad.vercel.app").replace(/\/$/, "");

export const person = {
  name: "Kailash Khadarabad",
  shortName: "Kailash",
  jobTitle: "AI Engineer & Full-Stack Software Engineer",
  employer: { name: "VassarDigital.ai", url: "https://vassardigital.ai" },
  alumniOf: "Mohan Babu University",
  location: { city: "Hyderabad", region: "Telangana", country: "IN" },
  email: "kailashkbc2@gmail.com",
  image: "/og-image.png",
  sameAs: [
    "https://github.com/kailash105",
    "https://www.linkedin.com/in/khadarabad-kailash/",
  ],
};

export const seo = {
  siteName: "Kailash Khadarabad — AI Engineer",
  defaultTitle: "Kailash Khadarabad | AI Engineer — LLM Apps, RAG, Agents & Full-Stack",
  defaultDescription:
    "Kailash Khadarabad is an AI Engineer and full-stack software engineer in Hyderabad, India, building LLM applications, RAG pipelines, AI agents, computer vision models and production web apps with Python, FastAPI, React, Angular and TypeScript. IEEE-published ML researcher.",
  keywords: [
    "AI Engineer", "AI Engineer Hyderabad", "AI Engineer India", "Applied AI Engineer",
    "LLM Engineer", "Generative AI Engineer", "GenAI Developer", "Machine Learning Engineer",
    "RAG", "Retrieval-Augmented Generation", "AI Agents", "Agentic AI", "LangChain", "LlamaIndex",
    "Vector Database", "Prompt Engineering", "LLM Evaluation", "Computer Vision", "Deep Learning",
    "Full-Stack Developer", "Software Development Engineer", "Python", "FastAPI", "React", "Angular",
    "TypeScript", "Node.js", "Kailash Khadarabad", "Kailash portfolio",
  ],
  knowsAbout: [
    "Artificial Intelligence", "AI Engineering", "Large Language Models", "Generative AI",
    "Retrieval-Augmented Generation", "AI Agents", "Prompt Engineering", "LLM Evaluation",
    "Semantic Search", "Vector Databases", "Machine Learning", "Deep Learning", "Computer Vision",
    "Convolutional Neural Networks", "Transfer Learning", "Natural Language Processing",
    "ML for Cybersecurity", "Phishing Detection", "Hardware Security", "MLOps",
    "Full-Stack Web Development", "Python", "FastAPI", "Flask", "TensorFlow", "PyTorch",
    "scikit-learn", "LangChain", "LlamaIndex", "Hugging Face Transformers", "React", "Angular",
    "Next.js", "TypeScript", "Node.js", "MongoDB", "PostgreSQL", "Docker", "Microsoft Azure",
    "Oracle Cloud Infrastructure",
  ],
};

export const routes = [
  { path: "/", title: seo.defaultTitle, description: seo.defaultDescription, priority: "1.0", changefreq: "monthly" },
  { path: "/projects", title: "AI & Full-Stack Projects | Kailash Khadarabad, AI Engineer", description: "Projects by AI Engineer Kailash Khadarabad: visual AI workflow builders, LLM chatbots, CNN-based computer vision, predictive maintenance and production full-stack systems.", priority: "0.9", changefreq: "monthly" },
  { path: "/resume", title: "Résumé | Kailash Khadarabad — AI Engineer & SDE", description: "Résumé of Kailash Khadarabad — Software Development Engineer and AI Engineer with experience in LLMs, prompt engineering, applied ML, Angular, React, Node.js and FastAPI. 2 IEEE publications.", priority: "0.8", changefreq: "monthly" },
  { path: "/contact", title: "Contact | Hire Kailash Khadarabad, AI Engineer", description: "Get in touch with Kailash Khadarabad for AI engineering, LLM application, RAG and full-stack development work, roles or collaborations.", priority: "0.7", changefreq: "yearly" },
  { path: "/freelancing", title: "Freelance AI & Full-Stack Work | Kailash Khadarabad", description: "Client engagements delivered by Kailash Khadarabad: full-stack business platforms, AI-assisted workflows and production web applications.", priority: "0.6", changefreq: "yearly" },
];
