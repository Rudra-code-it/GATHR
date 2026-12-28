"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { useCursor } from "@/hooks/use-cursor";

export interface ParallaxCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximum tilt rotation in degrees */
  tilt?: number;
  /** Additional className */
  className?: string;
  children?: React.ReactNode;
}

/**
 * ParallaxCard - a card that subtly tilts and shifts based on cursor position.
 * Disabled on touch / reduced motion.
 */
export function ParallaxCard({
  tilt = 8,
  className = "",
  children,
  ...props
}: ParallaxCardProps) {
  const { position, isTouch, isReduced } = useCursor();
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const currentRef = useRef({ x: 0, y: 0, rx: 0, ry: 0 });
  const targetRef = useRef({ x: 0, y: 0, rx: 0, ry: 0 });

  const updateTargets = useCallback(() => {
    if (isTouch || isReduced) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = position.x * window.innerWidth;
    const mouseY = position.y * window.innerHeight;

    // Distance from center normalized (-1 to 1)
    const nx = (mouseX - centerX) / (rect.width / 2);
    const ny = (mouseY - centerY) / (rect.height / 2);

    // Move: slight shift opposite to cursor
    targetRef.current.x = -nx * 12;
    targetRef.current.y = -ny * 12;
    // Tilt: rotate based on cursor
    targetRef.current.rx = ny * tilt;
    targetRef.current.ry = -nx * tilt;
  }, [position, isTouch, isReduced, tilt]);

  useEffect(() => {
    if (isTouch || isReduced) {
      const card = cardRef.current;
      if (card) {
        card.style.transform = "";
      }
      return;
    }
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "none";
    card.style.willChange = "transform";
    card.style.transformStyle = "preserve-3d";

    const animate = () => {
      const ease = 0.15;
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * ease;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * ease;
      currentRef.current.rx += (targetRef.current.rx - currentRef.current.rx) * ease;
      currentRef.current.ry += (targetRef.current.ry - currentRef.current.ry) * ease;
      card.style.transform = `perspective(1000px) translate3d(${currentRef.current.x}px, ${currentRef.current.y}px, 0) rotateX(${currentRef.current.rx}deg) rotateY(${currentRef.current.ry}deg)`;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      card.style.transform = "";
    };
  }, [isTouch, isReduced, tilt]);

  useEffect(() => {
    updateTargets();
  }, [position, updateTargets]);

  return (
    <div
      ref={cardRef}
      className={[
        "relative transition-transform duration-500 ease-out",
        "group",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
