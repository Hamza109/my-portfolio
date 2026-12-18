export const profile = {
  name: "Hamza Hamal",
  role: "Full Stack Developer | AI Agents & Tooling",
  location: "Bengaluru, Karnataka, India",
  email: "hamalhamza@gmail.com",
  phone: "+91 94191 14719",
  github: "https://github.com/Hamza109",
  linkedin: "https://www.linkedin.com/in/hamza-hamal/",
  availability: "Open to full-time & contract roles",
  summary:
    "Full Stack Developer with 5+ years shipping production mobile and web apps for government, healthcare and e-commerce clients, now building AI agent tooling and token optimization for AI coding assistants at TCS. React Native and Next.js on the front end; Node.js, NestJS and FastAPI on the back end; plus Stripe payments and RAG-based AI search.",
  metrics: [
    { value: "60–80%", label: "fewer agent searches with knowledge graph" },
    { value: "18%", label: "fewer input tokens (up to)" },
    { value: "~80%", label: "faster bill processing" },
    { value: "5+", label: "years shipping production apps" },
  ],
};

export type ProjectCategory = "Mobile" | "Web" | "AI";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  categories: ProjectCategory[];
  link?: string;
  highlight?: string;
}

export const projects: Project[] = [
  {
    slug: "tokenomics",
    name: "Tokenomics Platform",
    tagline: "Token optimization for AI coding agents (TCS)",
    description:
      "Platform that optimizes token usage for Claude Code by combining a verified code knowledge graph, document retrieval (RAG) and request compression, with an OpenTelemetry dashboard tracking tokens, cost, model usage and tool calls per session. Benchmarked at 60–80% fewer searches, up to 18% fewer input tokens and 21–37% faster answers with no loss in accuracy; on a large monorepo it found all 10 callers of a widely used function in one call, where the standard agent found only 38%.",
    stack: ["Claude Code", "OpenTelemetry", "Graphify", "code-review-graph", "RAG", "Headroom", "Knowledge Graphs"],
    categories: ["AI"],
    highlight: "60–80% fewer searches, up to 18% fewer tokens",
  },
  {
    slug: "wolfx",
    name: "WOLFX",
    tagline: "Full-stack e-commerce platform",
    description:
      "Indian streetwear store with a responsive storefront and admin dashboard for products, collections, media and orders. Migrated 784 media assets from Supabase to Cloudflare R2 and optimized image delivery with responsive WebP conversion and caching.",
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "TanStack Query", "Cloudflare R2"],
    categories: ["Web"],
    link: "https://wolfx.in",
    highlight: "784 assets migrated to Cloudflare R2",
  },
  {
    slug: "e-nyaya-sarthi",
    name: "E-Nyaya Sarthi",
    tagline: "AI-based legal services platform",
    description:
      "Mobile + web platform serving citizens across J&K. Owned 12+ modules including Legal Aid, Case Search and an AI chatbot. Built a RAG pipeline on Qdrant for semantic search over legal documents with sub-3s responses and >85% answer accuracy.",
    stack: ["React Native", "Expo", "TypeScript", "Laravel", "FastAPI", "Qdrant", "Docker"],
    categories: ["Mobile", "Web", "AI"],
    highlight: ">85% RAG accuracy, sub-3s responses",
  },
  {
    slug: "counsel-fees",
    name: "Counsel Fee Management System",
    tagline: "Role-based administration platform",
    description:
      "Digitized a paper-based counsel fee process with hierarchical RBAC, workload distribution and district-scoped data access, enabling same-day verification.",
    stack: ["React", "TypeScript", "Vite", "React Query"],
    categories: ["Web"],
    highlight: "~80% faster bill processing",
  },
  {
    slug: "elite-chauffeurs",
    name: "Elite Chauffeurs",
    tagline: "Full-stack booking platform",
    description:
      "Chauffeur booking platform with airport transfers, hourly hire, a configurable pricing engine, Google Places/Distance Matrix fare estimation, Stripe Checkout with webhook verification, and an authenticated admin dashboard.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "NestJS", "PostgreSQL", "Prisma", "Stripe"],
    categories: ["Web"],
    link: "https://www.elitechauffeursmanchester.com/",
    highlight: "Stripe payments + pricing engine",
  },
  {
    slug: "inrdeals",
    name: "INRDeals",
    tagline: "Rewards-based e-commerce app",
    description:
      "Cross-platform app combining coupon aggregation, store comparison and scratch-card rewards, with OTP/Google SSO sign-in, in-app WebView order detection and automated UPI cashback payouts.",
    stack: ["React Native", "Redux", "Firebase", "MSG91", "Google SSO", "UPI", "AdMob"],
    categories: ["Mobile"],
    highlight: "Automated UPI cashback payouts",
  },
  {
    slug: "all-cures",
    name: "All-Cures",
    tagline: "Healthcare app (Android & iOS)",
    description:
      "Led end-to-end development of a healthcare app with real-time patient–provider chat, WebSocket/FCM notifications, and CCAvenue + Razorpay payments with validation and retry logic. Reduced app load time by ~35%.",
    stack: ["React Native", "Redux", "Firebase", "WebSockets", "Razorpay", "CCAvenue"],
    categories: ["Mobile"],
    highlight: "~35% faster app load time",
  },
  {
    slug: "college-dwarka",
    name: "College Dwarka",
    tagline: "Career guidance & lead management platform",
    description:
      "Multi-module lead management system with JWT auth, role-based access, WebSocket real-time notifications, and server-side pagination/filtering for large lead lists. Reduced API latency by 40%.",
    stack: ["React", "Node.js", "Express", "Prisma", "MySQL", "JWT", "WebSockets"],
    categories: ["Web"],
    link: "http://collegedwarka.com",
    highlight: "40% lower API latency",
  },
];

