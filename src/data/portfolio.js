export const experience = [
  {
    role: "Software Development Engineer I",
    company: "VassarDigital.ai",
    period: "May 2026 - Present",
    summary:
      "Contributing to production software applications and data-centric user experiences as part of a cross-functional engineering team.",
    highlights: [
      "Build and maintain scalable Angular and TypeScript application features.",
      "Integrate frontend experiences with RESTful backend services and reporting workflows.",
      "Improve search, filtering, and interaction patterns for analytical datasets.",
      "Ship enhancements and investigate production issues through Git-based delivery workflows.",
      "Collaborate in Agile sprints, peer reviews, testing, and technical documentation.",
    ],
    technologies: ["Angular", "TypeScript", "REST APIs", "Git", "Docker"],
  },
  {
    role: "Freelance Full-Stack & AI Developer",
    company: "Independent client work",
    period: "Sep 2024 - Apr 2026",
    summary:
      "Delivered client-facing web applications, business systems, and AI-assisted workflows from architecture through deployment.",
    highlights: [
      "Delivered 5+ production-ready full-stack applications using React, Node.js, Express, and MongoDB.",
      "Built business workflows for inventory, sales, customer records, and operational reporting.",
      "Integrated conversational AI and email automation for client interaction workflows.",
      "Improved backend and database query performance by 40% through API and query optimization.",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "LLM APIs"],
  },
  {
    role: "Prompt Engineer Intern",
    company: "INNOVYASA",
    period: "Sep 2024 - Mar 2025",
    summary:
      "Supported GenAI application features by designing, testing, and refining prompts against product use cases.",
    highlights: [
      "Designed and iterated LLM prompts over a six-month engagement.",
      "Evaluated model responses against use-case requirements and fed insights into prompt and workflow improvements.",
    ],
    technologies: ["Prompt Engineering", "LLMs", "GenAI"],
  },
];

export const featuredProjects = [
  {
    id: 1,
    number: "01",
    slug: "ai-workflow-builder",
    featured: true,
    title: "AI Workflow Builder",
    category: "Visual AI Pipeline Platform",
    desc: "A visual workflow platform for designing and validating AI and automation pipelines.",
    summary:
      "A node-based pipeline editor that connects a React Flow interface with backend validation for extensible AI and automation workflows.",
    img: "/AI_workflowBuilder.png",
    heroImg: "/AI_workflowBuilder.png",
    techStack: ["React", "React Flow", "FastAPI", "Python", "MongoDB"],
    keyPoints: [
      "Designed reusable workflow node abstractions and custom node types.",
      "Implemented dynamic variable parsing for text-based nodes.",
      "Added pipeline dependency analysis and directed acyclic graph validation.",
      "Connected the visual workflow interface with backend analysis.",
    ],
    overview:
      "A visual AI workflow platform for composing, connecting, and validating automation pipelines before execution.",
    repo: "https://github.com/kailash105/ai-workflow-builder",
    duration: "2024",
  },
  {
    id: 2,
    number: "02",
    slug: "uptimeguard-ai",
    featured: true,
    title: "UptimeGuard AI",
    category: "Predictive Maintenance & Reliability Platform",
    desc: "An intelligent reliability platform for predictive maintenance, infrastructure telemetry, and operational insights.",
    summary:
      "A concept platform exploring failure prediction, remaining useful life analysis, and incident-oriented reliability workflows.",
    visualLabel: "UP",
    visualClass: "from-[#111827] via-[#334155] to-cyan-800",
    techStack: ["Next.js", "TypeScript", "FastAPI", "Python", "scikit-learn"],
    keyPoints: [
      "Explored predictive maintenance and failure prediction workflows.",
      "Structured infrastructure telemetry analysis for operational decision-making.",
      "Investigated remaining useful life analysis and incident-oriented views.",
      "Focused on making reliability signals easier to interpret.",
    ],
    overview:
      "An applied AI exploration focused on understanding reliability signals and supporting proactive operational workflows.",
    duration: "Applied AI project",
  },
  {
    id: 3,
    number: "03",
    slug: "gas-station-management-system",
    featured: true,
    title: "Gas Station Management System",
    category: "Full-Stack Business Management Platform",
    desc: "A full-stack system designed to digitize gas station operational workflows.",
    summary:
      "A business management application for inventory, sales, customer records, transactions, and operational reporting.",
    visualLabel: "GS",
    visualClass: "from-[#5e4ae3] via-[#7c3aed] to-[#f97316]",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    keyPoints: [
      "Built workflows for inventory management and sales tracking.",
      "Organized customer management and daily transaction records.",
      "Created operational reporting and monitoring views.",
      "Digitized key business processes in a responsive web application.",
    ],
    overview:
      "A full-stack operational platform that brings essential gas station processes into one digital workflow.",
    repo: "https://github.com/kailash105/Gas_StartionProj",
    duration: "Client project",
  },
  {
    id: 4,
    number: "04",
    slug: "agro-aura",
    featured: true,
    title: "Agro-AURA",
    category: "AI-Powered Wheat Disease Classification",
    desc: "A machine learning system for identifying wheat diseases through image classification.",
    summary:
      "A CNN-based wheat disease classifier trained with data augmentation and served through a Flask application for image-based predictions.",
    video: "/videos/Agro-Aura.mp4",
    heroImg: "/KailashKK.png",
    techStack: ["Python", "TensorFlow", "Keras", "Flask"],
    keyPoints: [
      "Trained with VGG16 transfer learning on 15,000+ agricultural images.",
      "Applied data augmentation to reduce overfitting.",
      "Achieved 95% test accuracy for early wheat disease diagnosis.",
      "Deployed image-based prediction through a Flask backend.",
    ],
    overview:
      "An applied computer vision system for early wheat disease diagnosis using deep learning and a Flask-backed prediction workflow.",
    repo: "https://github.com/kailash105/Agro-AURA",
    duration: "AI/ML project",
  },
];

