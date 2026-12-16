"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Chevron } from "./icons";

/* Sideways card row: swipe on touch, drag with the mouse, arrows beside the title and a scroll line below */
export function Rail({ label, head, children, light }: { label: string; head?: ReactNode; children: ReactNode; light?: boolean }) {
  const row = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ x: number; left: number; lastX: number; lastT: number; speed: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const settle = useRef(0);
  const [at, setAt] = useState({ start: true, end: false });
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const el = row.current!;
    const update = () => {
      setAt({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
      thumb.current!.style.width = `${(el.clientWidth / el.scrollWidth) * 100}%`;
      thumb.current!.style.left = `${(el.scrollLeft / el.scrollWidth) * 100}%`;
    };
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", update);
      clearTimeout(settle.current);
    };
  }, []);

  const behavior = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth") as ScrollBehavior;
  const move = (dir: number) => row.current!.scrollBy({ left: dir * row.current!.clientWidth * 0.7, behavior: behavior() });

  const down = (e: PointerEvent) => {
    dragged.current = false;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    clearTimeout(settle.current);
    drag.current = { x: e.clientX, left: row.current!.scrollLeft, lastX: e.clientX, lastT: e.timeStamp, speed: 0, moved: false };
  };
  const drift = (e: PointerEvent) => {
    const d = drag.current;
    const el = row.current!;
    if (!d) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.x) < 6) return;
      d.moved = dragged.current = true;
      el.setPointerCapture(e.pointerId);
      el.style.scrollSnapType = "none";
      setGrabbing(true);
    }
    const dt = e.timeStamp - d.lastT;
    if (dt > 0) d.speed = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    el.scrollLeft = d.left - (e.clientX - d.x);
  };
  /* On release the row keeps some of its speed and comes to rest on a card */
  const up = (e: PointerEvent) => {
    const d = drag.current;
    const el = row.current!;
    drag.current = null;
    if (!d?.moved) return;
    setGrabbing(false);
    const speed = e.timeStamp - d.lastT < 80 ? d.speed : 0;
    const aim = el.scrollLeft - Math.max(-400, Math.min(400, speed * 260));
    const pad = parseFloat(getComputedStyle(el).paddingLeft);
    const stops = [...el.children].map((c) => (c as HTMLElement).offsetLeft - pad);
    const left = stops.reduce((best, s) => (Math.abs(s - aim) < Math.abs(best - aim) ? s : best), stops[0] ?? 0);
    el.scrollTo({ left, behavior: behavior() });
    settle.current = window.setTimeout(() => { el.style.scrollSnapType = ""; }, 900);
  };

  /* The line works like a scrollbar: press or drag anywhere on it */
  const seek = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const el = row.current!;
    const box = e.currentTarget.getBoundingClientRect();
    clearTimeout(settle.current);
    el.style.scrollSnapType = "none";
    el.scrollLeft = ((e.clientX - box.left) / box.width) * el.scrollWidth - el.clientWidth / 2;
  };
  const release = () => { row.current!.style.scrollSnapType = ""; };

  const fits = at.start && at.end;
  const arrow = `flex size-12 cursor-pointer items-center justify-center rounded-full border-[1.5px] transition-[opacity,border-color] disabled:cursor-default disabled:opacity-35 ${light ? "border-white/40 text-white enabled:hover:border-white" : "border-edge text-ink enabled:hover:border-ink"}`;
  const hand = fits ? "" : grabbing ? "cursor-grabbing [&_a]:cursor-grabbing" : "cursor-grab [&_a]:cursor-grab";

  return (
    <div role="group" aria-label={label} className="flex flex-col gap-5 lg:gap-8">
      <div className={`gutter flex items-end justify-between gap-8 ${head ? "" : "max-lg:hidden"}`}>
        {head ?? <p className="font-serif text-[28px] leading-[1.2] font-medium">{label}</p>}
        <div className={`hidden shrink-0 gap-2.5 ${fits ? "" : "lg:flex"}`}>
          <button type="button" aria-label="Previous" disabled={at.start} onClick={() => move(-1)} className={arrow}><Chevron className="rotate-180" /></button>
          <button type="button" aria-label="Next" disabled={at.end} onClick={() => move(1)} className={arrow}><Chevron /></button>
        </div>
      </div>
      <div
        ref={row}
        onPointerDown={down}
        onPointerMove={drift}
        onPointerUp={up}
        onPointerCancel={up}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          // letting go of a drag over a card must not open it
          if (!dragged.current) return;
          dragged.current = false;
          e.preventDefault();
          e.stopPropagation();
        }}
        className={`gutter no-bar relative flex snap-x snap-proximity scroll-px-(--g) gap-3 overflow-x-auto select-none lg:gap-5 ${hand}`}
      >
        {children}
      </div>
      <div className={`gutter ${fits ? "hidden" : ""}`}>
        <div aria-hidden onPointerDown={seek} onPointerMove={seek} onPointerUp={release} onPointerCancel={release} className="group flex h-6 cursor-pointer touch-none items-center">
          <div className={`relative h-[3px] w-full rounded-full ${light ? "bg-white/20" : "bg-line"}`}>
            <span ref={thumb} className={`absolute inset-y-0 rounded-full transition-colors ${light ? "bg-white" : "bg-clay group-hover:bg-clay-deep"}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
