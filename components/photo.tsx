import Image from "next/image";
import { imageSize } from "@/lib/content";

type Props = { src: string; alt: string; sizes: string; className?: string; priority?: boolean; parallax?: boolean };

export function Photo({ src, alt, sizes, className = "", priority, parallax }: Props) {
  const [width, height] = imageSize(src);
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={priority}
      data-parallax={parallax || undefined}
      className={`object-cover ${className}`}
    />
  );
}
