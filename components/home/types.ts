import type { LucideIcon } from "lucide-react";
import type { portfolioData } from "@/lib/portfolio-data";

export interface NavItem {
  label: string;
  href: string;
}

export interface Capability {
  title: string;
  text: string;
  icon: LucideIcon;
}

export interface SkillGroup {
  name: string;
  evidence: string;
  skills: { name: string; icon?: string }[];
}

export type PortfolioData = typeof portfolioData;
export type PortfolioContact = PortfolioData["contact"];