export const additionalEngineeringWork = [
  {
    id: 5,
    number: "05",
    slug: "rbac-authentication-system",
    title: "RBAC Authentication System",
    category: "Secure Application Foundations",
    desc: "A role-aware application foundation with JWT authentication and protected routes.",
    summary:
      "A Next.js authentication system structured around role-based access, middleware authorization, and role-specific experiences.",
    img: "/NextJSRbac.png",
    heroImg: "/NextJSRbac.png",
    techStack: ["Next.js", "JWT", "MongoDB"],
    keyPoints: [
      "Implemented role-based access control and JWT authentication.",
      "Protected routes with middleware authorization.",
      "Created role-specific dashboard behavior.",
    ],
    repo: "https://github.com/kailash105/nextjs-rbac-auth-system",
    duration: "Engineering project",
  },
  {
    id: 6,
    number: "06",
    slug: "healthstaff-connect",
    title: "HealthStaff Connect",
    category: "Healthcare Staffing Workflows",
    desc: "A backend-focused system for healthcare staffing workflows and role-aware application behavior.",
    summary:
      "An engineering project centered on backend development, database integration, and role-specific workflows.",
    visualLabel: "HC",
    visualClass: "from-emerald-700 via-teal-700 to-cyan-700",
    techStack: ["Node.js", "Express", "MySQL"],
    keyPoints: [
      "Designed backend workflows for healthcare staffing use cases.",
      "Integrated database-backed application behavior.",
      "Worked with role-based system requirements in a collaborative setting.",
    ],
    duration: "Engineering project",
  },
  {
    id: 7,
    number: "07",
    slug: "ai-powered-client-interaction-chatbot",
    title: "AI-Powered Client Interaction Chatbot",
    category: "Client Communication Automation",
    desc: "A conversational workflow for lead collection, automated communication, and email notifications.",
    summary:
      "An AI-assisted chatbot that captures multi-turn client input, produces structured downstream data, and supports automated follow-up workflows.",
    img: "/AIEmailGenerator.png",
    heroImg: "/AIEmailGenerator.png",
    techStack: ["React", "Node.js", "LLM APIs", "Nodemailer"],
    keyPoints: [
      "Collected and contextualized client input across a session.",
      "Exported structured lead data for downstream processing.",
      "Automated email notifications and lead-management workflows.",
    ],
    duration: "Client automation project",
  },
];

