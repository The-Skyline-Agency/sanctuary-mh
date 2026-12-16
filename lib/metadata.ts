import type { Metadata } from "next";

export const meta = (path: string, title: string, description: string, image?: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: [image ?? "/images/hero-exterior.webp"] },
});
