import Link from "next/link";
import type { Employer, Project, education as educationData } from "@/lib/portfolio-data";

interface JourneySectionProps {
  employers: Employer[];
  projects: Project[];
  education: typeof educationData;
}

export function JourneySection({ employers, projects, education }: JourneySectionProps) {
  const independent = projects.filter((project) => !project.employerId);

  return (
    <section id='journey' className='container flex flex-col gap-8 py-16 md:py-24'>
      <div>
        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-violet-300'>
          Experience
        </p>
        <h2 className='mt-3 font-display text-3xl text-slate-50 md:text-4xl'>
          Experience & education.
        </h2>
      </div>

      <ol className='relative space-y-5 border-l-2 border-sky-400/40 pl-6'>
        {employers.map((employer) => (
          <li key={employer.id} className='relative'>
            <span
              aria-hidden
              className='absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-amber-300 ring-4 ring-slate-900'
            />
            <div className='rounded-2xl border border-white/10 bg-slate-950/60 p-5'>
              <div className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
                <h3 className='font-display text-xl text-slate-50'>{employer.name}</h3>
                <p className='text-sm text-slate-300'>{employer.period}</p>
              </div>
              <p className='mt-1 text-sm font-semibold text-amber-200'>
                {employer.role} · {employer.location}
              </p>
              <ul className='mt-4 space-y-3'>
                {projects
                  .filter((project) => project.employerId === employer.id)
                  .map((project) => (
                    <li key={project.slug} className='text-[15px] leading-relaxed text-slate-300'>
                      <Link
                        href={`/work/${project.slug}`}
                        className='font-semibold text-slate-50 underline decoration-sky-300/50 underline-offset-4 hover:decoration-sky-300'
                      >
                        {project.title}
                      </Link>
                      <span className='block'>{project.outcome}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className='grid gap-5 md:grid-cols-2'>
        <div className='rounded-2xl border border-white/10 bg-slate-950/60 p-5'>
          <h3 className='font-display text-xl text-slate-50'>Independent projects</h3>
          <ul className='mt-3 space-y-2 text-[15px] text-slate-300'>
            {independent.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  className='font-semibold text-slate-50 underline decoration-sky-300/50 underline-offset-4 hover:decoration-sky-300'
                >
                  {project.title}
                </Link>
                {project.industry && ` · ${project.industry}`}
              </li>
            ))}
          </ul>
        </div>
        <div className='rounded-2xl border border-white/10 bg-slate-950/60 p-5'>
          <h3 className='font-display text-xl text-slate-50'>{education.school}</h3>
          <p className='mt-3 text-[15px] text-slate-300'>{education.degree}</p>
          <p className='mt-1 text-sm text-slate-300'>{education.period}</p>
        </div>
      </div>
    </section>
  );
}