export const projects = [...featuredProjects, ...additionalEngineeringWork];

export const researchPublications = [
  {
    title:
      "Empirical Assessment of State-of-the-Art Machine Learning Methods for Malicious and Phishing URL Detection",
    conference: "ICDSAAI 2026",
    domains: ["Machine Learning", "Cybersecurity", "Phishing Detection"],
    summary:
      "An empirical evaluation of machine learning approaches for detecting malicious and phishing URLs.",
    link: "https://ieeexplore.ieee.org/document/11505192/",
  },
  {
    title:
      "Hardware Trojan Detection and Localization in Verilog Designs for Renewable Systems",
    conference: "ICEARS 2026",
    domains: ["Machine Learning", "Hardware Security", "Cybersecurity"],
    summary:
      "Research focused on detecting and localizing hardware Trojans in Verilog designs using machine learning and graph-based analysis approaches.",
    link: "https://ieeexplore.ieee.org/document/11416567",
  },
];

export const credentials = [
  {
    title: "Artificial Intelligence & Machine Learning Graduate",
    issuer: "IBM",
    year: "2026",
    detail:
      "450 hours of classroom learning, hands-on labs, and industry projects across neural networks, NLP, analytics, and machine learning applications.",
    featured: true,
    link: "https://www.credly.com/badges/72f44c2f-ab3b-41d4-a370-adc783b64f35/linked_in_profile",
  },
  {
    title: "Oracle Cloud Infrastructure 2024 Generative AI Certified Professional",
    issuer: "Oracle",
    year: "2024",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=9C1EB24BA195C9BA3E7F1E7D3E9B518F6C9DDC6754CB3334FD8A5473B05B2759",
  },
  {
    title: "Develop GenAI Apps with Gemini and Streamlit",
    issuer: "Google Cloud Skills Boost",
    link: "https://www.skills.google/public_profiles/6131f535-82a1-4392-8abf-932c91fa030b/badges/9075254?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    title: "GitHub Foundations",
    issuer: "GitHub",
    link: "https://www.credly.com/badges/d305f407-d728-4632-a5a4-21b9f341e36a/linked_in_profile",
  },
];

export const skillCategories = [
  {
    title: "Frontend Engineering",
    skills: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React.js",
      "Angular",
      "Next.js",
      "Tailwind CSS",
      "HTML5 / CSS3",
      "RxJS & Redux",
    ],
  },
  {
    title: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "Flask",
      "RESTful APIs",
      "JWT Authentication",
      "Microservices",
    ],
  },
  {
    title: "Databases & Data Pipelines",
    skills: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Redis",
      "Azure Data Factory (ADF)",
      "Azure SQL",
      "ETL Pipelines",
    ],
  },
  {
    title: "Applied AI & ML Systems",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "Computer Vision (CNNs)",
      "Semantic Search",
      "Pandas & NumPy",
    ],
  },
  {
    title: "AI Tools & GenAI",
    skills: [
      "Gemini API & Streamlit",
      "ChatGPT / OpenAI API",
      "Claude (Anthropic)",
      "Cursor AI & GitHub Copilot",
      "LangChain & LlamaIndex",
      "Ollama / Local LLMs",
      "Hugging Face Transformers",
      "Vector DBs (Chroma / Pinecone)",
      "Prompt Engineering",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "Microsoft Azure",
      "Oracle Cloud Infrastructure (OCI)",
      "Docker",
      "Git & GitHub Actions CI/CD",
      "Vercel & Firebase",
      "Postman API Testing",
    ],
  },
];

export const verifiedStats = [
  { value: "2", label: "Research publications" },
  { value: "15K+", label: "Images used in ML training" },
  { value: "95%", label: "Agro-AURA test accuracy" },
  { value: "SDE I", label: "Production engineering" },
];

