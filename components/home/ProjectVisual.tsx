import Image from "next/image";
import type { Project } from "@/lib/portfolio-data";

export function ProjectVisual({ project }: { project: Project }) {
  const image = project.images?.[0];

  if (image) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={1280}
        height={800}
        sizes='(min-width: 768px) 560px, 100vw'
        className='aspect-[16/10] w-full object-cover object-top'
      />
    );
  }

  return (
    <ol
      aria-label={`${project.title} workflow`}
      className='flex aspect-[16/10] w-full flex-col justify-center gap-2 bg-gradient-to-br from-slate-900 to-sky-950 p-6'
    >
      {project.flow.map((step, idx) => (
        <li
          key={step}
          className='flex items-center gap-3 rounded-xl border border-sky-300/20 bg-slate-950/50 px-4 py-2.5 text-sm font-medium text-slate-100'
        >
          <span aria-hidden className='text-sky-300'>
            {idx + 1}
          </span>
          {step}
        </li>
      ))}
    </ol>
  );
}
