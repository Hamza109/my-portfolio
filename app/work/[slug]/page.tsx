import type { Metadata } from "next";
import { DM_Sans, Inter, Outfit, Syne } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/case-studies";
import { profile } from "@/lib/data";
import styles from "./case-study.module.css";

// Per-project typefaces from Hamza's previous portfolio: each case study
// page is themed after the product itself.
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", preload: false });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", preload: false });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", preload: false });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", preload: false });

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title} case study — Hamza Hamal`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { type: "article", url: `/work/${project.slug}`, title, description: project.summary, images: project.images?.[0] ? [project.images[0].src] : ["/og-image.png"] },
    twitter: { card: "summary_large_image", title, description: project.summary, images: project.images?.[0] ? [project.images[0].src] : ["/og-image.png"] },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const facts = ([
    ["Role", project.role],
    ["Context", project.context],
    ["Employment dates", project.period],
    ["Industry", project.industry],
  ] as [string, string | undefined][]).filter((f): f is [string, string] => Boolean(f[1]));

  const heroImage = project.images?.[0];

  return (
    <div data-theme={project.theme ?? "portfolio"} className={`${styles.page} ${syne.variable} ${outfit.variable} ${inter.variable} ${dmSans.variable}`}>
      <nav className={styles.topbar}>
        <Link href="/">← HamzaOS desktop</Link>
        <span>{profile.name} · {profile.role}</span>
      </nav>
      <main>
        <header className={styles.hero}>
          <div className={`${styles.container} ${styles.heroInner ?? ""}`}>
            <Link href="/" className={styles.back}>Back to all work</Link>
            <h1 className={styles.title}>{project.title}</h1>
            {project.tagline && <p className={styles.tagline}>{project.tagline}</p>}
            <p className={styles.summary}>{project.summary}</p>
            <dl className={styles.facts}>
              {facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            {project.url && (
              <div className={styles.actions}>
                <a href={project.url} target="_blank" rel="noreferrer" className={styles.button}>
                  Visit {new URL(project.url).hostname.replace("www.", "")} ↗
                </a>
              </div>
            )}
          </div>
        </header>

        <div className={`${styles.container} ${styles.body}`}>
          <div className={styles.visual} style={{ maxWidth: 896, marginInline: "auto" }}>
            {heroImage ? (
              <Image src={heroImage.src} alt={heroImage.alt} width={1280} height={800} sizes="(min-width: 768px) 896px, 100vw" style={{ width: "100%", height: "auto", aspectRatio: "16/10", objectFit: "cover", objectPosition: "top" }} priority />
            ) : (
              <ol aria-label={`${project.title} workflow`} className={styles.flow}>
                {project.flow.map((step, i) => (
                  <li key={step}><b>{i + 1}</b>{step}</li>
                ))}
              </ol>
            )}
          </div>

          {project.overview.length > 0 && (
            <section className={styles.section}>
              <h2>Overview</h2>
              {project.overview.map((p) => <p key={p}>{p}</p>)}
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
                {project.features.map((f) => (
                  <div key={f.title} className={styles.panel}><h3>{f.title}</h3><p>{f.text}</p></div>
                ))}
              </div>
            )}
          </section>

          {project.images && project.images.length > 1 && (
            <section className={styles.section}>
              <h2>Inside the product</h2>
              <div className={styles.grid}>
                {project.images.slice(1).map((image) => (
                  <a key={image.src} href={image.src} target="_blank" rel="noreferrer" className={styles.visual}>
                    <Image src={image.src} alt={image.alt} width={1280} height={800} sizes="(min-width: 768px) 560px, 100vw" style={{ width: "100%", height: "auto" }} />
                  </a>
                ))}
              </div>
            </section>
          )}

          <section className={styles.section}>
            <h2>Architecture</h2>
            <p>{project.architecture}</p>
          </section>

          <section className={`${styles.section} ${styles.outcome}`}>
            <h2>Outcome</h2>
            <p>{project.outcome}</p>
          </section>

          <section className={styles.section}>
            <h2>Technology</h2>
            <ul className={styles.stack}>
              {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Want to talk through this work?</h2>
            <div className={styles.actions}>
              <a href={`mailto:${profile.email}`} className={styles.button}>Email Hamza</a>
              <Link href="/" className={styles.button}>Back to HamzaOS</Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
