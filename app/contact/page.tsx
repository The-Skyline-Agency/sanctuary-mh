import { CallbackForm } from "@/components/callback-form";
import { Locations } from "@/components/locations";
import { Intro, PageHero } from "@/components/page-hero";
import { Heading, Insurance } from "@/components/sections";
import { getPage, lead, type TextBlock } from "@/lib/content";
import { meta } from "@/lib/metadata";
import { EMAIL, PHONE, TEL } from "@/lib/site";

const page = getPage("/contact");
export const metadata = meta(page.path, page.title, page.description);
const big = "font-serif text-[26px] leading-[1.2] font-medium underline decoration-edge decoration-1 underline-offset-[6px] hover:decoration-ink lg:text-[32px]";

export default function Contact() {
  return (
    <>
      <PageHero title={page.h1} lead={lead(page.path)} />
      <Intro {...(page.blocks[0] as TextBlock)} />
      <div className="gutter grid gap-10 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-[clamp(48px,6vw,96px)] lg:pb-[104px]">
        <div className="flex flex-col gap-7 lg:gap-9">
          <Heading title="Get in touch" />
          <div data-rv className="flex flex-col items-start gap-1.5"><h3 className="text-soft">Give us a call</h3><a href={TEL} className={big}>{PHONE}</a></div>
          <div data-rv className="flex flex-col items-start gap-1.5"><h3 className="text-soft">Email address</h3><a href={`mailto:${EMAIL}`} className={big}>{EMAIL}</a></div>
        </div>
        <section id="callback"><CallbackForm /></section>
      </div>
      <Locations />
      <Insurance />
    </>
  );
}
