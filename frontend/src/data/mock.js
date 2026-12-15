import paypanda1 from "../assets/projects/paypanda1.webp";
import paypanda2 from "../assets/projects/paypanda2.webp";
import onepip from "../assets/projects/onepip.webp";
import credo from "../assets/projects/credo.webp";
import midco from "../assets/projects/midco.webp";
import trump from "../assets/projects/trump.webp";
import hbc from "../assets/projects/hbc.webp";
import flash from "../assets/projects/flash.webp";
import skillgenix from "../assets/projects/skillgenix.webp";
import ibo from "../assets/projects/ibo.webp";

// Source of truth for projects, skills and experience: Resume23333.pdf
export const projectsData = {
  genai: [
    {
      id: 1,
      name: "SkillGenix",
      domain: "GenAI / Agents",
      description:
        "AI-powered e-learning platform with multi-step tool-calling agents for learning content, progress evaluation, and recommendations. Recommendations stay grounded in course material using RAG.",
      url: "https://skillsgenix.com",
      image: skillgenix,
      techStack: ["Python", "NestJS", "React.js", "OpenAI API", "LangChain", "RAG", "AWS"],
      impact: "Recommendations grounded in course content through RAG and multi-step tool-calling agents",
    },
    {
      id: 2,
      name: "Live Usage & Payments Assistant",
      domain: "GenAI / Telecom",
      description:
        "GenAI assistant on live telecom usage and payment data inside Next.js customer dashboards. Answers usage summaries and payment-status questions using the OpenAI API, LangChain, and tool calling.",
      url: "#",
      image: null,
      techStack: ["Next.js", "React.js", "Python", "OpenAI API", "LangChain"],
      impact: "Live usage and payment status answered in natural language",
    },
    {
      id: 3,
      name: "Telecom Billing RAG",
      domain: "GenAI / Telecom",
      description:
        "Python RAG over plan and billing FAQ documents, so customer questions resolve from the source documents. Runs separately from the live usage dashboards. Built for Credo Mobile, Midco, and Trump Mobile.",
      url: "#",
      image: null,
      techStack: ["Python", "RAG", "Next.js", "REST APIs"],
      impact: "Customer billing questions answered directly from plan and billing documents",
    },
  ],
  fintech: [
    {
      id: 4,
      name: "PayPanda",
      domain: "Fintech",
      description: "A scalable fintech platform enabling AEPS, DMT, and recharge services with secure role-based access for retailers and distributors. Includes a LangChain assistant that answers payment-status questions.",
      url: "https://paypanda.in/",
      image: paypanda1,
      techStack: ["React.js", "Node.js", "Python", "LangChain", "GraphQL", "MongoDB", "JWT", "OAuth2"],
      impact: "Improved performance by 15% with scalable UI architecture and reduced API calls using GraphQL",
    },
    {
      id: 5,
      name: "PayPanda Admin",
      domain: "Fintech",
      description: "Advanced admin dashboard for managing PayPanda operations with role-based dashboards, multi-bank integrations, and real-time transaction tracking.",
      url: "https://admin.paypanda.in/",
      image: paypanda2,
      techStack: ["React", "Chart.js", "Node.js", "PostgreSQL"],
      impact: "Real-time monitoring of 50K+ users with secure authentication system",
    },
    {
      id: 6,
      name: "OnePip",
      domain: "Fintech",
      description: "A real-time trading platform with portfolio tracking, live market data, and WebSocket-based streaming for millisecond updates.",
      url: "https://onepip.app/",
      image: onepip,
      techStack: ["React.js", "Node.js", "MongoDB", "WebSockets", "GraphQL"],
      impact: "Reduced network calls by 40% with real-time system delivering millisecond updates",
    },
  ],
  telecom: [
    {
      id: 7,
      name: "Credo Mobile",
      domain: "Telecom",
      description: "Progressive mobile carrier platform offering ethical and sustainable wireless services with advanced plan management.",
      url: "https://www.credomobile.com/",
      image: credo,
      techStack: ["React", "Node.js", "Stripe", "Twilio API"],
      impact: "Serving 100K+ customers with automated billing system",
    },
    {
      id: 8,
      name: "Midco",
      domain: "Telecom",
      description: "Full-service telecommunications platform providing internet, TV, and phone services with self-service customer portal.",
      url: "https://midco.com/",
      image: midco,
      techStack: ["React", "TypeScript", "GraphQL", "AWS"],
      impact: "Reduced customer support calls by 40% with self-service",
    },
    {
      id: 9,
      name: "Trump Mobile",
      domain: "Telecom",
      description: "Mobile carrier platform with streamlined plan selection, account management, and payment processing.",
      url: "https://trumpmobile.com/",
      image: trump,
      techStack: ["React", "Node.js", "Express", "MySQL"],
      impact: "Optimized checkout flow increased conversions by 35%",
    },
    {
      id: 10,
      name: "HBC Mobile",
      domain: "Telecom",
      description: "Community-focused mobile service platform with family plan management and usage tracking features.",
      url: "https://mobile.hbci.com/",
      image: hbc,
      techStack: ["React", "Redux", "Node.js", "MongoDB"],
      impact: "Handles 50K+ active subscribers with real-time usage data",
    },
    {
      id: 11,
      name: "Flash Mobile",
      domain: "Telecom",
      description: "Modern mobile carrier with transparent pricing, instant plan activation, and user-friendly account management.",
      url: "https://www.flashmobile.com/plans",
      image: flash,
      techStack: ["Next.js", "Tailwind", "Node.js", "Stripe"],
      impact: "Instant plan activation with automated provisioning",
    },
  ],
  ai_enterprise: [
    {
      id: 12,
      name: "Averti System",
      domain: "IoT / Enterprise",
      description: "Smart Gas & Fire Safety System that detects LPG leaks, carbon monoxide, smoke and fire - alerts you in under 2 seconds for homes, restaurants, and industries.",
      url: "https://life.avertisystems.com",
      image: null,
      techStack: ["React", "Python", "IoT", "Real-time Alerts"],
      impact: "24/7 monitoring with 4 hazard types detection and 100% wireless system",
    },
    {
      id: 13,
      name: "Client Averti",
      domain: "AI / Enterprise",
      description: "Enterprise client management platform with AI-driven analytics, reporting, and workflow automation for Averti systems.",
      url: "https://client.avertisystems.com/",
      image: null,
      techStack: ["React", "Node.js", "MongoDB", "ML Models"],
      impact: "Automated 70% of manual workflows with AI assistance",
    },
  ],
  crm: [
    {
      id: 14,
      name: "IBO Auction",
      domain: "E-Commerce",
      description: "Real-time bidding platform enabling users to participate in live auctions with secure transactions, dynamic price updates, and real-time UI updates.",
      url: "https://ibo.auction/",
      image: ibo,
      techStack: ["React.js", "Node.js", "REST APIs", "WebSockets"],
      impact: "Built real-time bidding system with improved user engagement and scalable frontend",
    },
  ],
};

