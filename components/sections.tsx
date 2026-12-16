import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { PHONE, TEL } from "@/lib/site";
import { CallbackForm } from "./callback-form";
import { Chevron, People, Phone, Shield, Target } from "./icons";
import { Photo } from "./photo";

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return <p data-rv className={`text-xs leading-[1.55] font-semibold tracking-[.12em] uppercase ${light ? "text-peach" : "text-clay"}`}>{children}</p>;
}

export function Heading({ eyebrow, title, children, light, tight, className = "" }: { eyebrow?: string; title: string; children?: ReactNode; light?: boolean; tight?: boolean; className?: string }) {
  return (
    <div className={`flex flex-col gap-2 ${tight ? "" : "lg:gap-4"} ${className}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 data-words className={`h2 ${title.length > 42 ? "h2-long" : ""}`}>{title}</h2>
      {children}
    </div>
  );
}

/* Photo card with its title over a soft gradient */
export function PhotoCard({ href, img, title, className = "" }: { href: string; img: string; title: string; className?: string }) {
  return (
    <Link href={href} data-rv className={`group relative block overflow-hidden rounded-2xl lg:rounded-[18px] ${className}`}>
      <Photo src={img} alt="" sizes="(min-width: 900px) 400px, 280px" className="h-full w-full transition-transform duration-600 ease-out-expo group-hover:scale-103" />
      <div className="cap">{title}<Chevron /></div>
    </Link>
  );
}

const insurers = [
  ["anthem", "Anthem", 480, 73], ["beacon", "Beacon", 480, 383], ["blue-cross-blue-shield", "Blue Cross Blue Shield", 480, 394],
  ["compsych", "ComPsych", 480, 110], ["health-net", "Health Net", 458, 218], ["magellan", "Magellan", 418, 142],
  ["multiplan", "MultiPlan", 480, 86], ["three-rivers", "Three Rivers", 352, 144], ["value-options", "ValueOptions", 400, 150],
] as const;

export function Insurance() {
  return (
    <section id="insurance" className="flex flex-col gap-5 overflow-hidden bg-white py-12 lg:gap-11 lg:py-20">
      <div className="gutter flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        <Heading eyebrow="Insurance coverage" title="We accept most major insurance plans" tight>
          <p data-rv className="text-soft">Contact our team and we’ll verify your benefits before you start.</p>
        </Heading>
        <Link href="/insurance" className="more order-last max-lg:hidden">Verify my benefits <Chevron /></Link>
      </div>
      <div className="max-lg:gutter lg:strip lg:flex" data-rv>
        {[0, 1, 2].map((copy) => (
          <div key={copy} aria-hidden={copy > 0 || undefined} className={`lg:strip-track grid-cols-3 gap-2 lg:flex lg:flex-none lg:gap-7 lg:pr-7 ${copy ? "hidden" : "grid"}`}>
            {insurers.map(([file, name, w, h]) => (
              <div key={file} className="flex h-16 items-center justify-center rounded-[10px] border border-[#e4dfd2] bg-white px-2.5 py-2 lg:h-[136px] lg:w-[236px] lg:flex-none lg:rounded-[14px] lg:px-9 lg:py-7">
                <Image src={`/insurers/${file}.webp`} alt={copy ? "" : name} width={w} height={h} unoptimized className="h-full w-full object-contain" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="gutter lg:hidden"><Link href="/insurance" className="more">Verify my benefits <Chevron /></Link></div>
    </section>
  );
}

const reasons = [
  [Target, "Dedicated to you", "Tailor-made treatment plans that fit your individual needs."],
  [People, "Compassionate team", "Expert staff who care about your outcomes."],
  [Shield, "We’re trusted", "Licensed, accredited and LegitScript certified."],
] as const;

export function WhyAndCallback() {
  return (
    <div className="gutter grid gap-14 bg-sand py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-[clamp(48px,6vw,96px)] lg:py-[104px]">
      <section className="flex flex-col gap-6 lg:gap-10">
        <h2 data-words className="h2">Why Sanctuary</h2>
        <div className="flex flex-col gap-[22px] lg:gap-[34px]">
          {reasons.map(([Icon, title, text]) => (
            <div key={title} data-rv className="flex items-start gap-4">
              <div className="flex size-11 flex-none items-center justify-center rounded-xl bg-mist text-moss"><Icon /></div>
              <div className="flex flex-col gap-0.5">
                <h3 className="text-[17px] font-semibold lg:text-[20px]">{title}</h3>
                <p className="text-[15px] text-soft lg:text-[17px]">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="callback"><CallbackForm /></section>
    </div>
  );
}

const stats = [
  [6.8, "Americans live with an anxiety disorder"], [17.3, "Americans live with depression"],
  [5.7, "Americans live with bipolar disorder"], [13, "Americans live with PTSD"],
] as const;

export function Stats() {
  return (
    <div data-rv className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
      {stats.map(([n, text]) => (
        <div key={text} className="flex flex-col gap-1 bg-white px-4 py-[18px] lg:gap-2.5 lg:px-7 lg:py-8">
          <div className="font-serif text-[38px] leading-none font-medium text-clay lg:text-[54px]"><span data-count={n}>{n}</span>M</div>
          <div className="text-[14px] leading-[1.4] text-soft lg:text-[16px]">{text}</div>
        </div>
      ))}
    </div>
  );
}

export function HelpBand() {
  return (
    <section className="gutter grid items-center gap-6 bg-sand py-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-[clamp(48px,6vw,88px)] lg:py-[104px]">
      <div data-pic className="h-[240px] overflow-hidden rounded-[18px] lg:h-[420px] lg:rounded-[22px]">
        <Photo src="/images/woman-smiling.webp" alt="Woman smiling" parallax sizes="(min-width: 900px) 640px, 100vw" className="h-[112%] w-full" />
      </div>
      <div className="flex flex-col gap-5 lg:gap-7">
        <Heading eyebrow="Get the help you need now" title="Begin your journey to wellness">
          <p data-rv className="text-soft lg:text-[18px]">Reach out to our caring admissions team today and learn more about your personal options for treatment.</p>
        </Heading>
        <div data-rv className="lg:self-start"><a href={TEL} className="btn-clay h-14"><Phone />Call {PHONE}</a></div>
      </div>
    </section>
  );
}
