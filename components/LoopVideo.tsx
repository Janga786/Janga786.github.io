"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A short silent clip that loops while it is on screen. It never starts for a
 * visitor who asked for reduced motion or reduced data, and it always has a
 * pause button.
 */
export function LoopVideo({
  src,
  poster,
  width,
  height,
  label,
}: {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stopped.current) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.3 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      stopped.current = false;
      video.play().catch(() => undefined);
    } else {
      stopped.current = true;
      video.pause();
    }
  }

  return (
    <>
      <span className="vh">{label}</span>
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="vid-btn" onClick={toggle} aria-label={playing ? "Pause the clip" : "Play the clip"}>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
          {playing ? <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" /> : <path d="M3 1.2 10.5 6 3 10.8z" />}
        </svg>
      </button>
    </>
  );
}
