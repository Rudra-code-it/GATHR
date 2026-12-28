"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { useCursor } from "@/hooks/use-cursor";

export interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Strength of magnetic pull (0 to 1) */
  strength?: number;
  /** Additional className */
  className?: string;
}

/**
 * MagneticButton - a CTA button that gently pulls toward the cursor.
 *
 * Disabled on touch devices. Keeps native button semantics for keyboard
 * and accessibility.
 */
export function MagneticButton({
  strength = 0.4,
  className = "",
  children,
  ...props
}: MagneticButtonProps) {
  const { position, isTouch, isReduced } = useCursor();
  const btnRef = useRef<HTMLButtonElement>(null);
  const rafRef = useRef<number | null>(null);
  const currentRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });

  const move = useCallback(() => {
    if (isTouch || isReduced) return;
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = position.x * window.innerWidth;
    const mouseY = position.y * window.innerHeight;

    const dx = (mouseX - centerX) * strength;
    const dy = (mouseY - centerY) * strength;

    targetRef.current.x = dx;
    targetRef.current.y = dy;
  }, [position, isTouch, isReduced, strength]);

  useEffect(() => {
    move();
    if (isTouch || isReduced) return;
    const animate = () => {
      const ease = 0.18;
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * ease;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * ease;
      const btn = btnRef.current;
      if (btn) {
        btn.style.transform = `translate(${currentRef.current.x}px, ${currentRef.current.y}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const btn = btnRef.current;
      if (btn) btn.style.transform = "";
    };
  }, [isTouch, isReduced, move]);

  // Reset transform when not hovering
  useEffect(() => {
    const btn = btnRef.current;
    const handleMouseLeave = () => {
      if (btn) btn.style.transform = "";
    };
    btn?.addEventListener("mouseleave", handleMouseLeave);
    return () => btn?.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  return (
    <button
      ref={btnRef}
      className={[
        "relative",
        "transition-transform duration-300 ease-out",
        "will-change-transform",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
