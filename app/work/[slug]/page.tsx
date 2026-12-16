import type { Metadata } from "next";
import { DM_Sans, Inter, Outfit, Syne } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/home/ProjectVisual";
import { TopNav } from "@/components/home/TopNav";
import { NAV_ITEMS } from "@/components/home/constants";
import { portfolioData, projects } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import styles from "./case-study.module.css";

// Not preloaded: each page only uses its own product's typeface.
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", preload: false });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", preload: false });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", preload: false });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", preload: false });

interface CaseStudyProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: CaseStudyProps): Metadata {
  const project = projects.find(({ slug }) => slug === params.slug);
  if (!project) return {};

  const url = `/work/${project.slug}`;
  const title = `${project.title} case study`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: project.summary,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: ["/opengraph-image"],
    },
  };
}

export default function CaseStudyPage({ params }: CaseStudyProps) {
  const project = projects.find(({ slug }) => slug === params.slug);
  if (!project) notFound();

  const facts = [
    ["Role", project.role],
    ["Context", project.context],
    ["Employment dates", project.period],
    ["Industry", project.industry],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  return (
    <div
      data-theme={project.theme ?? "portfolio"}
      className={cn(
        styles.page,
        syne.variable,
        outfit.variable,
        inter.variable,
        dmSans.variable
      )}
    >
      <TopNav
        name={portfolioData.name}
        navItems={NAV_ITEMS}
        contact={portfolioData.contact}
      />
      <main>
        <header className={styles.hero}>
          <div className={cn("container", styles.heroInner)}>
            <Link href='/#projects' className={styles.back}>
              Back to all work
            </Link>
            <h1 className={styles.title}>{project.title}</h1>
            {project.tagline && <p className={styles.tagline}>{project.tagline}</p>}
            <p className={styles.summary}>{project.summary}</p>
            <dl className={styles.facts}>
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {project.url && (
              <div className={styles.actions}>
                <a href={project.url} target='_blank' rel='noreferrer' className={styles.button}>
                  Visit {new URL(project.url).hostname.replace("www.", "")}
                </a>
              </div>
            )}
          </div>
        </header>

        <div className={cn("container", styles.body)}>
          <div className={cn(styles.visual, "mx-auto max-w-4xl")}>
            <ProjectVisual project={project} />
          </div>

          {project.overview.length > 0 && (
            <section className={styles.section}>
              <h2>Overview</h2>
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          )}

          <section className={styles.section}>
            <h2>Problem</h2>
            <p>{project.problem}</p>
          </section>

          <section className={styles.section}>
            <h2>What I built</h2>
            <p>{project.ownership}</p>
            {project.features && (
              <div className={styles.grid}>
                {project.features.map((feature) => (
                  <div key={feature.title} className={styles.panel}>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {project.images && project.images.length > 1 && (
            <section className={styles.section}>
              <h2>Inside the product</h2>
              <div className={styles.grid}>
                {project.images.slice(1).map((image) => (
                  <a
                    key={image.src}
                    href={image.src}
                    target='_blank'
                    rel='noreferrer'
                    className={styles.visual}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={1280}
                      height={800}
                      sizes='(min-width: 768px) 560px, 100vw'
                      className='h-auto w-full'
                    />
                  </a>
                ))}
              </div>
            </section>
          )}

          <section className={styles.section}>
            <h2>Architecture</h2>
            <p>{project.architecture}</p>
          </section>

          <section className={cn(styles.section, styles.outcome)}>
            <h2>Outcome</h2>
            <p>{project.outcome}</p>
          </section>

          <section className={styles.section}>
            <h2>Technology</h2>
            <ul className={styles.stack}>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Want to talk through this work?</h2>
            <div className={styles.actions}>
              <a href={`mailto:${portfolioData.contact.email}`} className={styles.button}>
                Email Hamza
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
