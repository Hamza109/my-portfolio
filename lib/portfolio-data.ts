export const siteUrl = "https://hamza-hamal.vercel.app";

export const portfolioData = {
  name: "Hamza Hamal",
  role: "Full Stack Developer | AI Agents & Tooling",
  location: "Bengaluru, India",
  availability: "Open to full-time and contract roles",
  logistics: "Notice period and work mode: ask me",
  tagline:
    "I build mobile apps and the web systems behind them, from patient chat in All-Cures to inventory and checkout for WOLFX.",
  intro:
    "I’ve shipped production software since February 2021. At TCS I now work on token optimization and telemetry for AI coding agents.",
  stats: [
    { label: "Since Feb 2021", value: "5+ years" },
    { label: "Mobile", value: "iOS + Android" },
    { label: "Bill processing", value: "~80% faster" },
    { label: "Case studies", value: "8" },
  ],
  contact: {
    phone: "+91 9419114719",
    email: "hamalhamza@gmail.com",
    github: "https://github.com/Hamza109",
    linkedin: "https://www.linkedin.com/in/hamza-hamal/",
  },
};

export interface Employer {
  id: string;
  name: string;
  location: string;
  period: string;
  role: string;
}

export const employers: Employer[] = [
  { id: "tcs", name: "Tata Consultancy Services (TCS)", location: "Bengaluru, Karnataka", period: "Apr 2026 – Present", role: "IT Analyst" },
  { id: "sisl", name: "SISL Infotech", location: "Jammu, J&K", period: "Oct 2025 – Mar 2026", role: "Full Stack Developer" },
  { id: "krishrad", name: "Krishrad Innovations Pvt Ltd", location: "Jammu, J&K", period: "Oct 2024 – Jul 2025", role: "Full Stack & React Native Developer" },
  { id: "etherium", name: "Etherium Technologies Pvt Ltd", location: "Jammu, J&K", period: "Feb 2021 – Sep 2024", role: "React Native Developer" },
];

export const education = {
  school: "Lovely Professional University",
  degree: "Bachelor of Technology, Computer Science",
  period: "Aug 2016 – May 2020",
};

export type CaseStudyTheme = "wolfx" | "elite" | "cures" | "dwarka";

export interface Project {
  slug: string;
  title: string;
  /** Employer name, or "Independent project". */
  context: string;
  employerId?: string;
  period?: string;
  role: string;
  industry?: string;
  tagline?: string;
  /** Homepage card and search description. */
  summary: string;
  overview: string[];
  problem: string;
  ownership: string;
  architecture: string;
  outcome: string;
  features?: { title: string; text: string }[];
  stack: string[];
  flow: string[];
  url?: string;
  images?: { src: string; alt: string }[];
  /** Follows the product's own website; omitted for confidential work. */
  theme?: CaseStudyTheme;
}

const employment = (id: string) => {
  const { name, period, role } = employers.find((employer) => employer.id === id)!;
  return { employerId: id, context: name, period, role };
};

