"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 1200);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;

  return (
    <a
      href='#top'
      aria-label='Back to top'
      className='fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-900 text-white shadow-lg hover:bg-slate-800'
    >
      <ArrowUp aria-hidden className='h-4 w-4' />
    </a>
  );
}
