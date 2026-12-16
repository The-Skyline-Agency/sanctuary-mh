"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/lib/nav";
import { PHONE, TEL } from "@/lib/site";
import { Chevron, Close, MenuIcon, Phone } from "./icons";

const round = "flex size-11 items-center justify-center rounded-full border-[1.5px] border-white/70 text-white";
const Logo = ({ className }: { className: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/logo.svg" alt="Sanctuary Mental Health & Wellness" width={1873} height={388} className={`h-auto ${className}`} />
);

export function Header({ nav }: { nav: NavItem[] }) {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const sheet = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setOpen(null);
    sheet.current?.close();
  }, [path]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const desktop = matchMedia("(min-width: 900px)");
    const onSize = () => desktop.matches && sheet.current?.close();
    addEventListener("keydown", onKey);
    desktop.addEventListener("change", onSize);
    return () => {
      removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onSize);
    };
  }, []);

  return (
    <header className="gutter z-40 flex h-16 items-center justify-between bg-sage lg:sticky lg:top-0 lg:h-[84px]">
      <Link href="/" aria-label="Sanctuary home" className="flex text-white">
        <Logo className="w-[118px] xs:w-[150px] lg:w-[150px] xl:w-[190px]" />
      </Link>

      <nav aria-label="Main" className="hidden gap-[clamp(14px,2.2vw,34px)] lg:flex" onMouseLeave={() => setOpen(null)}>
        {nav.map((item) => {
          const active = path === item.href || path.startsWith(`${item.href}/`);
          return (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => setOpen(item.href)}
              onFocus={() => setOpen(item.href)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
            >
              <Link
                href={item.href}
                aria-current={path === item.href ? "page" : undefined}
                onClick={() => setOpen(null)}
                className={`flex h-[84px] items-center text-[14px] whitespace-nowrap text-white decoration-1 underline-offset-[6px] hover:underline xl:text-[15px] ${active ? "underline" : ""}`}
              >
                {item.title}
              </Link>
              <div
                className={`absolute top-[76px] left-1/2 -translate-x-1/2 rounded-2xl bg-white p-2 shadow-[0_12px_32px_rgb(21_23_15/.18)] transition-[opacity,translate,visibility] duration-200 ${item.items.length > 7 ? "grid w-max grid-cols-[auto_auto] gap-x-2" : "w-max min-w-[220px]"} ${open === item.href ? "visible" : "invisible -translate-y-1.5 opacity-0"}`}
              >
                {item.items.map((l) => (
                  <Link key={l.href} href={l.href} onClick={() => setOpen(null)} className="block rounded-[10px] px-3.5 py-2.5 text-[15px] whitespace-nowrap text-ink hover:bg-sand">
                    {l.title}
                  </Link>
                ))}
                {item.all && (
                  <Link href={item.href} onClick={() => setOpen(null)} className="flex items-center gap-1.5 rounded-[10px] px-3.5 py-2.5 text-[15px] font-semibold text-clay hover:bg-sand">
                    {item.all}
                    <Chevron />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="flex items-center gap-2">
        <a href={TEL} className="flex h-11 items-center gap-1.5 rounded-full bg-white pr-3.5 pl-3 text-[15px] font-semibold whitespace-nowrap text-moss lg:h-12 lg:gap-2.5 lg:rounded-[14px] lg:bg-clay lg:px-[18px] lg:text-white lg:transition-colors lg:hover:bg-clay-deep">
          <Phone className="size-[18px] lg:size-5" />
          <span className="lg:hidden">Call Us</span>
          <span className="hidden lg:inline">{PHONE}</span>
        </a>
        <button type="button" aria-label="Open menu" aria-haspopup="dialog" className={`${round} lg:hidden`} onClick={() => sheet.current?.showModal()}>
          <MenuIcon />
        </button>
      </div>

      <dialog ref={sheet} aria-label="Menu" className="menu-sheet m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-moss text-white backdrop:bg-transparent">
        <div className="gutter sticky top-0 z-10 flex h-16 items-center justify-between bg-sage">
          <Logo className="w-[118px] xs:w-[150px]" />
          <button type="button" aria-label="Close menu" className={round} onClick={() => sheet.current?.close()}>
            <Close />
          </button>
        </div>
        <nav aria-label="Mobile" className="gutter flex flex-col pt-3 pb-10">
          {nav.map((item) => (
            <details key={item.href} name="menu" className="border-b border-white/15">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between font-serif text-[24px] font-medium">
                {item.title}
                <Chevron />
              </summary>
              <div className="flex flex-col pb-4">
                {item.all && <Link href={item.href} className="flex min-h-11 items-center font-semibold text-peach">{item.all}</Link>}
                {item.items.map((l) => (
                  <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined} onClick={() => path === l.href && sheet.current?.close()} className="flex min-h-11 items-center text-[17px] text-[#e4e7dc]">
                    {l.title}
                  </Link>
                ))}
              </div>
            </details>
          ))}
          <a href={TEL} className="btn-clay mt-8 h-14 text-[17px]"><Phone />Call {PHONE}</a>
        </nav>
      </dialog>
    </header>
  );
}
