const line = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export function Phone({ className = "size-5" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" {...line} strokeWidth={1.8} className={className}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>;
}

export function Chevron({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" {...line} strokeWidth={2.4} className={`chev ${className}`}><path d="M9 5l7 7-7 7" /></svg>;
}

export function MenuIcon() {
  return <svg viewBox="0 0 24 24" {...line} strokeWidth={1.8} className="size-5"><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
}

export function Close() {
  return <svg viewBox="0 0 24 24" {...line} strokeWidth={1.8} className="size-5"><path d="M6 6l12 12M18 6L6 18" /></svg>;
}

export function Lock() {
  return <svg viewBox="0 0 24 24" {...line} strokeWidth={2} className="size-3.5 flex-none"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>;
}

export function Target() {
  return <svg viewBox="0 0 24 24" {...line} strokeWidth={1.7} className="size-[22px]"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg>;
}

export function People() {
  return <svg viewBox="0 0 24 24" {...line} strokeWidth={1.7} className="size-[22px]"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5" /><circle cx="17" cy="9" r="2.5" /><path d="M17 14c2.4 0 4.2 1.6 4.6 4" /></svg>;
}

export function Shield() {
  return <svg viewBox="0 0 24 24" {...line} strokeWidth={1.7} className="size-[22px]"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>;
}

export function Star() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-[15px]"><path d="M12 2l3 6.6 7 .7-5.3 4.8 1.6 7L12 17.4 5.7 21.1l1.6-7L2 9.3l7-.7z" /></svg>;
}

export function Google() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className="size-5 flex-none">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function Instagram() {
  return <svg viewBox="0 0 24 24" {...line} strokeWidth={1.7} className="size-5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></svg>;
}

export function Facebook() {
  return <svg viewBox="0 0 24 24" {...line} fill="currentColor" strokeWidth={0.8} className="size-5"><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" /></svg>;
}

export function LinkedIn() {
  return <svg viewBox="0 0 24 24" {...line} strokeWidth={1.7} className="size-5"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>;
}

/* The four petals of the Sanctuary mark, drawn flat behind sections */
export function Bloom({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 359 368" aria-hidden data-bloom className={`pointer-events-none absolute -z-10 fill-white opacity-[.07] ${className}`}>
      <path d="M74.35 79.36V0C102.02 25.94 155.92 79.36 155.92 79.36L156.47 160.94H74.35L0 79.36H74.35Z" />
      <path d="M284.65 79.36V0C256.98 25.94 203.08 79.36 203.08 79.36L202.53 160.94H282.98L359 79.36H284.65Z" />
      <path d="M284.65 288.64V368C256.98 342.06 230.41 314.94 203.08 288.64C202.53 261.64 202.53 207.62 202.53 207.62L284.09 207.56L359 288.64H284.65Z" />
      <path d="M74.35 288.64V368C102.02 342.06 128.59 314.94 155.92 288.64C156.47 261.64 156.47 207.62 156.47 207.62L75.46 207.56L0 288.64H74.35Z" />
    </svg>
  );
}
