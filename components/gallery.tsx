"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryBlock } from "@/lib/content";
import { Chevron, Close } from "./icons";

const control = "flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25";

/* Photo grid that opens full screen; arrow keys move between photos */
export function Gallery({ block, tone = "white" }: { block: GalleryBlock; tone?: "white" | "sand" }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<number | null>(null);
  const { images, title } = block;
  const step = (by: number) => setAt((i) => ((i ?? 0) + by + images.length) % images.length);
  const alt = (i: number) => `${title} facility, photo ${i + 1} of ${images.length}`;
  const big = (i: number) => i % 10 === 0 && images.length > 3;
  const wide = (i: number) => i % 10 === 6;

  return (
    <section className={`flex flex-col gap-7 py-14 lg:gap-12 lg:py-[104px] ${tone === "white" ? "bg-white" : "bg-sand"}`}>
      <div className="gutter grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-[clamp(48px,6vw,96px)]">
        <div className="flex flex-col gap-2 lg:gap-4">
          {block.eyebrow && <p data-rv className="text-xs font-semibold tracking-[.12em] text-clay uppercase">{block.eyebrow}</p>}
          <h2 data-words className="h2">{title}</h2>
        </div>
        {block.body.map((n, i) => n.t === "p" && <p key={i} data-rv className="text-soft lg:text-[18px]" dangerouslySetInnerHTML={{ __html: n.html }} />)}
      </div>
      <ul className={`gutter grid grid-flow-dense grid-cols-2 gap-2 lg:gap-4 ${images.length > 3 ? "lg:auto-rows-[220px] lg:grid-cols-4" : "lg:auto-rows-[320px] lg:grid-cols-3"}`}>
        {images.map((img, i) => (
          <li key={img.src} data-rv className={`h-[130px] sm:h-[200px] lg:h-auto ${big(i) ? "max-lg:col-span-2 max-lg:h-[230px] lg:col-span-2 lg:row-span-2" : wide(i) ? "lg:col-span-2" : ""}`}>
            <button type="button" aria-label={`Open ${alt(i)}`} onClick={() => { setAt(i); dialog.current?.showModal(); }} className="group block h-full w-full cursor-zoom-in overflow-hidden rounded-xl lg:rounded-[18px]">
              <Image src={img.src} alt="" width={1600} height={1067} sizes={big(i) ? "(min-width: 900px) 600px, 100vw" : "(min-width: 900px) 400px, 50vw"} className="h-full w-full object-cover transition-transform duration-600 ease-out-expo group-hover:scale-103" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label={`${title} photos`}
        onClose={() => setAt(null)}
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
