// Build-time SEO renderer (Node only). Produces <head> tags, JSON-LD and a crawlable
// static HTML snapshot for each route, so search engines and AI crawlers that do not
// execute JavaScript (GPTBot, ClaudeBot, PerplexityBot…) still see the real content.
import { SITE_URL, person, seo, routes } from "../site.config.js";
import { experience, projects, researchPublications, credentials, faqs, aiCapabilities, skillCategories } from "../src/data/portfolio.js";

const esc = value => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = path => `${SITE_URL}${path === "/" ? "/" : path}`;
const ogImage = `${SITE_URL}${person.image}`;

export function allRoutes() {
  return [
    ...routes,
    ...projects.map(project => ({
      path: `/projects/${project.slug}`,
      title: `${project.title} — ${project.category} | Kailash Khadarabad`,
      description: `${project.summary} Built with ${project.techStack.join(", ")}.`.slice(0, 300),
      priority: project.featured ? "0.8" : "0.6",
      changefreq: "yearly",
      project,
    })),
  ];
}

const personNode = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: person.name,
  givenName: "Kailash",
  familyName: "Khadarabad",
  url: `${SITE_URL}/`,
  image: ogImage,
  email: `mailto:${person.email}`,
  jobTitle: person.jobTitle,
  description: seo.defaultDescription,
  worksFor: { "@type": "Organization", name: person.employer.name, url: person.employer.url },
  alumniOf: { "@type": "CollegeOrUniversity", name: person.alumniOf },
  address: { "@type": "PostalAddress", addressLocality: person.location.city, addressRegion: person.location.region, addressCountry: person.location.country },
  knowsAbout: seo.knowsAbout,
  hasOccupation: {
    "@type": "Occupation",
    name: "AI Engineer",
    occupationLocation: { "@type": "City", name: person.location.city },
    skills: aiCapabilities.map(item => item.title).join(", "),
  },
  hasCredential: credentials.map(item => ({
    "@type": "EducationalOccupationalCredential",
    name: item.title,
    credentialCategory: "certificate",
    recognizedBy: { "@type": "Organization", name: item.issuer },
    url: item.link,
  })),
  sameAs: person.sameAs,
};

const websiteNode = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: seo.siteName,
  description: seo.defaultDescription,
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#person` },
};

function articleNodes() {
  return researchPublications.map(paper => ({
    "@type": "ScholarlyArticle",
    headline: paper.title,
    name: paper.title,
    abstract: paper.summary,
    url: paper.link,
    keywords: paper.domains.join(", "),
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@type": "Organization", name: "IEEE" },
    isPartOf: { "@type": "Event", name: paper.conference },
    datePublished: "2026",
  }));
}

function projectNode(project) {
  return {
    "@type": project.repo ? "SoftwareSourceCode" : "CreativeWork",
    "@id": `${abs(`/projects/${project.slug}`)}#project`,
    name: project.title,
    description: project.overview || project.summary,
    url: abs(`/projects/${project.slug}`),
    ...(project.repo ? { codeRepository: project.repo, programmingLanguage: project.techStack } : {}),
    keywords: [project.category, ...project.techStack].join(", "),
    genre: project.category,
    ...(project.img ? { image: `${SITE_URL}${project.img}` } : {}),
    author: { "@id": `${SITE_URL}/#person` },
    creator: { "@id": `${SITE_URL}/#person` },
  };
}

function breadcrumbs(items) {
  return { "@type": "BreadcrumbList", itemListElement: items.map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: abs(path) })) };
}

