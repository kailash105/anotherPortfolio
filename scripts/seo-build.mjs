// Runs after `vite build`: writes a route-specific index.html (title, meta, canonical,
// JSON-LD, static content) for every page, plus sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { allRoutes, renderHead, renderSnapshot } from "../seo/render.js";
import { SITE_URL, person, seo } from "../site.config.js";
import { aiCapabilities, experience, faqs, projects, researchPublications, credentials, skillCategories } from "../src/data/portfolio.js";

const dist = join(import.meta.dirname, "..", "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
const headPattern = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const rootPattern = /<div id="root">[\s\S]*?<\/div>\s*(?=<\/body>|<script)/;
if (!headPattern.test(template) || !rootPattern.test(template)) throw new Error("SEO markers missing from dist/index.html");

const today = new Date().toISOString().slice(0, 10);
const routes = allRoutes();
for (const route of routes) {
  const html = template.replace(headPattern, renderHead(route).trim()).replace(rootPattern, `<div id="root">${renderSnapshot(route)}</div>\n  `);
  // Flat files (/resume → resume.html) work with Vercel cleanUrls, Netlify and `vite preview`.
  const file = route.path === "/" ? join(dist, "index.html") : join(dist, `${route.path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// 404 page: same shell, but never indexed.
writeFileSync(join(dist, "404.html"), template.replace(headPattern, `<title>Page not found | Kailash Khadarabad</title>\n  <meta name="robots" content="noindex" />`));

writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes.map(route => `  <url>
    <loc>${SITE_URL}${route.path === "/" ? "/" : route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>${route.project?.img ? `
    <image:image><image:loc>${SITE_URL}${route.project.img}</image:loc><image:title>${route.project.title}</image:title></image:image>` : ""}
  </url>`).join("\n")}
</urlset>
`);

writeFileSync(join(dist, "robots.txt"), `# Search engines and AI assistants are welcome.
User-agent: *
Allow: /

# AI crawlers — explicitly allowed so assistants can cite this portfolio.
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: CCBot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`);

// llms.txt — a plain-markdown profile for LLMs and AI search (https://llmstxt.org).
writeFileSync(join(dist, "llms.txt"), `# ${person.name} — AI Engineer

> ${seo.defaultDescription}

- Role: ${person.jobTitle}, currently SDE I at ${person.employer.name}
- Location: ${person.location.city}, ${person.location.region}, India
- Contact: ${person.email}
- Profiles: ${person.sameAs.join(" · ")}
- Résumé (PDF): ${SITE_URL}/KailashCV.pdf

## AI engineering
${aiCapabilities.map(item => `- **${item.title}** — ${item.summary} Evidence: ${item.proof}. Stack: ${item.stack.join(", ")}.`).join("\n")}

## Projects
${projects.map(project => `- [${project.title}](${SITE_URL}/projects/${project.slug}): ${project.summary} (${project.techStack.join(", ")})${project.repo ? ` — source: ${project.repo}` : ""}`).join("\n")}

## Experience
${experience.map(item => `- ${item.role}, ${item.company} (${item.period}): ${item.summary}`).join("\n")}

## Research
${researchPublications.map(paper => `- [${paper.title}](${paper.link}) — ${paper.conference}`).join("\n")}

## Credentials
${credentials.map(item => `- ${item.title} — ${item.issuer}`).join("\n")}

## Skills
${skillCategories.map(category => `- ${category.title}: ${category.skills.join(", ")}`).join("\n")}

## FAQ
${faqs.map(item => `### ${item.q}\n${item.a}`).join("\n\n")}

## Pages
${routes.filter(route => !route.project).map(route => `- [${route.title}](${SITE_URL}${route.path})`).join("\n")}
`);

console.log(`SEO: wrote ${routes.length} route pages, 404.html, sitemap.xml, robots.txt, llms.txt for ${SITE_URL}`);
