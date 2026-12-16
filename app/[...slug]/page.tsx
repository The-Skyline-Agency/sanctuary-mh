import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RowLinks } from "@/components/body";
import { LinkGrid } from "@/components/link-grid";
import { Intro, PageHero } from "@/components/page-hero";
import { Heading, HelpBand, Insurance, Stats, WhyAndCallback } from "@/components/sections";
import { TextSection } from "@/components/text-section";
import { childPages, getPage, lead, pages, type SetName, type TextBlock } from "@/lib/content";
import { meta } from "@/lib/metadata";

/* These have their own layout in their own folders */
const custom = new Set(["/about-us", "/contact", "/location", "/our-facility", "/insurance", "/privacy-policy"]);
const more: Record<string, { eyebrow: string; title: string }> = {
  "/conditions": { eyebrow: "Wellness and prevention", title: "More mental health resources" },
  "/tennessee": { eyebrow: "Areas we serve", title: "Cities in Tennessee" },
  "/florida": { eyebrow: "Areas we serve", title: "Cities in Florida" },
};

type Props = { params: Promise<{ slug: string[] }> };
const pathOf = async (params: Props["params"]) => `/${(await params).slug.join("/")}`;

export const dynamicParams = false;
export const generateStaticParams = () => pages.filter((p) => !custom.has(p.path)).map((p) => ({ slug: p.path.slice(1).split("/") }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage(await pathOf(params));
  return meta(page.path, page.title, page.description);
}

export default async function ContentPage({ params }: Props) {
  const page = getPage(await pathOf(params));
  const [intro, ...rest] = page.blocks.filter((b): b is TextBlock => b.type === "text");
  const extra = more[page.path];

  const shown = new Set<SetName>();
  const sections: ReactNode[] = [];
  const formAfter = Math.ceil(rest.length * 0.6);
  let white = true;
  let photos = 0;
  let endsWhite = false;
  rest.forEach((block, i) => {
    const tone = block.green ? "moss" : white ? "white" : "sand";
    const links = block.body.find((n) => n.t === "links");
    sections.push(<TextSection key={i} block={block} tone={tone} flip={photos % 2 === 0} current={page.path} shown={shown} />);
    if (links?.t === "links") sections.push(<div key={`links-${i}`} className={`seamless pb-14 lg:pb-[104px] ${white ? "bg-white" : "bg-sand"}`}><LinkGrid set={links.set} /></div>);
    if (block.images.length) photos++;
    if (!block.green) white = !white;
    endsWhite = tone === "white";
    if (i === formAfter - 1) {
      sections.push(<WhyAndCallback key="callback" />);
      white = true;
      endsWhite = false;
    }
  });

  const hasStats = page.blocks.some((b) => b.type === "stats");
  if (extra || hasStats) endsWhite = false;

  return (
    <>
      <PageHero title={page.h1} lead={lead(page.path)} />
      <Intro {...intro} />
      {sections}
      {extra && (
        <section className="gutter grid gap-6 bg-sand py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-[clamp(48px,6vw,96px)] lg:py-[104px]">
          <Heading {...extra} className="lg:sticky lg:top-[116px] lg:self-start" />
          <div data-rv><RowLinks items={childPages(page.path)} /></div>
        </section>
      )}
      {hasStats && <div className="gutter bg-sand py-14 lg:py-[72px]"><Stats /></div>}
      {/* keeps two white sections from touching */}
      {endsWhite ? <><HelpBand /><Insurance /></> : <><Insurance /><HelpBand /></>}
    </>
  );
}
