"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { useCursor } from "@/hooks/use-cursor";

export interface CursorSpotlightProps {
  /** Size of the spotlight in pixels */
  size?: number;
  /** Color of the spotlight */
  color?: string;
  /** Intensity / opacity 0-1 */
  intensity?: number;
  /** Additional className */
  className?: string;
}

/**
 * CursorSpotlight - interactive spotlight effect that follows the pointer.
 *
 * Disabled on touch devices and under reduced motion. Uses CSS variables
 * updated via requestAnimationFrame for smooth, GPU-composited movement.
 */
export function CursorSpotlight({
  size = 700,
  color = "rgba(139, 92, 246, 0.16)",
  intensity = 1,
  className = "",
}: CursorSpotlightProps) {
  const { position, isTouch, isReduced } = useCursor();
  const rafRef = useRef<number | null>(null);
  const styleRef = useRef<CSSStyleDeclaration | null>(null);

  const targetRef = useRef({ x: position.x, y: position.y });
  const currentRef = useRef({ x: 0.5, y: 0.5 });

  // Smooth lerp toward target using rAF
  useEffect(() => {
    if (isTouch || isReduced) return;

    const el = document.documentElement;
    styleRef.current = el.style;

    const animate = () => {
      const ease = 0.12;
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * ease;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * ease;

      const px = currentRef.current.x * 100;
      const py = currentRef.current.y * 100;

      styleRef.current!.setProperty(
        "--mouse-x",
        `${px}%`
      );
      styleRef.current!.setProperty(
        "--mouse-y",
        `${py}%`
      );

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (styleRef.current) {
        styleRef.current.removeProperty("--mouse-x");
        styleRef.current.removeProperty("--mouse-y");
      }
    };
  }, [isTouch, isReduced]);

  // Sync target on move (throttled via state from hook)
  useEffect(() => {
    targetRef.current.x = position.x;
    targetRef.current.y = position.y;
  }, [position]);

  const glow = `
    radial-gradient(${size}px ${size * 0.7}px at var(--mouse-x, 50%) var(--mouse-y, 50%),
    ${color}, transparent 45%)
  `;

  return (
    <div
      className={[
        "fixed inset-0 z-10 pointer-events-none mix-blend-screen",
        className,
      ].join(" ")}
      style={{ background: glow }}
    />
  );
}
