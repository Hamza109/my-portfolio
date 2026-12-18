"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Window, { WindowState } from "./Window";
import Terminal from "./Terminal";
import { education, experience, profile, projects, skills, ProjectCategory } from "@/lib/data";

const APPS = [
  { id: "about", title: "About", icon: "👋" },
  { id: "projects", title: "Projects", icon: "🗂️" },
  { id: "experience", title: "Experience", icon: "💼" },
  { id: "skills", title: "Skills", icon: "🛠️" },
  { id: "terminal", title: "Terminal", icon: "⌨️" },
  { id: "contact", title: "Contact", icon: "✉️" },
];

const initialWindows = (): WindowState[] => [
  { id: "about", title: "About — Hamza Hamal", icon: "👋", open: true, minimized: false, maximized: false, x: 90, y: 70, width: 560, z: 3 },
  { id: "projects", title: "Projects", icon: "🗂️", open: true, minimized: false, maximized: false, x: 620, y: 110, width: 640, z: 2 },
  { id: "experience", title: "Experience", icon: "💼", open: false, minimized: false, maximized: false, x: 160, y: 90, width: 600, z: 1 },
  { id: "skills", title: "Skills", icon: "🛠️", open: false, minimized: false, maximized: false, x: 220, y: 100, width: 580, z: 1 },
  { id: "terminal", title: "Terminal", icon: "⌨️", open: false, minimized: false, maximized: false, x: 300, y: 130, width: 620, z: 1 },
  { id: "contact", title: "Contact", icon: "✉️", open: false, minimized: false, maximized: false, x: 380, y: 120, width: 480, z: 1 },
];

const BOOT_LINES = [
  "HamzaOS v1.0 — booting…",
  "Loading React Native modules… OK",
  "Mounting /projects (8 items)… OK",
  "Starting RAG search service… OK",
  "Availability check… OPEN TO WORK",
  "Welcome, visitor.",
];