export function jsonLd(route) {
  const page = { "@type": route.path === "/" ? "ProfilePage" : route.project ? "WebPage" : route.path === "/contact" ? "ContactPage" : "WebPage", "@id": `${abs(route.path)}#webpage`, url: abs(route.path), name: route.title, description: route.description, isPartOf: { "@id": `${SITE_URL}/#website` }, inLanguage: "en", ...(route.path === "/" ? { mainEntity: { "@id": `${SITE_URL}/#person` } } : { about: { "@id": `${SITE_URL}/#person` } }), primaryImageOfPage: { "@type": "ImageObject", url: ogImage } };
  const graph = [personNode, websiteNode, page];
  if (route.path === "/") {
    graph.push(...articleNodes());
    graph.push({ "@type": "ItemList", name: "Selected AI & software projects", itemListElement: projects.map((project, index) => ({ "@type": "ListItem", position: index + 1, url: abs(`/projects/${project.slug}`), name: project.title })) });
    graph.push({ "@type": "FAQPage", "@id": `${SITE_URL}/#faq`, mainEntity: faqs.map(item => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) });
  } else if (route.project) {
    graph.push(projectNode(route.project), breadcrumbs([["Home", "/"], ["Projects", "/projects"], [route.project.title, route.path]]));
  } else {
    if (route.path === "/projects") graph.push({ "@type": "ItemList", itemListElement: projects.map((project, index) => ({ "@type": "ListItem", position: index + 1, item: projectNode(project) })) });
    if (route.path === "/resume") graph.push(...articleNodes());
    graph.push(breadcrumbs([["Home", "/"], [route.title.split(" | ")[0], route.path]]));
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

export function renderHead(route) {
  const url = abs(route.path);
  const imageAlt = "Kailash Khadarabad — AI Engineer portfolio";
  return `<!--seo:start-->
  <title>${esc(route.title)}</title>
  <meta name="description" content="${esc(route.description)}" />
  <meta name="keywords" content="${esc(seo.keywords.join(", "))}" />
  <meta name="author" content="${esc(person.name)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <link rel="canonical" href="${url}" />
  <link rel="alternate" hreflang="en" href="${url}" />
  <link rel="alternate" hreflang="x-default" href="${url}" />
  <meta property="og:type" content="${route.path === "/" ? "profile" : route.project ? "article" : "website"}" />
  <meta property="og:site_name" content="${esc(seo.siteName)}" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:url" content="${url}" />
  <meta property="og:title" content="${esc(route.title)}" />
  <meta property="og:description" content="${esc(route.description)}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${imageAlt}" />${route.path === "/" ? `
  <meta property="profile:first_name" content="Kailash" />
  <meta property="profile:last_name" content="Khadarabad" />` : ""}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(route.title)}" />
  <meta name="twitter:description" content="${esc(route.description)}" />
  <meta name="twitter:image" content="${ogImage}" />
  <meta name="twitter:image:alt" content="${imageAlt}" />
  <script type="application/ld+json">${jsonLd(route)}</script>
  <!--seo:end-->`;
}

const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join("")}</ul>`;

// Static, semantic snapshot of the page. React replaces it on load (createRoot clears #root).
export function renderSnapshot(route) {
  const nav = `<nav aria-label="Primary">${[["/", "Home"], ["/projects", "Projects"], ["/resume", "Résumé"], ["/contact", "Contact"], ["/freelancing", "Freelancing"]].map(([href, text]) => link(href, text)).join(" · ")}</nav>`;
  const projectList = list(projects.map(project => `${link(`/projects/${project.slug}`, project.title)} — ${esc(project.category)}. ${esc(project.summary)} <em>${esc(project.techStack.join(", "))}</em>`));
  let body = "";
  if (route.project) {
    const project = route.project;
    body = `<article><p>${esc(project.category)}</p><h1>${esc(project.title)}</h1><p>${esc(project.summary)}</p><h2>Engineering overview</h2><p>${esc(project.overview || project.desc)}</p>${list(project.keyPoints.map(esc))}<p>Built with: ${esc(project.techStack.join(", "))}.</p>${project.repo ? `<p>${link(project.repo, "View source on GitHub")}</p>` : ""}<p>${link("/projects", "← All projects")}</p></article>`;
  } else if (route.path === "/projects" || route.path === "/freelancing") {
    body = `<h1>${route.path === "/projects" ? "AI &amp; full-stack projects by Kailash Khadarabad" : "Freelance engagements"}</h1><p>${esc(route.description)}</p>${projectList}`;
  } else if (route.path === "/contact") {
    body = `<h1>Contact Kailash Khadarabad, AI Engineer</h1><p>${esc(route.description)}</p>${list([link(`mailto:${person.email}`, person.email), ...person.sameAs.map(url => link(url, url.includes("github") ? "GitHub" : "LinkedIn"))])}<p>Hyderabad, Telangana, India</p>`;
  } else {
    const isResume = route.path === "/resume";
    body = `<header><h1>Kailash Khadarabad — AI Engineer${isResume ? " · Résumé" : ""}</h1><p>${esc(seo.defaultDescription)}</p></header>
<section><h2>AI engineering</h2>${list(aiCapabilities.map(item => `<strong>${esc(item.title)}</strong>: ${esc(item.summary)} (${esc(item.proof)})`))}</section>
<section><h2>Selected projects</h2>${projectList}</section>
<section><h2>Experience</h2>${list(experience.map(item => `<strong>${esc(item.role)}</strong>, ${esc(item.company)} (${esc(item.period)}). ${esc(item.summary)}`))}</section>
<section><h2>Research publications</h2>${list(researchPublications.map(paper => `${link(paper.link, paper.title)} — ${esc(paper.conference)}`))}</section>
<section><h2>Skills</h2>${list(skillCategories.map(category => `<strong>${esc(category.title)}</strong>: ${esc(category.skills.join(", "))}`))}</section>
<section><h2>Credentials</h2>${list(credentials.map(item => `${link(item.link, item.title)} — ${esc(item.issuer)}`))}</section>
${isResume ? "" : `<section><h2>FAQ</h2>${faqs.map(item => `<h3>${esc(item.q)}</h3><p>${esc(item.a)}</p>`).join("")}</section>`}`;
  }
  return `<div class="seo-snapshot">${nav}<main>${body}</main><footer><p>© ${person.name} · ${link(`mailto:${person.email}`, person.email)}</p></footer></div>`;
}
