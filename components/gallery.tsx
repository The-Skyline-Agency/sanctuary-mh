"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryBlock } from "@/lib/content";
import { Chevron, Close } from "./icons";

const control = "flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25";

const arrow = "flex size-11 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-[0_2px_10px_rgb(0_0_0/.18)] transition-colors hover:bg-sand lg:size-12";

/* Copy on the left, one photo at a time on the right: swipe or arrows to move, click to open full screen */
export function Gallery({ block, tone = "white" }: { block: GalleryBlock; tone?: "white" | "sand" }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [slide, setSlide] = useState(0);
  const [at, setAt] = useState<number | null>(null);
  const { images, title } = block;
  const wrap = (i: number) => (i + images.length) % images.length;
  const step = (by: number) => setAt((i) => wrap((i ?? 0) + by));
  const alt = (i: number) => `${title} facility, photo ${i + 1} of ${images.length}`;
  const show = (i: number, smooth = true) => {
    const el = track.current!;
    const still = !smooth || Math.abs(i - slide) > 1 || matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: still ? "instant" : "smooth" });
  };

  return (
    <section className={`gutter grid gap-7 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:items-center lg:gap-[clamp(48px,6vw,88px)] lg:py-20 ${tone === "white" ? "bg-white" : "bg-sand"}`}>
      <div className="flex flex-col gap-4 lg:gap-6">
        <div className="flex flex-col gap-2 lg:gap-4">
          {block.eyebrow && <p data-rv className="text-xs font-semibold tracking-[.12em] text-clay uppercase">{block.eyebrow}</p>}
          <h2 data-words className="h2">{title}</h2>
        </div>
        {block.body.map((n, i) => n.t === "p" && <p key={i} data-rv className="text-soft lg:text-[18px] lg:leading-[1.65]" dangerouslySetInnerHTML={{ __html: n.html }} />)}
      </div>
      <div data-rv role="group" aria-label={`${title} photos`} className="relative overflow-hidden rounded-[18px] lg:rounded-[22px]">
        <ul ref={track} onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} className="no-bar flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto sm:aspect-[3/2]">
          {images.map((img, i) => (
            <li key={img.src} className="h-full w-full shrink-0 snap-start snap-always">
              <button type="button" tabIndex={i === slide ? 0 : -1} aria-label={`Enlarge ${alt(i)}`} onClick={() => { setAt(i); dialog.current?.showModal(); }} className="block h-full w-full cursor-zoom-in -outline-offset-4">
                <Image src={img.src} alt="" width={1600} height={1067} sizes="(min-width: 900px) 700px, 100vw" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
        <span aria-live="polite" className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-night/70 px-3 py-1 text-[13px] font-medium text-white tabular-nums lg:bottom-5 lg:left-5">{slide + 1} / {images.length}</span>
        <div className="absolute right-4 bottom-4 flex gap-2 lg:right-5 lg:bottom-5">
          <button type="button" aria-label="Previous photo" onClick={() => show(wrap(slide - 1))} className={arrow}><Chevron className="rotate-180" /></button>
          <button type="button" aria-label="Next photo" onClick={() => show(wrap(slide + 1))} className={arrow}><Chevron /></button>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label={`${title} photos`}
        onClose={() => {
          if (at !== null) show(at, false);
          setAt(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-night p-4 open:flex open:flex-col open:gap-4 lg:p-8"
      >
        <div className="flex items-center justify-between text-white">
          <span aria-live="polite">{at !== null && `${at + 1} of ${images.length}`}</span>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={control}><Close /></button>
        </div>
        <div className="relative min-h-0 flex-1">{at !== null && <Image key={at} src={images[at].src} alt={alt(at)} fill sizes="100vw" className="object-contain" />}</div>
        <div className="flex justify-center gap-3">
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={control}><Chevron className="rotate-180" /></button>
          <button type="button" aria-label="Next photo" onClick={() => step(1)} className={control}><Chevron /></button>
        </div>
      </dialog>
    </section>
  );
}
