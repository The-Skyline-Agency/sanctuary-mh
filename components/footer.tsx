import Link from "next/link";
import { PHONE, TEL } from "@/lib/site";
import { Facebook, Instagram, LinkedIn } from "./icons";

const groups = [
  { title: "About", links: [["/about-us", "Who we are"], ["/our-facility", "Explore facility"], ["/insurance", "Admissions"], ["/blog", "Blog"], ["/contact", "Contact"]] },
  { title: "Treatment", links: [["/treatment/inpatient-florida", "Residential"], ["/treatment/partial-hospitalization", "Partial day"], ["/treatment/intensive-outpatient", "IOP"], ["/treatment/outpatient", "Outpatient"], ["/conditions", "What we treat"]] },
];
const social = [
  ["Instagram", "https://www.instagram.com/sanctuarymhw/", Instagram],
  ["Facebook", "https://www.facebook.com/sanctuarymhw", Facebook],
  ["LinkedIn", "https://www.linkedin.com/company/sanctuary-mental-health-wellness/", LinkedIn],
] as const;

export function Footer() {
  return (
    <footer className="gutter flex flex-1 flex-col gap-7 bg-night pt-12 pb-10 text-[15px] text-[#d9dcd0] lg:grid lg:grid-cols-[1.1fr_1.3fr_auto] lg:content-start lg:gap-x-[clamp(40px,6vw,96px)] lg:gap-y-14 lg:pt-20 lg:pb-28">
      <div className="flex items-center justify-between lg:flex-col lg:items-start lg:justify-start lg:gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Sanctuary Mental Health & Wellness" width={1873} height={388} loading="lazy" className="h-auto w-40 lg:w-[220px]" />
        <div className="flex gap-1 lg:-ml-3">
          {social.map(([name, href, Icon]) => (
            <a key={name} href={href} aria-label={name} className="flex size-11 items-center justify-center text-white transition-opacity hover:opacity-70"><Icon /></a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {groups.map((g) => (
          <div key={g.title} className="flex flex-col items-start gap-2.5">
            <div className="text-xs font-semibold tracking-[.12em] text-[#9ea493] uppercase">{g.title}</div>
            {g.links.map(([href, title]) => <Link key={href} href={href} className="hover:text-white">{title}</Link>)}
          </div>
        ))}
      </div>
      <a href={TEL} className="btn-clay h-[54px] lg:px-8">Call {PHONE}</a>
      <div className="flex flex-col items-center gap-5 border-t border-[#2e3226] pt-7 text-center lg:col-span-full lg:flex-row lg:gap-7 lg:pt-9 lg:text-left">
        <a href="https://www.legitscript.com/websites/?checker_keywords=sanctuarymh.com" aria-label="LegitScript certified – verify approval">
          {/* LegitScript requires its seal to load from its own servers; not lazy, so it is there on arrival */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://static.legitscript.com/seals/43422368.png" alt="LegitScript Certified" width={84} height={91} className="block h-auto w-[84px]" />
        </a>
        <div className="flex flex-col gap-1.5 text-[13px] text-[#a3a898]">
          <div>© 2026 Sanctuary Mental Health & Wellness</div>
          <Link href="/privacy-policy" className="text-[#d9dcd0] underline hover:text-white">Privacy Policy</Link>
        </div>
        <a href="https://centricbh.com/" className="flex flex-col items-center gap-2.5 lg:ml-auto lg:flex-row lg:gap-4 text-xs tracking-[.08em] text-[#a3a898] uppercase hover:text-white">
          A Centric Behavioral Health company
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/centric.png" alt="Centric Mental Health" width={264} height={77} loading="lazy" className="h-auto w-[132px] lg:w-[96px]" />
        </a>
      </div>
    </footer>
  );
}
