"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/*
 * Scroll animations for the whole site, driven by data attributes:
 *   data-rv       rises into place        data-words    title reveals word by word
 *   data-pic      photo opens up          data-parallax photo drifts inside its frame
 *   data-count    number counts up        data-bloom    petals of the mark unfold
 * Anything already on screen at load is left alone, so content never flashes.
 */
export function Motion() {
  const path = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const below = (sel: string) =>
          gsap.utils.toArray<HTMLElement>(sel).filter((el) => {
            const r = el.getBoundingClientRect();
            return r.height > 0 && r.top > innerHeight * 0.9;
          });

        const rise = below("[data-rv]");
        gsap.set(rise, { opacity: 0, y: 22 });
        ScrollTrigger.batch(rise, {
          start: "top 92%",
          once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.055, clearProps: "opacity,transform" }),
        });

        for (const el of below("[data-words]")) {
          const split = SplitText.create(el, { type: "words" });
          gsap.from(split.words, {
            opacity: 0,
            y: "0.5em",
            filter: "blur(6px)",
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.055,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onComplete: () => split.revert(),
          });
        }

        for (const el of below("[data-pic]")) {
          gsap.from(el, {
            opacity: 0,
            clipPath: "inset(12% 6% 12% 6% round 22px)",
            duration: 1.1,
            ease: "expo.out",
            clearProps: "opacity,clipPath",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        }

        for (const img of gsap.utils.toArray<HTMLElement>("[data-parallax]")) {
          gsap.fromTo(img, { yPercent: -10.7 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        }

        for (const el of below("[data-count]")) {
          const end = Number(el.dataset.count);
          const digits = Number.isInteger(end) ? 0 : 1;
          const n = { v: 0 };
          gsap.to(n, { v: end, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true }, onUpdate: () => { el.textContent = n.v.toFixed(digits); } });
        }

        for (const svg of gsap.utils.toArray<SVGElement>("[data-bloom]")) {
          gsap.from(svg.children, {
            opacity: 0,
            rotation: -24,
            scale: 0.45,
            svgOrigin: "179.5 184",
            duration: 1.8,
            ease: "expo.out",
            stagger: 0.14,
            scrollTrigger: { trigger: svg.parentElement, start: "top 75%", once: true },
          });
        }
      });

      const ro = new ResizeObserver(() => ScrollTrigger.refresh());
      const main = document.getElementById("main");
      if (main) ro.observe(main);
      return () => ro.disconnect();
    },
    { dependencies: [path], revertOnUpdate: true },
  );

  return null;
}
