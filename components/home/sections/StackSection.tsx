"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { SkillGroup } from "@/components/home/types";

export function StackSection({ groups }: { groups: SkillGroup[] }) {
  const [shaking, setShaking] = useState(false);

  return (
    <section id='stack' className='container flex flex-col gap-8 py-16 md:py-24'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-sky-300'>
            Tooling & expertise
          </p>
          <h2 className='mt-3 font-display text-3xl text-slate-50 md:text-4xl'>
            The stack, and where I used it.
          </h2>
        </div>
        <Button
          onClick={() => setShaking(true)}
          className='rounded-full border-cyan-300/30 bg-cyan-400/10 text-cyan-100 hover:bg-cyan-400/20 motion-reduce:hidden'
        >
          <Sparkles aria-hidden className='h-4 w-4' />
          Grab and shake
        </Button>
      </div>

      <div
        onAnimationEnd={() => setShaking(false)}
        className={`grid gap-4 md:grid-cols-2 lg:grid-cols-6 ${
          shaking ? "motion-safe:animate-shake" : ""
        }`}
      >
        {groups.map((group, idx) => (
          <div
            key={group.name}
            className={`rounded-2xl border border-white/10 bg-slate-950/60 p-5 ${
              idx < 2 ? "lg:col-span-3" : "lg:col-span-2"
            }`}
          >
            <h3 className='font-display text-xl text-slate-50'>{group.name}</h3>
            <p className='mt-1 text-sm text-slate-300'>{group.evidence}</p>
            <ul className='mt-4 flex flex-wrap gap-2'>
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className='inline-flex min-h-9 items-center gap-2 rounded-full border border-white/10 bg-slate-900 px-3 py-1 text-[13px] font-semibold text-slate-100'
                >
                  {skill.icon && (
                    <span className='-ml-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-100'>
                      <Image src={skill.icon} alt='' width={15} height={15} className='h-[15px] w-[15px]' />
                    </span>
                  )}
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
