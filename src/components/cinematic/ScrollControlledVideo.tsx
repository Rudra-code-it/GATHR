"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { VideoBackground, useVideoController } from "./VideoBackground";

gsap.registerPlugin(ScrollTrigger);

export interface ScrollControlledVideoProps {
  /** Video source URL */
  src: string;
  /** Poster image shown while loading */
  poster?: string;
  /** Overlay gradient style */
  overlay?: "none" | "dark-gradient" | "light-gradient";
  /** Video positioning */
  position?: "center" | "cover" | "contain";
  /** Height of the pinned section (vh) */
  sectionHeight?: number;
  /** Scroll start position */
  start?: string;
  /** Scroll end position (as a multiple of viewport height) */
  endMultiplier?: number;
  /** Additional className for wrapper */
  className?: string;
  /** Whether content overlays the video */
  children?: React.ReactNode;
}

/**
 * ScrollControlledVideo
 *
 * Pins a section while the user scrolls and maps scroll progress to the
 * video's currentTime. Scrolling down advances the video; scrolling up
 * reverses it. On mobile / reduced motion, falls back to poster + autoplay.
 */
export function ScrollControlledVideo({
  src,
  poster,
  overlay = "dark-gradient",
  position = "cover",
  sectionHeight = 100,
  start = "top top",
  endMultiplier = 2,
  className = "",
  children,
}: ScrollControlledVideoProps) {
  const { videoRef, setCurrentTime } = useVideoController();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Respect reduced motion: don't pin or scroll-control.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(pointer: coarse)").matches;

    if (reduced || mobile) {
      // On fallback, just autoplay once metadata is loaded.
      const video = videoRef.current;
      if (video) {
        video.muted = true;
        video.play().catch(() => {});
      }
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    const container = containerRef.current;
    if (!container) return;

    // Wait for metadata so duration is known.
    const onLoaded = () => {
      const duration = video.duration || 1;

      // Pin the container and scrub the video's currentTime with scroll.
      gsap.set(container, { position: "relative" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: start,
          end: `+=${sectionHeight * endMultiplier}px`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(video, {
        currentTime: duration,
        duration: 1,
        ease: "none",
      });

      // Cleanup on unmount
      return () => {
        tl.kill();
        ScrollTrigger.getAll().forEach((t) => {
          if (t.trigger === container) t.kill();
        });
      };
    };

    if (video.readyState >= 2) {
      onLoaded();
    } else {
      video.addEventListener("loadedmetadata", onLoaded, { once: true });
    }

    return () => {
      video.removeEventListener("loadedmetadata", onLoaded);
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === container) t.kill();
      });
    };
  }, [src, poster, sectionHeight, start, endMultiplier, videoRef, setCurrentTime]);

  return (
    <div
      ref={containerRef}
      className={[
        "relative w-full overflow-hidden min-h-[60vh]",
        className,
      ].join(" ")}
    >
      <VideoBackground
        src={src}
        poster={poster}
        playback="scroll-controlled"
        overlay={overlay}
        position={position}
        isPinned
      />
      {children}
    </div>
  );
}
