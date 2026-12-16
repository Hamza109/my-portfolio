import { Bot, Database, ShieldCheck, Smartphone } from "lucide-react";
import type { Capability, NavItem, SkillGroup } from "@/components/home/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Work", href: "/#projects" },
  { label: "Experience", href: "/#journey" },
  { label: "About", href: "/#about-me" },
  { label: "Contact", href: "/#contact" },
  { label: "Resume", href: "/resume.pdf" },
];

export const CAPABILITIES: Capability[] = [
  {
    title: "Mobile",
    text: "All-Cures and INRDeals on Android and iOS, with chat, push notifications and payments.",
    icon: Smartphone,
  },
  {
    title: "Web & backend",
    text: "WOLFX and Elite Chauffeurs, from storefront and booking form to API, database and admin.",
    icon: Database,
  },
  {
    title: "Access & approvals",
    text: "District-scoped roles in Counsel Fees, where bill processing became about 80% faster.",
    icon: ShieldCheck,
  },
  {
    title: "AI tooling",
    text: "Legal document search in E-Nyaya Sarthi, and token telemetry for coding agents at TCS.",
    icon: Bot,
  },
];

const icon = (name: string) => `/stack-icons/${name}.svg`;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Mobile",
    evidence: "Since 2021: All-Cures, INRDeals, E-Nyaya Sarthi",
    skills: [
      { name: "React Native", icon: icon("react-native") },
      { name: "Expo", icon: icon("expo") },
      { name: "Redux Toolkit", icon: icon("redux") },
      { name: "Firebase", icon: icon("firebase") },
      { name: "EAS Build" },
    ],
  },
  {
    name: "Web",
    evidence: "WOLFX, Elite Chauffeurs, Counsel Fees",
    skills: [
      { name: "Next.js", icon: icon("nextjs") },
      { name: "React.js", icon: icon("react") },
      { name: "TypeScript", icon: icon("typescript") },
      { name: "TanStack Query" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    name: "Backend",
    evidence: "WOLFX, Elite Chauffeurs, College Dwarka",
    skills: [
      { name: "Node.js", icon: icon("nodejs") },
      { name: "NestJS" },
      { name: "Express.js", icon: icon("expressjs") },
      { name: "Laravel", icon: icon("laravel") },
      { name: "Prisma ORM", icon: icon("prisma") },
      { name: "PostgreSQL" },
      { name: "MySQL", icon: icon("mysql") },
      { name: "REST APIs", icon: icon("rest") },
      { name: "WebSockets", icon: icon("websockets") },
      { name: "JWT", icon: icon("jwt") },
    ],
  },
  {
    name: "Data/AI",
    evidence: "Tokenomics Platform, E-Nyaya Sarthi",
    skills: [
      { name: "RAG" },
      { name: "Qdrant", icon: icon("qdrant") },
      { name: "FastAPI", icon: icon("fastapi") },
      { name: "OpenAI API", icon: icon("openai") },
      { name: "Claude Code" },
      { name: "Knowledge graphs" },
    ],
  },
  {
    name: "DevOps",
    evidence: "Tokenomics Platform, WOLFX, E-Nyaya Sarthi",
    skills: [
      { name: "Docker", icon: icon("docker") },
      { name: "GitHub Actions", icon: icon("github-actions") },
      { name: "Cloudflare R2" },
      { name: "OpenTelemetry" },
    ],
  },
];