export default function HamzaOS() {
  const [booted, setBooted] = useState(false);
  const [bootStep, setBootStep] = useState(0);
  const [windows, setWindows] = useState<WindowState[]>(initialWindows);
  const [clock, setClock] = useState("");
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [copied, setCopied] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(()=>{const mq=window.matchMedia("(prefers-reduced-motion: reduce)"); setReducedMotion(mq.matches); const fn=(e:MediaQueryListEvent)=>setReducedMotion(e.matches); mq.addEventListener("change",fn); return ()=>mq.removeEventListener("change",fn);},[]);
  const zTop = useRef(10);

  useEffect(() => {
    if (booted) return;
    if (bootStep >= BOOT_LINES.length) {
      const t = setTimeout(() => setBooted(true), 350);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setBootStep((s) => s + 1), 260);
    return () => clearTimeout(t);
  }, [bootStep, booted]);

  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }));
    tick();
    const i = setInterval(tick, 15000);
    return () => clearInterval(i);
  }, []);

  const focus = useCallback((id: string) => {
    zTop.current += 1;
    const z = zTop.current;
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, z } : w)));
  }, []);

  const openApp = useCallback(
    (id: string) => {
      zTop.current += 1;
      const z = zTop.current;
      setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, open: true, minimized: false, z } : w)));
      document.getElementById(`panel-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    []
  );

  const patch = (id: string, p: Partial<WindowState>) =>
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w)));

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter]
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const content: Record<string, React.ReactNode> = {
    about: (
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex shrink-0 gap-3">
            <Image src="/hamza.webp" alt="Portrait of Hamza Hamal" width={160} height={240} priority className="h-44 w-28 rounded-2xl object-cover sm:h-52 sm:w-36" />
            <video src="/hamza.mp4" poster="/hamza-poster.webp" muted loop playsInline autoPlay={!reducedMotion} preload="metadata" aria-label="Short video of Hamza Hamal" className="hidden h-44 w-28 rounded-2xl object-cover sm:block sm:h-52 sm:w-36" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-emerald-300">● {profile.availability}</p>
            <h1 className="mt-1 text-4xl font-bold tracking-tight text-white">{profile.name}</h1>
            <p className="mt-1 text-lg text-white/80">{profile.role}</p>
            <p className="text-sm text-white/50">{profile.location}</p>
            <video src="/hamza.mp4" poster="/hamza-poster.webp" muted loop playsInline autoPlay={!reducedMotion} preload="none" controls aria-label="Short video of Hamza Hamal" className="mt-3 h-44 w-28 rounded-2xl object-cover sm:hidden" />
          </div>
        </div>
        <p className="leading-relaxed text-white/75">{profile.summary}</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {profile.metrics.map((m) => (
            <div key={m.label} className="rounded-xl bg-white/5 p-3 text-center">
              <div className="text-2xl font-bold text-white">{m.value}</div>
              <div className="mt-1 text-[11px] leading-tight text-white/55">{m.label}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => openApp("projects")} className="os-btn-primary">View selected work</button>
          <button onClick={() => openApp("contact")} className="os-btn">Contact me</button>
          <button onClick={() => openApp("terminal")} className="os-btn font-mono">$ hire</button>
        </div>
      </div>
    ),
    projects: (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {(["All", "Mobile", "Web", "AI"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={filter === f ? "os-chip-active" : "os-chip"}>
              {f}
            </button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((p) => (
            <article key={p.name} className="rounded-xl bg-white/5 p-4">
              <h3 className="font-semibold text-white">{p.name}</h3>
              <p className="text-sm text-emerald-300">{p.tagline}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{p.description}</p>
              {p.highlight && <p className="mt-2 text-sm font-medium text-white">⚡ {p.highlight}</p>}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/75">{s}</span>
                ))}
              </div>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-medium text-sky-300 hover:underline">
                  Visit live site ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    ),
    experience: (
      <div className="space-y-5">
        {experience.map((e) => (
          <article key={e.company}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold text-white">{e.company}</h3>
              <span className="text-xs text-white/50">{e.period}</span>
            </div>
            <p className="text-sm text-emerald-300">{e.role} · {e.location}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-white/72">
              {e.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </article>
        ))}
        <article className="border-t border-white/10 pt-4">
          <h3 className="font-semibold text-white">{education.school}</h3>
          <p className="text-sm text-white/70">{education.degree} · {education.location} · {education.period}</p>
        </article>
      </div>
    ),
    skills: (
      <div className="space-y-4">
        {skills.map((s) => (
          <div key={s.group}>
            <h3 className="text-sm font-semibold tracking-wide text-white/85 uppercase">{s.group}</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {s.items.map((i) => (
                <span key={i} className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-white/80">{i}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
    terminal: <Terminal openApp={openApp} />,
    contact: (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Let&apos;s build something.</h2>
        <p className="text-white/72">{profile.availability}. Based in {profile.location}.</p>
        <div className="space-y-2 text-[15px]">
          <button onClick={copyEmail} className="os-btn w-full justify-between">
            <span>✉️ {profile.email}</span><span className="text-white/50">{copied ? "Copied!" : "Copy"}</span>
          </button>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="os-btn w-full">📞 {profile.phone}</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="os-btn w-full">🐙 GitHub — Hamza109 ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="os-btn w-full">💼 LinkedIn — hamza-hamal ↗</a>
        </div>
      </div>
    ),
  };

  if (!booted) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center bg-black px-6 font-mono text-green-300">
        <Image src="/hamza-logo.png" alt="Hamza Hamal logo" width={96} height={96} priority className="mb-8 h-24 w-24 object-contain" />
        <div className="w-full max-w-lg space-y-1.5 text-sm sm:text-base" aria-live="polite">
          {BOOT_LINES.slice(0, bootStep).map((l) => <p key={l}>{l}</p>)}
          <p className="animate-pulse">▊</p>
        </div>
        <button onClick={() => setBooted(true)} className="mt-10 rounded-full border border-green-500/50 px-5 py-2 text-sm text-green-200 hover:bg-green-500/10">
          Skip boot →
        </button>
      </main>
    );
  }

  return (
    <main className="os-desktop">
      {/* Menu bar */}
      <header className="os-menubar">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2 font-bold text-white"><Image src="/hamza-logo.webp" alt="Hamza Hamal logo" width={24} height={24} className="h-6 w-6 rounded-md object-contain" /> HamzaOS</span>
          {APPS.map((a) => (
            <button key={a.id} onClick={() => openApp(a.id)} className="hidden text-white/75 hover:text-white sm:block">
              {a.title}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 text-white/75">
          <span className="hidden text-emerald-300 md:inline">● {profile.availability}</span>
          <time suppressHydrationWarning>{clock}</time>
        </div>
      </header>

      {/* Desktop icons (desktop only) */}
      <nav aria-label="Desktop icons" className="absolute top-14 right-4 hidden flex-col gap-4 md:flex">
        {APPS.map((a) => (
          <button key={a.id} onClick={() => openApp(a.id)} className="os-desktop-icon">
            <span className="text-3xl">{a.icon}</span>
            <span className="text-[11px] text-white drop-shadow">{a.title}.app</span>
          </button>
        ))}
      </nav>

      {/* Windows / mobile panels */}
      <div className="os-windows">
        {windows.map((w) => (
          <div key={w.id} id={`panel-${w.id}`} className="contents">
            <Window
              win={w}
              onClose={(id) => patch(id, { open: false })}
              onMinimize={(id) => patch(id, { minimized: true })}
              onMaximize={(id) => patch(id, { maximized: !w.maximized })}
              onFocus={focus}
              onMove={(id, x, y) => patch(id, { x, y })}
            >
              {content[w.id]}
            </Window>
          </div>
        ))}
      </div>

      {/* Dock */}
      <nav aria-label="Dock" className="os-dock">
        {APPS.map((a) => {
          const w = windows.find((x) => x.id === a.id);
          return (
            <button key={a.id} onClick={() => openApp(a.id)} className="os-dock-item" title={a.title} aria-label={`Open ${a.title}`}>
              <span className="text-2xl sm:text-3xl">{a.icon}</span>
              <span className={`h-1 w-1 rounded-full ${w?.open ? "bg-white" : "bg-transparent"}`} />
            </button>
          );
        })}
      </nav>
    </main>
  );
}
