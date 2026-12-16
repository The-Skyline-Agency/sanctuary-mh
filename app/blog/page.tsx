import Link from "next/link";
import { Chevron } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { PostCard } from "@/components/post-card";
import { HelpBand } from "@/components/sections";
import { formatDate, posts } from "@/lib/content";
import { meta } from "@/lib/metadata";

export const metadata = meta("/blog", "Blog", "Articles on therapy, recovery and everyday mental health from the team at Sanctuary Mental Health & Wellness.");

export default function Blog() {
  const [first, ...rest] = posts;
  return (
    <>
      <PageHero title="Blog" cta={false} />
      <section className="gutter relative z-10 flex flex-col gap-12 pb-14 lg:gap-20 lg:pb-[104px]">
        <Link href={`/blog/${first.slug}`} className="group -mt-16 grid gap-6 lg:-mt-[120px] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-[clamp(48px,6vw,88px)]">
          <div className="enter h-[240px] overflow-hidden rounded-[18px] sm:h-[340px] lg:h-[480px] lg:rounded-[22px]">
            <Photo src={first.image} alt="" priority sizes="(min-width: 900px) 640px, 100vw" className="h-full w-full transition-transform duration-600 ease-out-expo group-hover:scale-103" />
          </div>
          <div className="flex flex-col gap-3 lg:gap-5 lg:self-end lg:pb-6">
            <time dateTime={first.date} className="text-[15px] text-soft">{formatDate(first.date)}</time>
            <h2 className="h2">{first.title}</h2>
            <span className="more">Read article <Chevron /></span>
          </div>
        </Link>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">{rest.map((p) => <PostCard key={p.slug} post={p} />)}</ul>
      </section>
      <HelpBand />
    </>
  );
}
