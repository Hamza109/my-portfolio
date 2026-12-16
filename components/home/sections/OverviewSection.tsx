import Image from "next/image";
import { MapPin, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Capability, PortfolioData } from "@/components/home/types";

interface OverviewSectionProps {
  data: PortfolioData;
  capabilities: Capability[];
}

export function OverviewSection({ data, capabilities }: OverviewSectionProps) {
  return (
    <section
      id='overview'
      className='container flex flex-col justify-center gap-12 pb-20 pt-6 md:pb-24 lg:min-h-[calc(100vh-6rem)]'
    >
      <div className='grid gap-10 lg:grid-cols-12 lg:items-center'>
        <div className='lg:col-span-7'>
          <p className='inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-100'>
            <span aria-hidden className='h-1.5 w-1.5 rounded-full bg-sky-300' />
            {data.role}
          </p>

          <h1 className='mt-5 max-w-4xl font-display text-4xl leading-[1.02] text-white md:text-6xl'>
            I design, architect, and ship{" "}
            <span className='bg-gradient-to-r from-sky-200 via-sky-300 to-emerald-300 bg-clip-text text-transparent'>
              production-ready products
            </span>{" "}
            for web & mobile.
          </h1>

          <p className='mt-6 max-w-2xl text-base text-slate-200'>{data.tagline}</p>
          <p className='mt-3 max-w-2xl text-[15px] text-slate-300'>{data.intro}</p>

          <div className='mt-7 flex flex-wrap items-center gap-3 text-xs text-slate-200'>
            <span className='inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5'>
              <MapPin aria-hidden className='h-3 w-3' />
              {data.location}
            </span>
            <span className='inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1.5 text-emerald-200'>
              <Sparkles aria-hidden className='h-3 w-3' />
              {data.availability}
            </span>
          </div>

          <div className='mt-8 flex flex-wrap items-center gap-3'>
            <a
              href='#projects'
              className='inline-flex h-11 items-center rounded-full bg-sky-300 px-5 text-sm font-semibold text-slate-950 hover:bg-sky-200'
            >
              View selected work
            </a>
            <a
              href={`mailto:${data.contact.email}`}
              className='inline-flex h-11 items-center rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-sky-700'
            >
              Contact for roles
            </a>
            <a
              href='/resume.pdf'
              target='_blank'
              rel='noreferrer'
              className='inline-flex h-11 items-center text-sm font-medium text-slate-200 underline-offset-4 hover:text-amber-200 hover:underline'
            >
              Open resume
            </a>
          </div>

          <dl className='mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4'>
            {data.stats.map((stat) => (
              <div
                key={stat.label}
                className='rounded-2xl border border-white/10 bg-white/[0.04] p-3'
              >
                <dt className='text-xs font-semibold text-slate-300'>{stat.label}</dt>
                <dd className='mt-1 text-lg font-semibold text-white'>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className='relative mx-auto w-full max-w-[620px] animate-floatSlow motion-reduce:animate-none lg:col-span-5'>
          <div className='pointer-events-none absolute inset-x-8 top-16 -z-10 h-56 rounded-full bg-sky-400/20 blur-3xl' />
          <Image
            src='/hamza.png'
            alt='Illustrated portrait of Hamza Hamal working at a laptop'
            width={1024}
            height={1536}
            sizes='(min-width: 1024px) 42vw, 100vw'
            className='h-auto w-full object-contain drop-shadow-[0_25px_50px_rgba(8,47,73,0.42)] [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]'
            priority
          />
        </figure>
      </div>

      <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
        {capabilities.map(({ title, text, icon: Icon }) => (
          <Card
            key={title}
            className='h-full border-white/10 bg-slate-900/35 p-4 text-left shadow-none'
          >
            <div className='flex items-center gap-2'>
              <span className='flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5'>
                <Icon aria-hidden className='h-4 w-4 text-sky-200' />
              </span>
              <h2 className='text-sm font-semibold text-slate-100'>{title}</h2>
            </div>
            <p className='mt-2 text-sm leading-relaxed text-slate-300'>{text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