// Skills from the resume, grouped by area. GenAI first.
export const skills = [
  // GenAI & Agents
  { name: "OpenAI API", category: "GenAI & Agents", level: "Expert" },
  { name: "LangChain", category: "GenAI & Agents", level: "Expert" },
  { name: "RAG", category: "GenAI & Agents", level: "Expert" },
  { name: "Embeddings", category: "GenAI & Agents", level: "Advanced" },
  { name: "Vector Databases", category: "GenAI & Agents", level: "Advanced" },
  { name: "Prompt Engineering", category: "GenAI & Agents", level: "Expert" },
  { name: "Function / Tool Calling", category: "GenAI & Agents", level: "Expert" },
  { name: "Agentic Workflows", category: "GenAI & Agents", level: "Expert" },

  // Frontend
  { name: "React.js", category: "Frontend", level: "Expert" },
  { name: "Next.js", category: "Frontend", level: "Expert" },
  { name: "TypeScript", category: "Frontend", level: "Advanced" },
  { name: "JavaScript (ES6+)", category: "Frontend", level: "Expert" },
  { name: "Redux", category: "Frontend", level: "Advanced" },
  { name: "Tailwind CSS", category: "Frontend", level: "Expert" },
  { name: "Material UI", category: "Frontend", level: "Advanced" },
  { name: "Ant Design", category: "Frontend", level: "Advanced" },

  // Backend & APIs
  { name: "Node.js", category: "Backend", level: "Expert" },
  { name: "Express.js", category: "Backend", level: "Expert" },
  { name: "NestJS", category: "Backend", level: "Advanced" },
  { name: "Python", category: "Backend", level: "Expert" },
  { name: "REST APIs", category: "Backend", level: "Expert" },
  { name: "GraphQL", category: "Backend", level: "Advanced" },
  { name: "WebSockets", category: "Backend", level: "Advanced" },

  // Database
  { name: "MongoDB", category: "Database", level: "Advanced" },
  { name: "SQL", category: "Database", level: "Advanced" },

  // Security
  { name: "JWT", category: "Security", level: "Expert" },
  { name: "OAuth2", category: "Security", level: "Advanced" },
  { name: "RBAC", category: "Security", level: "Expert" },
  { name: "AES-256", category: "Security", level: "Advanced" },

  // Cloud & DevOps
  { name: "AWS", category: "Cloud & DevOps", level: "Advanced" },
  { name: "Azure App Service", category: "Cloud & DevOps", level: "Advanced" },
  { name: "Docker", category: "Cloud & DevOps", level: "Advanced" },
  { name: "GitHub Actions", category: "Cloud & DevOps", level: "Advanced" },
  { name: "CI/CD", category: "Cloud & DevOps", level: "Advanced" },
];

