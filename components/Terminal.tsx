"use client";

import { useEffect, useRef, useState } from "react";
import { experience, profile, projects, skills } from "@/lib/data";

const HELP = [
  "Available commands:",
  "  whoami      who is Hamza",
  "  projects    list selected work",
  "  skills      tech stack",
  "  experience  work history",
  "  contact     email / GitHub / LinkedIn",
  "  hire        availability",
  "  resume      download resume (PDF)",
  "  wolfx       about WOLFX",
  "  open <app>  open a window (about, projects, experience, skills, contact)",
  "  ls          list apps",
  "  date        current date & time",
  "  clear       clear terminal",
  "  help        this list",
];

export default function Terminal({ openApp }: { openApp: (id: string) => void }) {
  const [lines, setLines] = useState<string[]>([
    "HamzaOS Terminal — type 'help' to begin.",
    "",
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const run = (raw: string): string[] => {
    const cmd = raw.trim().toLowerCase();
    const [head, ...rest] = cmd.split(/\s+/);
    switch (head) {
      case "":
        return [];
      case "help":
        return HELP;
      case "whoami":
        return [`${profile.name} — ${profile.role}`, profile.location, profile.summary];
      case "projects":
        return projects.map((p) => `  ${p.name.padEnd(32)} ${p.tagline}${p.link ? `  ${p.link}` : ""}`);
      case "skills":
        return skills.map((s) => `  ${s.group}: ${s.items.join(", ")}`);
      case "experience":
        return experience.map((e) => `  ${e.period.padEnd(22)} ${e.role} @ ${e.company}`);
      case "contact":
        return [`  Email:    ${profile.email}`, `  GitHub:   ${profile.github}`, `  LinkedIn: ${profile.linkedin}`];
      case "hire":
        return [`Availability confirmed: ${profile.availability}.`, `Email ${profile.email} to start a conversation.`];
      case "resume": {
        const a = document.createElement("a");
        a.href = "/Hamza-Hamal-Resume.pdf";
        a.download = "Hamza-Hamal-Resume.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        return ["Downloading Hamza-Hamal-Resume.pdf…"];
      }
      case "wolfx":
        return ["WOLFX — full-stack e-commerce platform (Next.js, NestJS, Prisma, Cloudflare R2).", "Live at https://wolfx.in"];
      case "ls":
        return ["about.app  projects.app  experience.app  skills.app  contact.app  terminal.app"];
      case "date":
        return [new Date().toLocaleString()];
      case "echo":
        return [rest.join(" ")];
      case "open": {
        const app = rest[0];
        if (["about", "projects", "experience", "skills", "contact"].includes(app)) {
          openApp(app);
          return [`Opening ${app}.app…`];
        }
        return [`open: no such app: ${app || "(none)"} — try 'ls'`];
      }
      case "clear":
        setLines([]);
        return [];
      default:
        return [`command not found: ${head} — type 'help'`];
    }
  };

  const submit = () => {
    const out = run(input);
    if (input.trim().toLowerCase() !== "clear") {
      setLines((l) => [...l, `hamza@hamzaos:~$ ${input}`, ...out, ""]);
    }
    if (input.trim()) setHistory((h) => [input, ...h]);
    setHistIdx(-1);
    setInput("");
  };

  return (
    <div className="term-wrap flex h-full min-h-[320px] flex-col">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-[18px_20px_22px] whitespace-pre-wrap">
        {lines.map((l, i) => (
          <div key={i}>{l || "\u00a0"}</div>
        ))}
        <div className="flex items-center gap-2">
          <span style={{color:"var(--green)",fontWeight:600}}>hamza@hamzaos:~$</span>
          <input
            aria-label="Terminal input"
            className="flex-1 bg-transparent outline-none" style={{color:"var(--ink)",caretColor:"var(--accent)"}}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") submit();
              if (e.key === "ArrowUp") {
                e.preventDefault();
                const next = Math.min(histIdx + 1, history.length - 1);
                if (history[next]) { setHistIdx(next); setInput(history[next]); }
              }
              if (e.key === "ArrowDown") {
                e.preventDefault();
                const next = histIdx - 1;
                setHistIdx(next);
                setInput(next >= 0 ? history[next] : "");
              }
            }}
            autoComplete="off"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
