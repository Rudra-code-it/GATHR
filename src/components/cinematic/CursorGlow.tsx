"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { useCursor } from "@/hooks/use-cursor";

export interface CursorGlowProps {
  /** Size of the glow in pixels */
  size?: number;
  /** Color of the glow */
  color?: string;
  /** Opacity 0-1 */
  opacity?: number;
  /** Additional className */
  className?: string;
}

/**
 * CursorGlow - a subtle circular glow that follows the cursor within a
 * container. Intended for hero sections and cards. Disabled on touch /
 * reduced motion.
 */
export function CursorGlow({
  size = 200,
  color = "rgba(139, 92, 246, 0.35)",
  opacity = 1,
  className = "",
}: CursorGlowProps) {
  const { position, isTouch, isReduced } = useCursor();
  const rafRef = useRef<number | null>(null);
  const elRef = useRef<HTMLDivElement>(null);

  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isTouch || isReduced) {
      if (elRef.current) {
        elRef.current.style.opacity = "0";
      }
      return;
    }
    const el = elRef.current;
    if (!el) return;

    el.style.opacity = String(opacity);
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.background = color;
    el.style.position = "absolute";
    el.style.borderRadius = "50%";
    el.style.pointerEvents = "none";
    el.style.filter = "blur(40px)";
    el.style.mixBlendMode = "screen";
    el.style.transition = "none";
    el.style.willChange = "transform";

    const animate = () => {
      const ease = 0.15;
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * ease;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * ease;
      el.style.transform = `translate(${currentRef.current.x - size / 2}px, ${currentRef.current.y - size / 2}px)`;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (el) el.style.opacity = "0";
    };
  }, [isTouch, isReduced, size, color, opacity]);

  // Update target position from cursor (relative to window)
  useEffect(() => {
    if (isTouch || isReduced) return;
    targetRef.current.x = position.x * window.innerWidth;
    targetRef.current.y = position.y * window.innerHeight;
  }, [position, isTouch, isReduced]);

  return <div ref={elRef} className={className} />;
}
