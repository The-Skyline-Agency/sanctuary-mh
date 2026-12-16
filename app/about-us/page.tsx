import { LinkGrid } from "@/components/link-grid";
import { Locations } from "@/components/locations";
import { Intro, PageHero } from "@/components/page-hero";
import { Heading, HelpBand, Insurance, WhyAndCallback } from "@/components/sections";
import { getPage, lead, type TextBlock } from "@/lib/content";
import { meta } from "@/lib/metadata";

const page = getPage("/about-us");
export const metadata = meta(page.path, page.title, page.description);

export default function About() {
  return (
    <>
      <PageHero title={page.h1} lead={lead(page.path)} />
      <Intro {...(page.blocks[0] as TextBlock)} />
      <section className="flex flex-col gap-7 bg-white py-14 lg:gap-12 lg:py-[104px]">
        <Heading eyebrow="What to expect" title="Levels of care" className="gutter" />
        <LinkGrid set="treatment" />
      </section>
      <WhyAndCallback />
      <Locations />
      <Insurance />
      <HelpBand />
    </>
  );
}
