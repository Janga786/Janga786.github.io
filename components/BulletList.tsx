/** Plain list with a short rule as the bullet. */
export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-muted">
          <span aria-hidden="true" className="mt-[0.72em] h-px w-3.5 shrink-0 bg-line-strong" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}
