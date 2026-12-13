/** Numbered section heading with a hairline rule, like a datasheet section. */
export function SectionHead({
  index,
  title,
  lede,
  id,
  as: Heading = "h2",
}: {
  index?: string;
  title: string;
  lede?: string;
  id?: string;
  as?: "h2" | "h3";
}) {
  return (
    <div className="mb-8">
      <div className="flex items-baseline gap-3 border-t border-line-strong pt-3">
        {index ? (
          <span aria-hidden="true" className="label text-accent">
            {index}
          </span>
        ) : null}
        <Heading id={id} className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">
          {title}
        </Heading>
      </div>
      {lede ? <p className="mt-3 max-w-[62ch] leading-relaxed text-muted">{lede}</p> : null}
    </div>
  );
}
