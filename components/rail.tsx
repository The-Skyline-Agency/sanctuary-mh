"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Chevron } from "./icons";

/* Sideways card row: swipe on touch, arrow buttons on desktop */
export function Rail({ label, children, light }: { label: string; children: ReactNode; light?: boolean }) {
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current!;
    const update = () => setAt({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  const move = (dir: number) => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.current!.scrollBy({ left: dir * row.current!.clientWidth * 0.7, behavior: still ? "auto" : "smooth" });
  };
  const arrow = `flex size-12 cursor-pointer items-center justify-center rounded-full border-[1.5px] transition-[opacity,border-color] disabled:cursor-default disabled:opacity-35 ${light ? "border-white/40 text-white enabled:hover:border-white" : "border-edge text-ink enabled:hover:border-ink"}`;

  return (
    <div role="group" aria-label={label} className="flex flex-col gap-5">
      <div ref={row} className="gutter no-bar relative flex snap-x snap-proximity scroll-px-(--g) gap-3 overflow-x-auto lg:gap-5">{children}</div>
      <div className="gutter hidden justify-end gap-2.5 lg:flex">
        <button type="button" aria-label="Previous" disabled={at.start} onClick={() => move(-1)} className={arrow}><Chevron className="rotate-180" /></button>
        <button type="button" aria-label="Next" disabled={at.end} onClick={() => move(1)} className={arrow}><Chevron /></button>
      </div>
    </div>
  );
}
