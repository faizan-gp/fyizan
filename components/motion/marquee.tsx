// An endless strip of words. The list is drawn twice and slid by half its
// width (CSS, see .marquee), so the loop has no seam. The copy is hidden
// from assistive tech.
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={`${item}-${i}`}>
          <span className="star" aria-hidden="true">✦</span>
          {item}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
