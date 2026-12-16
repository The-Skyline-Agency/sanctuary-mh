/* First-screen title: each word rises in turn, using CSS only */
export function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  return text.split(" ").map((w, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="enter-word" style={{ "--d": `${delay + i * 55}ms` } as React.CSSProperties}>{w}</span>
    </span>
  ));
}
