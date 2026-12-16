import { getImageProps } from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Bloom, Chevron, Google, Phone, Star } from "@/components/icons";
import { Photo } from "@/components/photo";
import { Heading, Insurance, PhotoCard, Stats, WhyAndCallback } from "@/components/sections";
import { Words } from "@/components/words";
import { PHONE, TEL } from "@/lib/site";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const levels = [
  ["/treatment/intensive-outpatient", "Intensive Outpatient"], ["/treatment/outpatient", "Outpatient"], ["/treatment/sober-living-FL", "Sober Living · Florida"],
  ["/treatment/sober-living", "Sober Living · Tennessee"], ["/treatment/case-management", "Case Management"],
];
const conditions = [
  ["anxiety", "Anxiety"], ["depression", "Depression"], ["adhd-resource-guide", "ADHD"], ["bipolar-disorder", "Bipolar Disorder"], ["ptsd-trauma", "PTSD & Trauma"],
  ["mood-disorders", "Mood Disorders"], ["borderline-personality-disorder", "Borderline Personality"], ["personality-disorders", "Personality Disorders"],
  ["process-addictions", "Process Addictions"], ["thought-disorders", "Thought Disorders"],
];

function Hero() {
  const alt = "Sanctuary residential property in Southwest Ranches, Florida";
  const { props: { srcSet: desktop } } = getImageProps({ src: "/images/hero-exterior.webp", alt, width: 1500, height: 1000, sizes: "100vw" });
  const { props: mobile } = getImageProps({ src: "/images/exterior.webp", alt, width: 1500, height: 1000, sizes: "100vw", loading: "eager", fetchPriority: "high" });
  return (
    <section className="pb-12 lg:gutter lg:relative lg:isolate lg:grid lg:min-h-[clamp(620px,calc(100vh-84px),860px)] lg:grid-cols-[minmax(0,1fr)_auto] lg:content-center lg:gap-x-8 lg:overflow-hidden lg:bg-night lg:py-16">
      <div className="relative overflow-hidden lg:contents">
        <picture className="lg:absolute lg:inset-0 lg:-z-10 lg:after:absolute lg:after:inset-0 lg:after:bg-[linear-gradient(90deg,rgb(21_23_15/.88)_0%,rgb(21_23_15/.76)_30%,rgb(21_23_15/.46)_52%,transparent_76%)]">
          <source media="(min-width: 900px)" srcSet={desktop} sizes="100vw" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...mobile} alt={alt} className="settle block h-[300px] w-full object-cover sm:h-[420px] lg:h-full lg:object-[60%_42%]" />
        </picture>
        <div className="glass enter absolute bottom-4 left-5 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold lg:static lg:col-start-2 lg:row-start-1 lg:h-[60px] lg:gap-2.5 lg:self-end lg:rounded-xl lg:px-5 lg:text-[15px] lg:whitespace-nowrap" style={d(350)}>
          <span className="dot" />New location · Southwest Ranches, FL
        </div>
      </div>
      <div className="max-lg:gutter flex flex-col gap-4 pt-7 lg:col-start-1 lg:row-start-1 lg:w-[min(540px,100%)] lg:gap-6 lg:pt-0 lg:text-white">
        <h1 className="font-serif text-[40px] leading-[1.08] font-medium tracking-[-.01em] lg:text-[clamp(52px,5.6vw,80px)] lg:leading-[1.02] lg:tracking-[-.02em]"><Words text="Your future is waiting for you." /></h1>
        <p className="enter text-[17px] text-soft lg:text-[19px] lg:text-[#eef0e8]" style={d(150)}>Residential mental health treatment in Southwest Ranches, Florida, with care teams in Tennessee and Florida.</p>
        <div className="flex flex-col gap-2.5 pt-2 lg:gap-3 xl:flex-row">
          <a href={TEL} data-first-call className="btn-clay enter h-14 px-4 text-[17px] lg:h-[60px] lg:text-[16px] xl:flex-[1_1_0]" style={d(220)}><Phone className="size-[19px]" />Call {PHONE}</a>
          <a href="#callback" className="btn enter h-[52px] border-[1.5px] border-edge px-4 hover:border-ink lg:h-[60px] lg:border-sand lg:bg-sand lg:text-ink lg:hover:bg-white xl:flex-[1.25_1_0]" style={d(270)}>Request a confidential callback</a>
        </div>
        <div className="enter flex min-h-14 items-center justify-center gap-2 rounded-xl border border-[#d9d3c4] px-5 py-2 text-[13px] font-medium whitespace-nowrap max-xs:[zoom:.82] lg:min-h-[60px] lg:gap-3 lg:border-white/40 lg:text-[15px]" style={d(320)}>
          <span className="text-[18px] font-semibold">4.9</span>
          <span className="flex text-[#c2701f] lg:text-[#f0a75a]" role="img" aria-label="5 stars"><Star /><Star /><Star /><Star /><Star /></span>
          <span>Average Google Rating</span>
          <Google />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Insurance />

      <section id="about" className="gutter flex flex-col gap-5 py-14 lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-[clamp(48px,6vw,88px)] lg:py-[104px]">
        <div data-pic className="h-[240px] overflow-hidden rounded-[18px] lg:h-[500px] lg:rounded-[22px]">
          <Photo src="/images/residential.webp" alt="Living room at the Southwest Ranches facility" parallax sizes="(min-width: 900px) 680px, 100vw" className="h-[112%] w-full" />
        </div>
        <div className="flex flex-col gap-5">
          <Heading eyebrow="Sanctuary Mental Health & Wellness" title="The difference in mental health care">
            <p data-rv className="text-soft lg:text-[18px]">Sanctuary Wellness is a state-of-the-art mental health program that offers evidence-based treatment for mental health conditions.</p>
          </Heading>
          <div data-rv><Link href="/about-us" className="more">About us <Chevron /></Link></div>
        </div>
      </section>

      <section id="levels" className="flex flex-col gap-5 bg-white py-14 lg:gap-9 lg:py-[104px]">
        <Heading eyebrow="What to expect" title="Levels of care" tight className="gutter" />
        <div className="lg:gutter flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-[clamp(32px,4vw,56px)]">
          <div className="max-lg:gutter no-bar flex gap-3 overflow-x-auto lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible">
            <PhotoCard href="/treatment/inpatient-florida" img="/images/man-talking-to-a-woman.webp" title="Residential Inpatient" className="h-[230px] w-[280px] flex-none lg:h-[330px] lg:w-auto xl:h-[384px]" />
            <PhotoCard href="/treatment/partial-hospitalization" img="/images/support-group.webp" title="Partial Hospitalization" className="h-[230px] w-[280px] flex-none lg:h-[330px] lg:w-auto xl:h-[384px]" />
          </div>
          <div className="max-lg:gutter flex flex-col pt-2 lg:pt-0">
            {levels.map(([href, title]) => (
              <Link key={href} href={href} data-rv className="flex min-h-14 items-center justify-between border-t border-line font-medium last:border-b hover:bg-[#efeadf] lg:flex-1 lg:px-3 lg:text-[17px]">{title}<Chevron className="text-clay" /></Link>
            ))}
          </div>
        </div>
      </section>

      <section id="treat" className="gutter relative isolate flex flex-col gap-5 overflow-hidden bg-moss py-14 text-white lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[clamp(48px,6vw,96px)] lg:gap-y-8 lg:py-[104px]">
        <Heading light eyebrow="Our treatment options" title="What we treat">
          <p data-rv className="text-[#e4e7dc] lg:text-[18px]">Evidence-based, personalized care for a range of mental health conditions, at all of our locations.</p>
        </Heading>
        <div className="grid grid-cols-2 gap-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:gap-3">
          {conditions.map(([slug, title]) => (
            <Link key={slug} href={`/conditions/${slug}`} data-rv className="flex min-h-[52px] items-center justify-between rounded-xl bg-white/10 px-3.5 text-[15px] font-medium transition-colors hover:bg-white/20 lg:min-h-16 lg:px-[22px] lg:text-[17px]">{title}<Chevron /></Link>
          ))}
        </div>
        <div data-rv className="lg:self-start lg:justify-self-start"><Link href="/conditions" className="btn-sand h-[52px]">See all conditions</Link></div>
        <Bloom className="-top-14 -right-24 w-[300px] lg:top-auto lg:right-auto lg:-bottom-[190px] lg:left-[calc(var(--g)-190px)] lg:w-[600px]" />
      </section>

      <WhyAndCallback />

      <section id="facilities" className="gutter flex flex-col gap-8 bg-white py-14 lg:gap-14 lg:py-[104px]">
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-[clamp(48px,6vw,88px)] lg:gap-y-7">
          <Heading eyebrow="Explore" title="Our treatment centers in Tennessee & Florida" className="lg:col-start-2 lg:row-start-2" />
          <div data-pic className="h-[210px] overflow-hidden rounded-[18px] sm:h-[340px] lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:h-[420px] lg:rounded-[22px]">
            <Photo src="/images/exterior.webp" alt="Southwest Ranches facility at sunset" parallax sizes="(min-width: 900px) 620px, 100vw" className="h-[112%] w-full" />
          </div>
          <div data-rv className="lg:col-start-2 lg:row-start-3 lg:justify-self-start"><Link href="/our-facility" className="btn-line h-[52px]">Explore our facilities</Link></div>
        </div>
        <Stats />
      </section>
    </>
  );
}
