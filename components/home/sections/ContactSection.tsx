import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { CopyEmail } from "@/components/home/CopyEmail";
import type { PortfolioData } from "@/components/home/types";

const linkClass =
  "flex min-h-11 items-center gap-3 break-all text-base text-slate-100 underline-offset-4 hover:text-emerald-200 hover:underline";
const iconClass = "h-4 w-4 shrink-0 text-emerald-300";

export function ContactSection({ data }: { data: PortfolioData }) {
  const { contact } = data;

  return (
    <section id='contact' className='container flex flex-col gap-10 pb-10 pt-16 md:pt-24'>
      <div className='grid gap-8 md:grid-cols-2 md:items-start'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300'>
            Contact
          </p>
          <h2 className='mt-3 font-display text-3xl text-slate-50 md:text-4xl'>
            Hiring for mobile, web or AI tooling?
          </h2>
          <dl className='mt-6 space-y-3 text-base'>
            <div>
              <dt className='text-sm text-slate-300'>Target role</dt>
              <dd className='text-slate-50'>{data.role}</dd>
            </div>
            <div>
              <dt className='text-sm text-slate-300'>Based in</dt>
              <dd className='text-slate-50'>{data.location}</dd>
            </div>
            <div>
              <dt className='text-sm text-slate-300'>Availability</dt>
              <dd className='text-slate-50'>
                {data.availability}. {data.logistics}.
              </dd>
            </div>
          </dl>
        </div>

        <div className='rounded-2xl border border-white/10 bg-slate-950/60 p-5 md:p-6'>
          <a href={`mailto:${contact.email}`} className={linkClass}>
            <Mail aria-hidden className={iconClass} />
            {contact.email}
          </a>
          <CopyEmail email={contact.email} />
          <div className='mt-4 border-t border-white/10 pt-3'>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={linkClass}>
              <Phone aria-hidden className={iconClass} />
              {contact.phone}
            </a>
            <a href={contact.linkedin} target='_blank' rel='noreferrer' className={linkClass}>
              <Linkedin aria-hidden className={iconClass} />
              LinkedIn profile
            </a>
            <a href={contact.github} target='_blank' rel='noreferrer' className={linkClass}>
              <Github aria-hidden className={iconClass} />
              GitHub profile
            </a>
          </div>
        </div>
      </div>

      <footer className='border-t border-white/10 pt-5 text-center text-sm text-slate-300'>
        {`© ${new Date().getFullYear()} ${data.name}.`}
      </footer>
    </section>
  );
}