export const projects: Project[] = [
  {
    slug: "wolfx",
    title: "WOLFX",
    context: "Independent project",
    role: "Full-Stack Developer & Product Designer",
    industry: "Fashion & E-Commerce",
    tagline: "Where fashion meets engineering.",
    summary:
      "Designed and developed a premium full-stack streetwear platform featuring an immersive storefront, garment customization, integrated payments and logistics, customer loyalty programs, and comprehensive business management.",
    overview: [
      "WOLFX is a full-stack fashion e-commerce platform designed to combine premium streetwear with an immersive digital shopping experience. The platform features an interactive editorial runway, cinematic transitions, curated collections, and a distinctive visual identity inspired by contemporary fashion and underground streetwear culture.",
      "Beyond the storefront, WOLFX includes a comprehensive administration dashboard, inventory management, secure payment integration, automated shipment processing, customer rewards, and a garment customization studio.",
      "The project brings together creative frontend engineering, scalable backend architecture, and real-world e-commerce operations.",
    ],
    problem:
      "A streetwear store has to feel like an editorial, then behave like a till. Two customers can check out the last item in the same size, so stock must be reserved once, even if a customer retries payment.",
    ownership:
      "I designed the shopping and catalogue workflows, built the Next.js storefront, NestJS API and admin dashboard, and integrated Cashfree payments, cash on delivery and Delhivery shipments. I also handled deployment and media migration.",
    architecture:
      "A PostgreSQL transaction checks the selected variant, reserves stock and creates the order together. A retry key prevents duplicate reservations. Product images are served as cached WebP files from Cloudflare R2, with higher-resolution files for zoom.",
    outcome:
      "The store is live at wolfx.in. I migrated 784 media files from Supabase to Cloudflare R2, verifying file paths and sizes and keeping existing image URLs working.",
    features: [
      { title: "Immersive storefront", text: "Interactive runway navigation, cinematic animations, and editorial product displays." },
      { title: "E-commerce engine", text: "Product catalogs, size variants, inventory management, wishlists, shopping carts, and checkout." },
      { title: "Secure payments", text: "Cashfree integration supporting online payments and cash on delivery." },
      { title: "Logistics integration", text: "Delhivery shipment creation, AWB management, and dispatch notifications." },
      { title: "WOLFX Passport", text: "A customer loyalty and rewards system." },
      { title: "Customization studio", text: "Interactive garment previews with artwork placement, text customization, and fabric colors." },
      { title: "Admin dashboard", text: "Centralized product, order, inventory, media, promotion, and staff management." },
      { title: "Analytics", text: "Customer interaction tracking and e-commerce reporting." },
    ],
    stack: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Prisma ORM", "Docker", "Cloudflare R2", "Cashfree", "Delhivery", "Google Analytics"],
    flow: ["Select size", "Reserve stock", "Confirm order"],
    url: "https://wolfx.in/",
    images: [
      { src: "/work/wolfx-home.webp", alt: "WOLFX storefront with hoodies, a T-shirt and joggers on a dark runway grid" },
      { src: "/work/wolfx-shop.webp", alt: "WOLFX catalogue with collection and size filters" },
      { src: "/work/wolfx-product.webp", alt: "WOLFX hoodie page with size selection and stock status" },
      { src: "/work/wolfx-cart.webp", alt: "WOLFX shopping bag with one hoodie, its size and the order total" },
    ],
    theme: "wolfx",
  },
  {
    slug: "tokenomics",
    title: "Tokenomics Platform",
    ...employment("tcs"),
    summary:
      "A platform that optimizes token usage for Claude Code by combining a verified code knowledge graph, document retrieval and request compression.",
    overview: [],
    problem:
      "AI coding agents spend tokens searching a codebase before they can answer. On a large monorepo, the standard agent found only 38% of the callers of a widely used function.",
    ownership:
      "I contribute to the platform, build its telemetry dashboard and integrated Graphify, code-review-graph, RAG and Headroom, resolving issues across multiple libraries.",
    architecture:
      "A verified code knowledge graph, document retrieval and request compression work together. OpenTelemetry tracks tokens, cost, model usage and tool calls per session, showing the impact of each optimization.",
    outcome:
      "In benchmarks with the knowledge graph, the agent ran 60–80% fewer searches, used up to 18% fewer input tokens and answered 21–37% faster, with no loss in accuracy. The graph found all 10 callers in one call.",
    stack: ["Claude Code", "OpenTelemetry", "Graphify", "code-review-graph", "RAG", "Headroom"],
    flow: ["Question", "Code graph", "Smaller request"],
  },
  {
    slug: "counsel-fees",
    title: "Counsel Fee Management System",
    ...employment("sisl"),
    summary:
      "A role-based platform that turned a paper counsel-fee process into parallel department queues with same-day verification.",
    overview: [],
    problem:
      "Counsel fee bills were processed on paper. Departments needed to work in parallel while keeping clear approval controls.",
    ownership:
      "I designed the role hierarchy and workload distribution, and built the React and TypeScript admin dashboard with district-scoped access and admin oversight.",
    architecture:
      "Typed APIs scope each officer’s view by district. React Query refreshes the affected queues and totals after a decision, so live status analytics stay in sync.",
    outcome: "Cut bill processing time by about 80%, with same-day verification.",
    stack: ["React", "TypeScript", "Vite", "React Query", "RBAC"],
    flow: ["Bill received", "District review", "Verified"],
  },
  {
    slug: "e-nyaya-sarthi",
    title: "E-Nyaya Sarthi",
    ...employment("sisl"),
    summary:
      "An AI-based legal services platform giving citizens of Jammu and Kashmir legal aid, case search and a chatbot on mobile and web.",
    overview: [],
    problem:
      "Citizens across Jammu and Kashmir need legal aid and case information from a phone, including when they are offline.",
    ownership:
      "I owned development of 12+ modules, including Legal Aid, Case Search and the AI chatbot. I also standardized API contracts and containerized the backend services.",
    architecture:
      "The React Native app works offline and syncs with Laravel in real time. FastAPI retrieves relevant legal passages from a Qdrant vector database before the assistant answers.",
    outcome:
      "Semantic search responds in under 3 seconds with over 85% answer accuracy. App responsiveness improved by 25%, and frontend–backend integration issues fell by 40%.",
    stack: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "TanStack Query", "Laravel 10", "FastAPI", "Qdrant", "Docker"],
    flow: ["Question", "Legal sources", "Answer"],
  },
  {
    slug: "elite-chauffeurs",
    title: "Elite Chauffeurs",
    context: "Independent project",
    role: "Full Stack Developer",
    industry: "Chauffeur & Travel",
    tagline: "Chauffeur booking & management platform.",
    summary:
      "A chauffeur booking and management platform featuring instant journey quotes, Google Maps integration, Stripe payments, and an admin dashboard for bookings, fleet, pricing, and content.",
    overview: [
      "A full-stack platform built for a premium Manchester chauffeur business, bringing journey planning, instant quotes, and online payments into one booking experience. Customers can arrange airport transfers, hourly hire, and return journeys, choose a suitable vehicle, and personalise their trip with optional extras.",
      "The platform includes an admin dashboard for managing bookings, fleet details, pricing, media, and blog content, giving the business control over its services and website.",
    ],
    problem:
      "An airport transfer and an hourly hire need different pricing rules. Staff also need to adjust fares for dates, locations and extras, while customers expect an instant quote.",
    ownership:
      "Developed the customer-facing website, backend APIs, database models, and admin dashboard. Integrated mapping, payments, and email services to connect the booking journey from initial quote to payment confirmation.",
    architecture:
      "Google Maps supplies addresses and route distance, and a configurable pricing engine calculates the fare. Stripe webhook signature checks and duplicate-event detection protect booking confirmation.",
    outcome:
      "The platform is live, covering airport transfers, hourly hire and return journeys from quote to online payment and confirmation email.",
    features: [
      { title: "Journey planning", text: "Address autocomplete and route-based distance calculations powered by Google Maps APIs." },
      { title: "Flexible pricing", text: "Distance and hourly rates, optional extras, and location- or date-based discounts and surcharges." },
      { title: "Online checkout", text: "Stripe payments, payment status tracking, and automated booking confirmation emails." },
      { title: "Customer authentication", text: "Account login and email OTP verification." },
      { title: "Business management", text: "Centralised controls for bookings, vehicles, pricing rules, and content." },
      { title: "Search visibility", text: "Dynamic metadata, structured data, canonical URLs, and XML sitemaps." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NestJS", "PostgreSQL", "Prisma", "Stripe", "Google Maps APIs"],
    flow: ["Choose route", "Calculate fare", "Book"],
    url: "https://www.elitechauffeursmanchester.com/en",
    images: [
      { src: "/work/elite-home.webp", alt: "Elite Chauffeurs homepage with a journey booking form" },
      { src: "/work/elite-fleet.webp", alt: "Elite Chauffeurs fleet page showing a luxury sedan" },
    ],
    theme: "elite",
  },
  {
    slug: "all-cures",
    title: "All-Cures",
    ...employment("etherium"),
    industry: "Healthcare",
    tagline: "Real-time patient–provider care on Android and iOS.",
    summary:
      "A cross-platform healthcare app with real-time patient–provider chat, notifications and secure payments.",
    overview: [],
    problem:
      "Patients needed to message providers and pay from one app without losing track of a conversation or a failed transaction.",
    ownership:
      "I led end-to-end development of the React Native app for Android and iOS, including chat, push notifications and payments. The website shown here is the public product site; my work was the mobile app.",
    architecture:
      "WebSockets deliver live messages and Firebase Cloud Messaging handles notifications. CCAvenue and Razorpay payments have transaction validation, error handling and retry logic.",
    outcome:
      "Reduced app load time by about 35% using lazy loading, memoization and streamlined navigation.",
    stack: ["React Native", "Redux", "JavaScript", "React Navigation", "Firebase", "REST APIs", "CCAvenue", "Razorpay"],
    flow: ["Patient chat", "Provider reply", "Notification"],
    url: "https://www.all-cures.com/",
    images: [{ src: "/work/cures-home.webp", alt: "All-Cures public website with trending searches and featured cures" }],
    theme: "cures",
  },
  {
    slug: "inrdeals",
    title: "INRDeals",
    ...employment("krishrad"),
    summary:
      "A rewards-based shopping app for Android and iOS with coupons, store comparison, scratch cards and UPI cashback.",
    overview: [],
    problem:
      "Shoppers browse several stores for offers. A purchase inside a store’s own checkout has to connect back to the shopper’s reward.",
    ownership:
      "I built store comparison, coupon browsing, scratch cards, OTP and Google sign-in, and the link between in-app purchases and cashback.",
    architecture:
      "An in-app WebView detects orders and triggers automated UPI cashback. Firebase handles push notifications and AdMob serves ad placements.",
    outcome: "Delivered automated UPI cashback payouts in one cross-platform app for Android and iOS.",
    stack: ["React Native", "Redux", "Firebase", "MSG91", "Google SSO", "WebView", "UPI", "AdMob"],
    flow: ["Compare", "Detect order", "Cashback"],
  },
  {
    slug: "college-dwarka",
    title: "College Dwarka",
    ...employment("krishrad"),
    industry: "Education",
    tagline: "Career guidance & lead management platform.",
    summary:
      "A career guidance platform with a multi-module lead management system covering the full lead lifecycle.",
    overview: [],
    problem:
      "Career advisers needed to manage every student enquiry from first contact to close, with access limited by role.",
    ownership:
      "I architected and built the lead management system with React, Node.js, Express, Prisma and MySQL, including the REST APIs and role-based access control.",
    architecture:
      "JWT authentication and role checks protect each API. Indexed MySQL queries and caching keep lead data fast, and WebSockets carry live updates.",
    outcome: "Reduced API latency by 40% through query optimization, indexing and caching.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "Prisma ORM", "JWT", "WebSockets", "Chart.js"],
    flow: ["Enquiry", "Filter leads", "Notify adviser"],
    url: "https://collegedwarka.com/",
    images: [{ src: "/work/dwarka-home.webp", alt: "College Dwarka homepage with course categories and exam search" }],
    theme: "dwarka",
  },
];