// Shown in the About section.
export const highlightSkills = [
  "OpenAI API",
  "LangChain",
  "RAG",
  "Agentic Workflows",
  "Next.js",
  "React.js",
  "Node.js",
  "Python",
];

// Newest first. Matches Resume23333.pdf.
export const experience = [
  {
    company: "Vcare",
    role: "Full Stack Developer",
    range: "Oct 2025 — Present",
    tags: ["Telecom & Payments", "GenAI"],
    bullets: [
      "Build React.js and Next.js customer dashboards for telecom and VoIP platforms that show real-time usage data.",
      "Integrate telecom and payment APIs so live usage and payment status render on those dashboards.",
      "Build Python services for API data handling and dashboard workflows behind the React.js and Next.js UI.",
      "Add GenAI on live usage and payment data with the OpenAI API, LangChain, and tool calling for usage summaries and payment-status answers.",
    ],
  },
  {
    company: "Enixo Corporate Solutions",
    role: "Full Stack Developer",
    range: "Dec 2024 — Oct 2025",
    tags: ["GenAI", "E-Learning"],
    bullets: [
      "Built SkillGenix with Python, NestJS, and React.js using the OpenAI API, LangChain, and multi-step tool-calling agents for learning content and recommendations.",
      "Applied RAG and prompt engineering in SkillGenix so recommendations stay grounded in course content.",
      "Developed React.js applications on REST and GraphQL APIs for telecom and service-based platforms.",
      "Built secure client portals with JWT authentication and role-based access control (RBAC).",
    ],
  },
  {
    company: "PayPanda",
    role: "Full Stack Developer",
    range: "Jun 2024 — Nov 2024",
    tags: ["Fintech"],
    bullets: [
      "Built full stack fintech dashboards with React.js, Node.js, Redux, and Python for AEPS, DMT, wallet, and recharge, with role-based views for Retailers and Distributors.",
      "Built Python, OpenAI API, and LangChain assistant features that answer payment-status questions.",
      "Built an OAuth2 admin portal from scratch and reduced its page-load time by 15%.",
      "Deployed with Docker and GitHub Actions on Azure App Service.",
    ],
  },
  {
    company: "Tech Aura Private Limited",
    role: "Full Stack Developer",
    range: "Apr 2022 — Jun 2024",
    tags: ["CRM & Telecom"],
    bullets: [
      "Built CRM and telecom screens with React.js and Node.js, backed by REST APIs, including reusable React.js components.",
      "Delivered responsive interfaces for mobile, tablet, and desktop.",
      "Built a Python and OpenAI helper that summarizes service records and answers common support questions.",
    ],
  },
];

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/parimaldhruv7", icon: "github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/parimalsrivastav", icon: "linkedin" },
  { name: "Email", url: "mailto:parimaldhruv7@gmail.com", icon: "mail" },
];

export const personalInfo = {
  name: "Parimal Srivastav",
  title: "GenAI & Full Stack Engineer",
  tagline: "Forward deployed engineer building production RAG systems, LLM agents, and full-stack AI products",
  email: "parimaldhruv7@gmail.com",
  phone: "+91 7985724785",
  location: "Noida, India",
  resumeUrl: "/resume.pdf",
  // Set REACT_APP_CAL_URL in your build environment to your Cal.com link.
  bookingUrl: process.env.REACT_APP_CAL_URL || "#contact",
  availability: "Available for GenAI & full-stack projects",
};
