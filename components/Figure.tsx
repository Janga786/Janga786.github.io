import type { MediaItem } from "@/lib/types";

/** "50 s" or "1 min 42 s". */
function clipLength(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m ? m + " min " + s + " s" : s + " s";
}

/**
 * A photo or a clip in a frame, with its caption. Videos never autoplay: they
 * show a poster frame, load nothing until played, start muted and have controls.
 */
export function Figure({
  media,
  eager = false,
  sizes = "(min-width: 760px) 540px, 100vw",
  className,
  maxWidth,
}: {
  media: MediaItem;
  eager?: boolean;
  /** Layout width hint for images that have a small variant. */
  sizes?: string;
  className?: string;
  /** Keeps a small picture from being stretched. */
  maxWidth?: number;
}) {
  return (
    <figure className={className} style={maxWidth ? { maxWidth } : undefined}>
      <div className="frame">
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
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={media.src}
            srcSet={media.srcSmall ? media.srcSmall + " 800w, " + media.src + " " + media.width + "w" : undefined}
            sizes={media.srcSmall ? sizes : undefined}
            alt={media.alt}
            width={media.width}
            height={media.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={eager ? "high" : undefined}
          />
        )}
      </div>
      <figcaption>
        {media.caption}
        {media.kind === "video" && media.seconds ? " " + clipLength(media.seconds) + ", no sound." : null}
      </figcaption>
    </figure>
  );
}
