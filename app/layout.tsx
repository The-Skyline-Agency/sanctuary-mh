import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { CallFab } from "@/components/call-fab";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Motion } from "@/components/motion";
import { nav } from "@/lib/nav";
import { INDEXABLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Sanctuary Mental Health & Wellness | Tennessee & Florida", template: "%s | Sanctuary Mental Health & Wellness" },
  description: "Evidence-based mental health treatment in Tennessee and Florida, including residential care in Southwest Ranches. Call (888) 387-0791.",
  openGraph: { type: "website", siteName: "Sanctuary Mental Health & Wellness", images: ["/images/hero-exterior.webp"] },
  robots: INDEXABLE ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#8b9471" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-50 bg-white px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
        <Header nav={nav} />
        <main id="main">{children}</main>
        <Footer />
        <CallFab />
        <Motion />
      </body>
    </html>
  );
}