export const aiCapabilities = [
  {
    key: "llm",
    title: "LLM Applications & Agents",
    summary:
      "Conversational assistants and tool-using workflows that capture context across turns, return structured output and hand off to real systems.",
    proof: "AI client-interaction chatbot · email automation",
    stack: ["OpenAI API", "Claude", "Gemini", "Ollama", "LangChain"],
  },
  {
    key: "rag",
    title: "RAG & Semantic Search",
    summary:
      "Retrieval-augmented generation over private data: chunking, embeddings, vector search and grounded answers with citations instead of guesses.",
    proof: "Semantic search · vector databases",
    stack: ["LlamaIndex", "Chroma", "Pinecone", "Hugging Face", "FastAPI"],
  },
  {
    key: "evals",
    title: "Prompt Engineering & Evals",
    summary:
      "Designing, testing and iterating prompts against product requirements, and measuring model responses so quality improves release over release.",
    proof: "6 months as Prompt Engineer at INNOVYASA",
    stack: ["Prompt design", "Response evaluation", "Structured outputs", "Guardrails"],
  },
  {
    key: "workflow",
    title: "AI Workflow Orchestration",
    summary:
      "Node-based pipelines for composing AI and automation steps, with dependency analysis and DAG validation before anything executes.",
    proof: "AI Workflow Builder",
    stack: ["React Flow", "Python", "FastAPI", "MongoDB"],
  },
  {
    key: "vision",
    title: "Computer Vision & Deep Learning",
    summary:
      "CNN models trained with transfer learning and augmentation, then served behind an API so predictions are usable, not just notebook results.",
    proof: "Agro-AURA · 95% test accuracy on 15K+ images",
    stack: ["TensorFlow", "Keras", "PyTorch", "VGG16", "Flask"],
  },
  {
    key: "security",
    title: "Machine Learning for Security",
    summary:
      "Peer-reviewed research applying ML to phishing URL detection and hardware Trojan localisation in Verilog designs.",
    proof: "2 IEEE publications · 2026",
    stack: ["scikit-learn", "Graph analysis", "Feature engineering", "Benchmarking"],
  },
];

export const faqs = [
  {
    q: "Who is Kailash Khadarabad?",
    a: "Kailash Khadarabad is an AI Engineer and Software Development Engineer based in Hyderabad, India. He builds LLM-powered applications, applied machine learning systems and production full-stack web apps, and currently works as an SDE I at VassarDigital.ai.",
  },
  {
    q: "What does Kailash build as an AI Engineer?",
    a: "LLM applications and conversational agents, retrieval-augmented generation (RAG) and semantic search, prompt engineering and response evaluation, visual AI workflow pipelines, and deep learning models for computer vision — taken from prototype to a working API and interface.",
  },
  {
    q: "Which AI and LLM tools does he work with?",
    a: "OpenAI, Claude and Gemini APIs, Ollama for local models, LangChain and LlamaIndex, Hugging Face Transformers, vector databases such as Chroma and Pinecone, plus TensorFlow, Keras, PyTorch and scikit-learn, served with Python, FastAPI and Flask.",
  },
  {
    q: "Has Kailash published AI or machine learning research?",
    a: "Yes. He has two IEEE-published papers from 2026: an empirical assessment of machine learning methods for malicious and phishing URL detection (ICDSAAI 2026), and hardware Trojan detection and localisation in Verilog designs (ICEARS 2026).",
  },
  {
    q: "What AI certifications does he hold?",
    a: "IBM Artificial Intelligence & Machine Learning Graduate (450 hours), Oracle Cloud Infrastructure 2024 Generative AI Certified Professional, Google Cloud's Develop GenAI Apps with Gemini and Streamlit, and GitHub Foundations.",
  },
  {
    q: "How can I work with Kailash?",
    a: "Use the contact form on this site, email kailashkbc2@gmail.com, or connect on LinkedIn. He is happy to talk about AI engineering roles, LLM and full-stack projects, and research collaborations.",
  },
];
