import type { CSSProperties, ReactNode } from "react";
import type { Node, Photo as PhotoT } from "@/lib/content";
import { PHONE, TEL } from "@/lib/site";
import { Column } from "./body";
import { Bloom, Phone } from "./icons";
import { Photo } from "./photo";
import { Words } from "./words";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* Top of every inner page: title on the left, calls to action on the right, the mark faint at the right edge */
export function PageHero({ title, lead, meta, cta = true }: { title: string; lead?: string; meta?: ReactNode; cta?: boolean }) {
  const size = title.length > 40 ? "text-[34px] lg:text-[clamp(38px,3.8vw,52px)]" : "text-[40px] lg:text-[clamp(48px,5vw,68px)]";
  return (
    <section className="gutter relative isolate flex flex-col gap-6 overflow-hidden bg-moss py-9 text-white lg:min-h-[200px] lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:py-11">
      <Bloom className="top-5 -right-12 w-[210px] lg:top-7 lg:-right-8 lg:w-[360px]" />
      <div className="flex flex-col gap-4 lg:max-w-[760px] lg:gap-5">
        <h1 className={`font-serif leading-[1.08] font-medium tracking-[-.01em] lg:leading-[1.06] lg:tracking-[-.02em] ${size}`}><Words text={title} /></h1>
        {lead && <p className="enter max-w-[560px] text-[17px] leading-[1.5] text-[#e4e7dc] lg:text-[19px]" style={d(160)}>{lead}</p>}
        {meta && <div className="enter text-[#e4e7dc]" style={d(200)}>{meta}</div>}
      </div>
      {cta && (
        <div className="enter flex flex-col gap-2.5 lg:shrink-0 lg:gap-3 xl:flex-row" style={d(220)}>
          <a href={TEL} data-first-call className="btn-clay h-14 text-[17px] lg:text-[16px]"><Phone className="size-[19px]" />Call {PHONE}</a>
          <a href="#callback" className="btn h-14 border-[1.5px] border-white/40 hover:border-white">Request a callback</a>
        </div>
      )}
    </section>
  );
}

/* Opening copy beside its photo: tops line up, and the photo grows with the copy up to a limit */
export function Intro({ eyebrow, title, body, images, children }: { eyebrow?: string; title: string; body: Node[]; images: PhotoT[]; children?: ReactNode }) {
  const [main, second] = images;
  return (
    <section className="gutter grid gap-8 py-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-[clamp(48px,6vw,88px)] lg:py-[104px]">
      <div className="relative lg:max-h-[640px] lg:min-h-[420px]">
        <div className="enter h-[240px] overflow-hidden rounded-[18px] sm:h-[340px] lg:absolute lg:inset-0 lg:h-auto lg:rounded-[22px]" style={d(260)}>
          <Photo src={main.src} alt={main.alt} priority sizes="(min-width: 900px) 640px, 100vw" className="h-full w-full" />
        </div>
        {second && (
          <div className="enter absolute right-6 bottom-6 hidden h-[190px] w-[240px] overflow-hidden rounded-2xl border-[6px] border-sand xl:block" style={d(420)}>
            <Photo src={second.src} alt={second.alt} sizes="240px" className="h-full w-full" />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-5 lg:gap-7">
        <div className="flex flex-col gap-2 lg:gap-4">
          {eyebrow && <p className="text-xs font-semibold tracking-[.12em] text-clay uppercase">{eyebrow}</p>}
          <h2 className={`h2 ${title.length > 42 ? "h2-long" : ""}`}>{title}</h2>
        </div>
        <Column nodes={body} />
        {children}
      </div>
    </section>
  );
}
