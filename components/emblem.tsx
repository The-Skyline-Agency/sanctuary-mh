"use client";

import { useEffect, useRef, useState } from "react";

/* Loads the 3D mark only when the browser is idle and the device can handle it; others get the flat mark */
export function Emblem({ className = "" }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    const el = box.current!;
    const { connection, deviceMemory = 8 } = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData || deviceMemory < 4) return setFlat(true);

    let dispose: (() => void) | undefined;
    let gone = false;
    const start = () =>
      import("./emblem-scene")
        .then(({ mountEmblem }) => {
          if (!gone) dispose = mountEmblem(el);
        })
        .catch(() => setFlat(true)); // no WebGL
    const idle = "requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 1500 }) : undefined;
    const timer = idle === undefined ? setTimeout(start, 300) : undefined;
    return () => {
      gone = true;
      if (idle !== undefined) cancelIdleCallback(idle);
      clearTimeout(timer);
      dispose?.();
    };
  }, []);

  return (
    <div ref={box} aria-hidden className={`pointer-events-none ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {flat && <img src="/icon.svg" alt="" className="enter h-full w-full p-[12%]" />}
    </div>
  );
}
