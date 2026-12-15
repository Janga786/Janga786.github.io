import type { MediaItem } from "@/lib/types";
import { WhereTag } from "@/components/WhereTag";

/** "50 s" or "1 min 42 s". */
function clipLength(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m ? `${m} min ${s} s` : `${s} s`;
}

/**
 * A photo or a clip with its caption. Videos never autoplay: they show a
 * poster frame, load nothing until played, start muted and have controls.
 * Each clip states its length before it is played. None has an audio track.
 */
export function Figure({
  media,
  eager = false,
  sizes = "(min-width: 1120px) 720px, 100vw",
  className = "",
}: {
  media: MediaItem;
  eager?: boolean;
  /** Layout width hint for images that have a small variant. */
  sizes?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        {media.kind === "video" ? (
          <video
            src={media.src}
            poster={media.poster}
            width={media.width}
            height={media.height}
            controls
            muted
            playsInline
            preload="none"
            aria-label={media.alt}
            className="block h-auto w-full"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={media.src}
            srcSet={media.srcSmall ? `${media.srcSmall} 800w, ${media.src} ${media.width}w` : undefined}
            sizes={media.srcSmall ? sizes : undefined}
            alt={media.alt}
            width={media.width}
            height={media.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={eager ? "high" : undefined}
            className="block h-auto w-full"
          />
        )}
      </div>
      <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-sm leading-relaxed text-muted">
        {media.where ? <WhereTag where={media.where} /> : null}
        {media.kind === "video" && media.seconds ? (
          <span className="label whitespace-nowrap">Video · {clipLength(media.seconds)} · no sound</span>
        ) : null}
        <span className="min-w-0 flex-1 basis-64">{media.caption}</span>
      </figcaption>
    </figure>
  );
}
