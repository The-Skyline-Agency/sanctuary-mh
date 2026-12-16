"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PHONE, TEL } from "@/lib/site";
import { Phone } from "./icons";

/* On mobile and short windows the button waits until the first call button on the page has scrolled away */
export function CallFab() {
  const path = usePathname();
  const [wait, setWait] = useState(true);

  useEffect(() => {
    const first = document.querySelector("[data-first-call]");
    if (!first) return setWait(false);
    const io = new IntersectionObserver(([e]) => setWait(e.isIntersecting || e.boundingClientRect.top > 0));
    io.observe(first);
    return () => io.disconnect();
  }, [path]);

  return (
    <a
      href={TEL}
      aria-label={`Call Us ${PHONE}`}
      className={`fab fixed right-5 bottom-[calc(20px+env(safe-area-inset-bottom))] z-30 flex size-[60px] items-center justify-center rounded-full bg-clay text-white shadow-[0_6px_20px_rgb(31_34_25/.3)] transition-[opacity,scale,visibility,background-color] duration-300 hover:bg-clay-deep lg:right-8 lg:bottom-8 lg:h-[58px] lg:w-auto lg:gap-2.5 lg:pr-[26px] lg:pl-[22px] lg:text-[17px] lg:font-semibold ${wait ? "max-lg:invisible max-lg:scale-80 max-lg:opacity-0 [@media(max-height:720px)]:invisible [@media(max-height:720px)]:scale-80 [@media(max-height:720px)]:opacity-0" : ""}`}
    >
      <Phone className="size-[26px] lg:size-[22px]" />
      <span className="hidden lg:inline">Call Us</span>
    </a>
  );
}
