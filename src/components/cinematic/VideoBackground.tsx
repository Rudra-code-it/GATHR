"use client";

import React, {
  useEffect,
  useRef,
  useCallback,
  useMemo,
  useState,
} from "react";
import { useReducedMotion, useIsMobile } from "@/hooks/use-cursor";

export interface VideoBackgroundProps {
  /** Video source URL */
  src: string;
  /** Poster image shown while loading */
  poster?: string;
  /** Playback mode: scroll-controlled | autoplay | loop */
  playback?: "scroll-controlled" | "autoplay" | "loop";
  /** Overlay gradient style */
  overlay?: "none" | "dark-gradient" | "light-gradient";
  /** Video positioning */
  position?: "center" | "cover" | "contain";
  /** Whether to preload metadata */
  preload?: "none" | "metadata" | "auto";
  /** Additional className */
  className?: string;
  /** Whether the section is pinned (used by ScrollControlledVideo) */
  isPinned?: boolean;
  /** Callback when video metadata loads */
  onLoadedMetadata?: () => void;
}

const OVERLAY_CLASSES: Record<string, string> = {
  none: "",
  "dark-gradient":
    "absolute inset-0 bg-gradient-to-t from-black/[0.85] via-black/[0.55] to-black/[0.35] pointer-events-none",
  "light-gradient":
    "absolute inset-0 bg-gradient-to-t from-white/[0.6] via-white/[0.3] to-white/[0.1] pointer-events-none",
};

const POSITION_CLASSES: Record<string, string> = {
  center: "object-cover",
  cover: "object-cover",
  contain: "object-contain",
};

/**
 * VideoBackground - reusable cinematic video background.
 *
 * Supports scroll-controlled playback, autoplay, loop, overlays, positioning,
 * mobile fallback, and reduced-motion fallback. Lazy-loads metadata only.
 */
export function VideoBackground({
  src,
  poster,
  playback = "autoplay",
  overlay = "dark-gradient",
  position = "cover",
  preload = "metadata",
  className = "",
  isPinned = false,
  onLoadedMetadata,
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  // On mobile or reduced motion, fall back to poster / static image.
  const shouldFallback = mobile || reduced;

  const handleLoadedMetadata = useCallback(() => {
    setIsReady(true);
    onLoadedMetadata?.();

    if (playback === "scroll-controlled" || playback === "loop") {
      const video = videoRef.current;
      if (!video) return;
      video.muted = true;
      video.pause();
      video.currentTime = 0;
    } else if (playback === "autoplay") {
      const video = videoRef.current;
      video?.play().catch(() => {
        // Autoplay may be blocked; poster remains visible.
      });
    }
  }, [playback, onLoadedMetadata]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (playback === "scroll-controlled" || playback === "loop") {
      video.muted = true;
      video.pause();
      video.currentTime = 0;
    }

    return () => {
      video.pause();
    };
  }, [playback]);

  // Expose currentTime externally for scroll control
  const setCurrentTime = useCallback((time: number) => {
    const video = videoRef.current;
    if (video && video.readyState >= 2) {
      // Clamp to duration
      const clamped = Math.max(0, Math.min(time, video.duration || 0));
      video.currentTime = clamped;
    }
  }, []);

  // Attach setter to ref for parent access
  useMemo(() => {
    // (setCurrentTime is exposed via ref on the wrapping component if needed)
  }, [setCurrentTime]);

  return (
    <div
      className={[
        "relative w-full h-full overflow-hidden bg-black",
        className,
      ].join(" ")}
    >
      {hasError || (shouldFallback && poster) ? (
        // Fallback: poster image only
        <div className="absolute inset-0">
          <img
            src={poster}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
          {overlay && OVERLAY_CLASSES[overlay] && (
            <div className={OVERLAY_CLASSES[overlay]} />
          )}
        </div>
      ) : (
        <>
          <video
            ref={videoRef}
            autoPlay={playback === "autoplay" && !shouldFallback}
            muted
            loop={playback === "loop" || playback === "autoplay"}
            playsInline
            preload={preload}
            poster={poster}
            onLoadedMetadata={handleLoadedMetadata}
            onError={() => setHasError(true)}
            className={[
              "w-full h-full object-cover",
              POSITION_CLASSES[position],
              isPinned ? "block" : "block",
            ].join(" ")}
          />
          {poster && isReady && !hasError && !shouldFallback && (
            <img
              src={poster}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-1000"
              style={{ pointerEvents: "none" }}
            />
          )}
          {overlay && OVERLAY_CLASSES[overlay] && (
            <div className={OVERLAY_CLASSES[overlay]} />
          )}
        </>
      )}
    </div>
  );
}

/**
 * Hook to expose a video ref controller for scroll-controlled playback.
 * Returns a ref and a setter function to drive currentTime externally.
 */
export function useVideoController() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const setCurrentTime = useCallback((time: number) => {
    const video = videoRef.current;
    if (video && video.readyState >= 2) {
      const clamped = Math.max(0, Math.min(time, video.duration || 0));
      video.currentTime = clamped;
    }
  }, []);

  return { videoRef, setCurrentTime };
}
