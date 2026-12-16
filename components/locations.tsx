import { locations, PHONE, TEL } from "@/lib/site";
import { Chevron } from "./icons";
import { Heading } from "./sections";

export function Locations() {
  return (
    <section className="flex flex-col gap-7 bg-white py-14 lg:gap-12 lg:py-[104px]">
      <Heading eyebrow="Open 24 hours a day, 7 days a week" title="Find a location" className="gutter" />
      <ul className="gutter grid gap-9 lg:grid-cols-3 lg:gap-6">
        {locations.map((l) => (
          <li key={l.name} data-rv className="flex flex-col gap-4">
            <iframe src={l.map} title={`Map of ${l.name}`} loading="lazy" className="h-[240px] w-full rounded-[18px] bg-mist lg:h-[280px]" />
            <div>
              <h3 className="font-serif text-[24px] leading-[1.2] font-medium">{l.name}</h3>
              <address className="mt-1.5 text-soft not-italic">{l.lines[0]}<br />{l.lines[1]}</address>
            </div>
            <div className="flex flex-wrap gap-x-6">
              <a href={l.directions} className="more">Get directions <Chevron /></a>
              <a href={TEL} className="more text-ink!">{PHONE}</a>
            </div>
          </li>
        ))}
      </ul>
      <div className="gutter">
        <p data-rv className="rounded-xl bg-sand px-5 py-4 text-soft"><strong className="font-semibold text-ink">Now open in Knoxville, Tennessee.</strong> Call <a href={TEL} className="text-clay underline underline-offset-4">{PHONE}</a> for details.</p>
      </div>
    </section>
  );
}
