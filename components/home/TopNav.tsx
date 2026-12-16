import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import type { NavItem, PortfolioContact } from "@/components/home/types";

interface TopNavProps {
  name: string;
  navItems: NavItem[];
  contact: PortfolioContact;
}

const socialClass =
  "hidden h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-300 hover:border-white/40 hover:text-white sm:flex";

export function TopNav({ name, navItems, contact }: TopNavProps) {
  return (
    <header className='container sticky top-0 z-50 py-2 md:py-4'>
      <nav
        aria-label='Main'
        className='flex flex-wrap items-center justify-between gap-x-3 rounded-2xl border border-white/10 bg-slate-950/90 px-3 py-1.5 text-white backdrop-blur md:px-4'
      >
        <Link href='/' className='flex min-h-11 items-center gap-3'>
          <span className='overflow-hidden'>
            <Image
              src='/hamza-logo.webp'
              alt=''
              width={45}
              height={45}
              className='h-9 w-9 scale-125 object-cover'
              priority
            />
          </span>
          <span className='text-sm font-semibold text-slate-50'>{name}</span>
        </Link>

        <div className='order-last flex w-full justify-between md:order-none md:w-auto md:gap-1'>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className='inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-1 text-xs font-semibold text-slate-200 transition hover:bg-slate-100/5 hover:text-white md:px-3 md:text-[13px]'
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className='flex items-center gap-2'>
          <a
            href={contact.linkedin}
            target='_blank'
            rel='noreferrer'
            aria-label='LinkedIn profile'
            className={socialClass}
          >
            <Linkedin aria-hidden className='h-4 w-4' />
          </a>
          <a
            href={contact.github}
            target='_blank'
            rel='noreferrer'
            aria-label='GitHub profile'
            className={socialClass}
          >
            <Github aria-hidden className='h-4 w-4' />
          </a>
          <a
            href={`mailto:${contact.email}`}
            className='inline-flex h-11 items-center rounded-full bg-amber-400 px-4 text-xs font-semibold text-slate-950 hover:bg-amber-300'
          >
            Let&apos;s talk
          </a>
        </div>
      </nav>
    </header>
  );
}
