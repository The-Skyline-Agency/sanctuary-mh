import Link from "next/link";
import { VerifyForm } from "@/components/callback-form";
import { Chevron } from "@/components/icons";
import { Intro, PageHero } from "@/components/page-hero";
import { Heading, HelpBand, Insurance } from "@/components/sections";
import { getPage, lead, type TextBlock } from "@/lib/content";
import { meta } from "@/lib/metadata";

const page = getPage("/insurance");
export const metadata = meta(page.path, page.title, page.description);

export default function InsurancePage() {
  const [intro, process] = page.blocks.filter((b): b is TextBlock => b.type === "text");
  const start = process.body.findIndex((n) => n.t === "h3");
  const steps: { title: string; text: string[] }[] = [];
  for (const n of process.body.slice(start)) {
    if (n.t === "h3") steps.push({ title: n.html, text: [] });
    else if (n.t === "p") steps.at(-1)!.text.push(n.html);
  }
  return (
    <>
      <PageHero title={page.h1} lead={lead(page.path)} />
      <Intro {...intro}>
        <div data-rv className="flex flex-wrap gap-x-7">
          <Link href="/insurance/anthem-bcbs" className="more">Anthem BCBS <Chevron /></Link>
          <Link href="/insurance/bcbs-of-tn" className="more">BCBS of Tennessee <Chevron /></Link>
        </div>
      </Intro>
      <Insurance />
      <section id="callback" className="gutter py-14 lg:py-[104px]"><div className="mx-auto max-w-[860px]"><VerifyForm /></div></section>
      <section className="gutter flex flex-col gap-9 bg-white py-14 lg:gap-16 lg:py-[104px]">
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-[clamp(48px,6vw,96px)]">
          <Heading eyebrow={process.eyebrow} title={process.title} />
          <div data-rv className="prose">{process.body.slice(0, start).map((n, i) => n.t === "p" && <p key={i} dangerouslySetInnerHTML={{ __html: n.html }} />)}</div>
        </div>
        <ol className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {steps.map((s, i) => (
            <li key={s.title} data-rv className="flex flex-col gap-3 rounded-[18px] border border-line bg-sand p-6 lg:gap-4 lg:rounded-[22px] lg:p-8">
              <span aria-hidden className="font-serif text-[38px] leading-none font-medium text-clay lg:text-[54px]">{i + 1}</span>
              <h3 className="text-[20px] font-semibold">{s.title}</h3>
              {s.text.map((html, j) => <p key={j} className="text-soft" dangerouslySetInnerHTML={{ __html: html }} />)}
            </li>
          ))}
        </ol>
      </section>
      <HelpBand />
    </>
  );
}
