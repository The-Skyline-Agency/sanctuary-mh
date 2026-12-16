import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Node, Photo as PhotoT } from "@/lib/content";
import { PHONE, TEL } from "@/lib/site";
import { Column } from "./body";
import { Emblem } from "./emblem";
import { Chevron, Phone } from "./icons";
import { Photo } from "./photo";
import { Words } from "./words";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
type Crumb = { href: string; title: string };

/* Top of every inner page: the 3D mark over moss green. The page photo below overlaps its edge. */
export function PageHero({ title, crumbs = [], meta, overlap = true, cta = true }: { title: string; crumbs?: Crumb[]; meta?: ReactNode; overlap?: boolean; cta?: boolean }) {
  const size = title.length > 40 ? "text-[34px] lg:text-[clamp(40px,4.2vw,56px)]" : "text-[40px] lg:text-[clamp(48px,5.2vw,72px)]";
  return (
    <section className={`gutter relative isolate overflow-hidden bg-moss text-white ${overlap ? "pb-[104px] lg:pb-[184px]" : "pb-14 lg:pb-[104px]"}`}>
      <Emblem className="absolute top-0 -right-3 -z-10 size-[170px] lg:top-[46%] lg:right-[calc(var(--g)-40px)] lg:size-[clamp(340px,34vw,480px)] lg:-translate-y-1/2" />
      <div className="flex flex-col gap-4 pt-7 lg:min-h-[400px] lg:w-[min(680px,60%)] lg:justify-center lg:gap-7 lg:pt-16">
        <nav aria-label="Breadcrumb" className="enter flex flex-wrap items-center gap-1.5 pr-36 text-[14px] text-[#e4e7dc] lg:pr-0 lg:text-[15px]">
          <Link href="/" className="underline-offset-4 hover:underline">Home</Link>
          {crumbs.map((c) => (
            <span key={c.href} className="flex items-center gap-1.5">
              <Chevron className="size-3.5! opacity-70" />
              <Link href={c.href} className="underline-offset-4 hover:underline">{c.title}</Link>
            </span>
          ))}
        </nav>
        <h1 className={`mt-24 font-serif leading-[1.08] font-medium tracking-[-.01em] lg:mt-0 lg:leading-[1.04] lg:tracking-[-.02em] ${size}`}><Words text={title} /></h1>
        {meta && <div className="enter text-[#e4e7dc]" style={d(200)}>{meta}</div>}
        {cta && (
          <div className="enter flex flex-col gap-2.5 pt-2 lg:flex-row lg:gap-3 lg:pt-0" style={d(220)}>
            <a href={TEL} data-first-call className="btn-clay h-14 text-[17px] lg:text-[16px]"><Phone className="size-[19px]" />Call {PHONE}</a>
            <a href="#callback" className="btn h-14 border-[1.5px] border-white/40 hover:border-white">Request a callback</a>
          </div>
        )}
      </div>
    </section>
  );
}

/* Opening copy beside the photo that overlaps the hero */
export function Intro({ eyebrow, title, body, images, children }: { eyebrow?: string; title: string; body: Node[]; images: PhotoT[]; children?: ReactNode }) {
  const [main, second] = images;
  return (
    <section className="gutter relative z-10 grid gap-8 pb-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-[clamp(48px,6vw,88px)] lg:pb-[104px]">
      <div className="relative -mt-16 self-start lg:-mt-[120px]">
        <div className="enter h-[240px] overflow-hidden rounded-[18px] sm:h-[340px] lg:h-[480px] lg:rounded-[22px]" style={d(260)}>
          <Photo src={main.src} alt={main.alt} priority sizes="(min-width: 900px) 640px, 100vw" className="h-full w-full" />
        </div>
        {second && (
          <div className="enter absolute right-6 -bottom-12 hidden h-[190px] w-[240px] overflow-hidden rounded-2xl border-[6px] border-sand xl:block" style={d(420)}>
            <Photo src={second.src} alt={second.alt} sizes="240px" className="h-full w-full" />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-5 lg:gap-7 lg:pt-16">
        <div className="flex flex-col gap-2 lg:gap-4">
          {eyebrow && <p className="text-xs font-semibold tracking-[.12em] text-clay uppercase">{eyebrow}</p>}
          <h2 className="h2">{title}</h2>
        </div>
        <Column nodes={body} />
        {children}
      </div>
    </section>
  );
}
