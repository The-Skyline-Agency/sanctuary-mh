import type { Metadata } from "next";

/* Shown when a link to the site is shared */
export const ogImage = { url: "/og.jpg", width: 1200, height: 630, alt: "Sanctuary Mental Health & Wellness. Your future is waiting for you. (888) 387-0791, Tennessee and Florida." };
export const og = { type: "website", siteName: "Sanctuary Mental Health & Wellness", images: [ogImage] } satisfies Metadata["openGraph"];

export const meta = (path: string, title: string, description: string, image?: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...og, title, description, url: path, images: [image ?? ogImage] },
  twitter: { card: "summary_large_image" },
});
