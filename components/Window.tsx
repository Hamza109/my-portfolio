"use client";

import { ReactNode, useRef } from "react";

export interface WindowState {
  id: string;
  title: string;
  icon: string;
  open: boolean;
  minimized: boolean;
  maximized: boolean;
  x: number;
  y: number;
  width: number;
  z: number;
}

interface Props {
  win: WindowState;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onMaximize: (id: string) => void;
  onFocus: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  children: ReactNode;
}

export default function Window({ win, onClose, onMinimize, onMaximize, onFocus, onMove, children }: Props) {
  const drag = useRef<{ dx: number; dy: number } | null>(null);

  if (!win.open || win.minimized) return null;

  const startDrag = (e: React.PointerEvent) => {
    if (win.maximized || window.innerWidth < 768) return;
    drag.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onDrag = (e: React.PointerEvent) => {
    if (!drag.current) return;
    onMove(win.id, Math.max(0, e.clientX - drag.current.dx), Math.max(36, e.clientY - drag.current.dy));
  };
  const endDrag = () => (drag.current = null);

  return (
    <section
      aria-label={win.title}
      onPointerDown={() => onFocus(win.id)}
      className="os-window"
      style={
        win.maximized
          ? { left: 0, top: 36, width: "100%", height: "calc(100dvh - 36px - 84px)", zIndex: win.z }
          : { left: win.x, top: win.y, width: win.width, zIndex: win.z }
      }
    >
      <header
        className="os-titlebar"
        onPointerDown={startDrag}
        onPointerMove={onDrag}
        onPointerUp={endDrag}
        onDoubleClick={() => onMaximize(win.id)}
      >
        <div className="flex items-center gap-2">
          <button aria-label={`Close ${win.title}`} className="os-dot bg-[#ff5f57]" onClick={() => onClose(win.id)} />
          <button aria-label={`Minimize ${win.title}`} className="os-dot bg-[#febc2e]" onClick={() => onMinimize(win.id)} />
          <button aria-label={`Maximize ${win.title}`} className="os-dot bg-[#28c840]" onClick={() => onMaximize(win.id)} />
        </div>
        <span className="text-sm font-medium text-white/85">
          {win.icon} {win.title}
        </span>
        <span className="w-14" />
      </header>
      <div className="os-window-body">{children}</div>
    </section>
  );
}
