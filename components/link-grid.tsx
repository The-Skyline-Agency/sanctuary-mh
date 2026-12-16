import { cards, type SetName } from "@/lib/content";
import { PhotoCard } from "./sections";

/* All items of a hub page: photo card plus its summary */
export function LinkGrid({ set }: { set: SetName }) {
  return (
    <ul className="gutter grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
      {cards[set].map((c) => (
        <li key={c.href} className="flex flex-col gap-3.5">
          <PhotoCard href={c.href} img={c.img} title={c.title} className="h-[230px] lg:h-[280px]" />
          <p data-rv className="text-soft">{c.desc}</p>
        </li>
      ))}
    </ul>
  );
}
