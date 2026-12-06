"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type ReelPlayerProps = {
  src: string;
  poster: string;
  label: string;
  controls?: boolean;
  className?: string;
};

export function ReelPlayer({
  src,
  poster,
  label,
  controls = false,
  className = "",
}: ReelPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Ignore autoplay rejection on browsers that block muted playback.
      });
    }
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    } else {
      video.pause();
    }
  }

  return (
    <div className="relative bg-black">
      <video
        ref={videoRef}
        className={`aspect-video w-full bg-black object-cover ${className}`}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        controls={controls}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
      </video>
      {!controls && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? `Pause ${label} video` : `Play ${label} video`}
          className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#07080c]/85 text-white backdrop-blur-md transition-[background-color,border-color,transform] duration-100 ease-out hover:border-white/30 hover:bg-[#101116] active:scale-[0.95] motion-reduce:active:scale-100"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4 translate-x-[0.5px]" aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
