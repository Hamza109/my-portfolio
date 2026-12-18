"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Window, { WindowState } from "./Window";
import Terminal from "./Terminal";
import { education, experience, profile, projects, skills, ProjectCategory } from "@/lib/data";

const ICONS: Record<string, React.ReactNode> = {
  about: <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>,
  projects: <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5"/></svg>,
  experience: <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
  skills: <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.1-.7-.7-2.1z"/></svg>,
  terminal: <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M4 17l6-5-6-5M12 19h8"/></svg>,
  contact: <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg>,
};
const APPS = [
  { id: "about", title: "About", icon: "👋" },
  { id: "projects", title: "Projects", icon: "🗂️" },
  { id: "experience", title: "Experience", icon: "💼" },
  { id: "skills", title: "Skills", icon: "🛠️" },
  { id: "terminal", title: "Terminal", icon: "⌨️" },
  { id: "contact", title: "Contact", icon: "✉️" },
];

const initialWindows = (): WindowState[] => [
  { id: "about", title: "About — Hamza Hamal", icon: "👋", open: true, minimized: false, maximized: false, x: 90, y: 104, width: 560, z: 3 },
  { id: "projects", title: "Projects", icon: "🗂️", open: true, minimized: false, maximized: false, x: 620, y: 140, width: 640, z: 2 },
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
      <div className="about-content space-y-4">
        <div className="about-top flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="about-media flex shrink-0 gap-3">
            <Image src="/hamza.webp" alt="Portrait of Hamza Hamal" width={160} height={240} priority className="about-portrait h-44 w-28 rounded-2xl object-cover sm:h-52 sm:w-36" />
            <video src="/hamza.mp4" poster="/hamza-poster.webp" muted loop playsInline autoPlay={!reducedMotion} preload="metadata" aria-label="Short video of Hamza Hamal" className="about-video hidden h-44 w-28 rounded-2xl object-cover sm:block sm:h-52 sm:w-36" />
          </div>
          <div className="about-intro min-w-0">
            <p className="kicker">● {profile.availability} · {profile.location}</p>
            <h1 className="hero-name">Hamza<span className="thin">Hamal</span></h1>
            <p className="role">{profile.role}</p>
            
            <video src="/hamza.mp4" poster="/hamza-poster.webp" muted loop playsInline autoPlay={!reducedMotion} preload="none" controls aria-label="Short video of Hamza Hamal" className="mt-3 h-44 w-28 rounded-2xl object-cover sm:hidden" />
          </div>
        </div>
        <p className="lede about-summary">{profile.summary}</p>
        <div className="metrics">
          {profile.metrics.map((m) => (
            <div key={m.label} className="metric"><b>{m.value}</b><p>{m.label}</p>
            </div>
          ))}
        </div>
        <div className="about-actions flex flex-wrap gap-2">
          <button onClick={() => openApp("projects")} className="os-btn-primary">View selected work</button>
          <a href="/Hamza-Hamal-Resume.pdf" download="Hamza-Hamal-Resume.pdf" className="os-btn" aria-label="Download Hamza Hamal resume as PDF">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/></svg>
            Download Resume
          </a>
          <button onClick={() => openApp("contact")} className="os-btn">Contact me</button>
          <button onClick={() => openApp("terminal")} className="os-btn font-mono">$ hire</button>
        </div>
      </div>
    ),
    projects: (
      <div className="projects-content space-y-4"><p className="kicker">01 / Selected work</p><h2 className="win-h">Projects<span className="accent">.</span></h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {(["All", "Mobile", "Web", "AI"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={filter === f ? "os-chip-active" : "os-chip"}>
              {f}
            </button>
          ))}
        </div>
        <div className="projects-grid grid gap-3 sm:grid-cols-2">
          {filtered.map((p) => (
            <article key={p.name} className="proj">
              <h3><a href={`/work/${p.slug}`} style={{color:"inherit",textDecoration:"none"}}>{p.name}</a></h3>
              <p className="kind">{p.tagline}</p>
              <p className="desc">{p.description}</p>
              {p.highlight && <p className="mt-2 text-sm font-medium text-white">⚡ {p.highlight}</p>}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                <a href={`/work/${p.slug}`} className="proj-link">Read case study →</a>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer" className="proj-link">
                    Visit live site ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    ),
    experience: (
      <div className="experience-content"><p className="kicker">03 / Experience</p><h2 className="win-h">Where I&apos;ve <span className="accent">shipped</span></h2>
        {experience.map((e) => (
          <article key={e.company} className="job">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3>{e.company}</h3>
              <span className="when">{e.period}</span>
            </div>
            <p className="title">{e.role} · {e.location}</p>
            <ul>
              {e.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </article>
        ))}
        <article className="edu">
          <h3 className="font-semibold text-white">{education.school}</h3>
          <p className="text-sm text-white/70">{education.degree} · {education.location} · {education.period}</p>
        </article>
      </div>
    ),
    skills: (
      <div className="skills-content space-y-4"><p className="kicker">02 / Skills</p><h2 className="win-h">Stack<span className="accent">.</span></h2>
        {skills.map((s) => (
          <div key={s.group} className="skill-group">
            <h3>{s.group}</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {s.items.map((i) => (
                <span key={i} className="tag">{i}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
    terminal: <Terminal openApp={openApp} />,
    contact: (
      <div className="contact-content space-y-4">
        <p className="kicker">04 / Contact</p><h2 className="win-h">Let&apos;s build <span className="accent">something.</span></h2>
        <p className="lede">{profile.availability}. Based in {profile.location}.</p>
        <div className="space-y-2 text-[15px]">
          <button onClick={copyEmail} className="os-btn w-full justify-between">
            <span>✉️ {profile.email}</span><span className="text-white/50">{copied ? "Copied!" : "Copy"}</span>
          </button>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="os-btn w-full">📞 {profile.phone}</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="os-btn w-full">🐙 GitHub — Hamza109 ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="os-btn w-full">💼 LinkedIn — hamza-hamal ↗</a>
          <a href="/Hamza-Hamal-Resume.pdf" download="Hamza-Hamal-Resume.pdf" className="os-btn-primary w-full justify-center" aria-label="Download Hamza Hamal resume as PDF">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/></svg>
            Download Resume (PDF)
          </a>
        </div>
      </div>
    ),
  };

  if (!booted) {
    return (
      <main id="boot">
        <div className="boot-mark"><Image src="/hamza-logo.png" alt="Hamza Hamal logo" width={84} height={84} priority className="h-full w-full object-contain" /></div>
        <div className="boot-name">Hamza<span>OS</span></div>
        <div className="boot-bar"><i style={{ width: `${Math.min(100, (bootStep / BOOT_LINES.length) * 100)}%` }} /></div>
        <div className="boot-log" aria-live="polite">{BOOT_LINES[Math.max(0, bootStep - 1)] ?? "Booting…"}</div>
        <button id="bootSkip" onClick={() => setBooted(true)}>Skip boot →</button>
      </main>
    );
  }

  return (
    <main className="os-desktop">
      {/* Menu bar */}
      <header className="os-menubar">
        <div className="flex items-center gap-4">
          <span className="os flex items-center gap-2"><Image src="/hamza-logo.webp" alt="Hamza Hamal logo" width={24} height={24} className="h-6 w-6 rounded-md object-contain" /> Hamza<span>OS</span></span>
          {APPS.map((a) => (
            <button key={a.id} onClick={() => openApp(a.id)} className="menu-btn">
              {a.title}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-3"><span className="avail"><span className="dot" /><span className="avail-text">{profile.availability}</span></span><time className="clock" suppressHydrationWarning>{clock}</time>
        </div>
      </header>

      {/* Desktop icons (desktop only) */}
      <div className="wallpaper-name" aria-hidden="true">Hamza<br />Hamal</div><aside className="widget" aria-hidden="true"><div className="w-time">{clock.split(",").slice(-1)[0]?.trim() || "—"}</div><div className="w-date">{clock}</div><div className="w-row"><span>Location</span><b>{profile.location}</b></div><div className="w-row"><span>Status</span><b>Open to work</b></div></aside><nav aria-label="Desktop icons" className="icons">
        {APPS.map((a) => (
          <button key={a.id} onClick={() => openApp(a.id)} className="dicon">
            <span className={`tile tile-${a.id}`}>{ICONS[a.id]}</span><span>{a.title}</span>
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
            <button key={a.id} onClick={() => openApp(a.id)} className={`dock-item ${w?.open && !w?.minimized ? "running" : ""}`} title={a.title} aria-label={`Open ${a.title}`}>
              <span className="tip">{a.title}</span><span className={`tile tile-${a.id}`}>{ICONS[a.id]}</span><span className="run" />
            </button>
          );
        })}
      </nav>
    </main>
  );
}
