import Link from "next/link";
import { formatDate, type Post } from "@/lib/content";
import { Photo } from "./photo";

export function PostCard({ post }: { post: Post }) {
  return (
    <li data-rv>
      <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-3.5">
        <div className="h-[220px] overflow-hidden rounded-2xl lg:h-[250px] lg:rounded-[18px]">
          <Photo src={post.image} alt="" sizes="(min-width: 900px) 400px, 100vw" className="h-full w-full transition-transform duration-600 ease-out-expo group-hover:scale-103" />
        </div>
        <time dateTime={post.date} className="text-[14px] text-soft">{formatDate(post.date)}</time>
        <h3 className="font-serif text-[22px] leading-[1.22] font-medium decoration-1 underline-offset-4 group-hover:underline lg:text-[24px]">{post.title}</h3>
      </Link>
    </li>
  );
}