export const experience = [
  {
    company: "Tata Consultancy Services (TCS)",
    location: "Bengaluru, Karnataka",
    role: "IT Analyst",
    period: "Apr 2026 – Present",
    points: [
      "Tokenomics Platform: token optimization for Claude Code via a verified code knowledge graph, RAG document retrieval and request compression.",
      "Building an OpenTelemetry dashboard tracking tokens, cost, model usage and tool calls per session, showing before-and-after impact.",
      "Benchmarked 60–80% fewer searches, up to 18% fewer input tokens and 21–37% faster answers, with no loss in accuracy.",
      "On a large monorepo, the graph found all 10 callers of a widely used function in one call, where the standard agent found only 38%.",
      "AI-Assisted Development Research: custom agents and reusable skills for GitHub Copilot, Kiro, Cursor and Claude; spec-driven development and agent orchestration patterns.",
    ],
  },
  {
    company: "SISL Infotech",
    location: "Jammu, J&K",
    role: "Full Stack Developer",
    period: "Oct 2025 – Mar 2026",
    points: [
      "E-Nyaya Sarthi: owned 12+ modules of an AI legal services platform (mobile + web) for citizens across J&K.",
      "Built a RAG pipeline on Qdrant with sub-3s semantic search and >85% answer accuracy.",
      "Counsel Fee Management: digitized paper-based billing, cutting processing time by ~80%.",
      "Improved app responsiveness by 25%; cut frontend–backend integration issues by 40%.",
    ],
  },
  {
    company: "Krishrad Innovations Pvt Ltd",
    location: "Jammu, J&K",
    role: "Full Stack & React Native Developer",
    period: "Oct 2024 – Jul 2025",
    points: [
      "INRDeals: rewards e-commerce app with scratch cards, OTP/Google SSO and automated UPI cashback.",
      "College Dwarka: lead management platform (React, Node.js, Prisma, MySQL) with real-time notifications.",
      "Reduced API latency by 40% through query optimization, indexing and caching.",
    ],
  },
  {
    company: "Etherium Technologies Pvt Ltd",
    location: "Jammu, J&K",
    role: "React Native Developer",
    period: "Feb 2021 – Sep 2024",
    points: [
      "All-Cures: led end-to-end development of a cross-platform healthcare app for Android & iOS.",
      "Real-time chat and notifications via WebSockets and Firebase Cloud Messaging.",
      "Integrated CCAvenue and Razorpay payments; reduced app load time by ~35%.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Mobile & Frontend",
    items: ["React Native", "Expo", "EAS Build/Submit", "React.js", "Next.js", "TypeScript", "Redux Toolkit", "TanStack Query", "Tailwind CSS", "NativeWind"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "Laravel 10", "FastAPI", "Prisma ORM", "MySQL", "PostgreSQL", "REST APIs", "WebSockets / Socket.io", "Stripe", "Google Maps APIs"],
  },
  { group: "AI & Search", items: ["RAG", "Qdrant", "Semantic search", "OpenAI API", "Knowledge graphs", "AI agents", "Agent orchestration", "Spec-driven development"] },
  { group: "AI Coding Tools", items: ["Claude Code", "GitHub Copilot", "Kiro", "Cursor"] },
  { group: "Security", items: ["JWT", "RBAC", "Input validation & sanitization"] },
  { group: "DevOps & Tools", items: ["Docker", "Cloudflare R2", "OpenTelemetry", "Git", "GitHub Actions", "Postman", "ESLint"] },
  { group: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "PHP", "Python"] },
];

export const education = {
  school: "Lovely Professional University",
  location: "Phagwara, Punjab",
  degree: "Bachelor of Technology, Computer Science",
  period: "Aug 2016 – May 2020",
};
