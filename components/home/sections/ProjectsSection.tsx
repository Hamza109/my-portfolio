import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectVisual } from "@/components/home/ProjectVisual";
import type { Project } from "@/lib/portfolio-data";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section id='projects' className='container flex flex-col gap-8 py-16 md:py-24'>
      <div>
        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-amber-300'>
          Selected work
        </p>
        <h2 className='mt-3 font-display text-3xl text-slate-50 md:text-4xl'>
          Real systems, not just shots.
        </h2>
        <p className='mt-3 max-w-xl text-[15px] text-slate-300'>
          Open any project to see the problem, what I built and how it works.
        </p>
      </div>

      <div className='grid gap-5 md:grid-cols-2'>
        {projects.map((project) => (
          <article
            key={project.slug}
            className='group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 transition focus-within:border-sky-300/60 hover:border-sky-300/40'
          >
            <ProjectVisual project={project} />
            <div className='flex flex-1 flex-col p-5'>
              <p className='text-[13px] text-slate-300'>
                {project.context}
                {project.period && ` · ${project.period}`}
              </p>
              <h3 className='mt-1 font-display text-2xl text-slate-50'>{project.title}</h3>
              <p className='mt-1 text-[13px] font-medium text-sky-200'>{project.role}</p>
              <p className='mt-3 text-sm leading-relaxed text-slate-300'>{project.summary}</p>
              <p className='mt-3 text-sm font-medium leading-relaxed text-amber-200'>
                {project.outcome}
              </p>
              <Link
                href={`/work/${project.slug}`}
                className='mt-auto inline-flex min-h-11 items-center gap-2 pt-3 text-sm font-semibold text-white underline-offset-4 after:absolute after:inset-0 group-hover:underline'
              >
                Read {project.title} case study
                <ArrowRight aria-hidden className='h-4 w-4' />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
