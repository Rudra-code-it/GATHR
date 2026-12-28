"use client";

import { useEffect, useState, useCallback, useRef } from "react";

/**
 * Returns the scroll progress (0 to 1) of a given element or window.
 * Respects reduced-motion preferences by returning 0 when reduced.
 */
export function useScrollProgress(options?: {
  element?: HTMLElement | null;
  threshold?: number;
}) {
  const [progress, setProgress] = useState(0);
  const [isReduced, setIsReduced] = useState(false);

  const handleScroll = useCallback(() => {
    if (isReduced) {
      setProgress(0);
      return;
    }
    const el = options?.element;
    if (el) {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const max = scrollHeight - clientHeight;
      setProgress(max <= 0 ? 0 : scrollTop / max);
    } else {
      const top = window.scrollY;
      const max =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      setProgress(max <= 0 ? 0 : top / max);
    }
  }, [options?.element, isReduced]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReduced(mq.matches);
    const handler = () => setIsReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const target = options?.element ?? window;
    target.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => target.removeEventListener("scroll", handleScroll);
  }, [handleScroll, options?.element]);

  return progress;
}

/**
 * Track mouse cursor position as normalized coordinates (0 to 1).
 * Disables on touch devices and returns center when reduced-motion.
 */
export function useCursor() {
  const [position, setPosition] = useState({ x: 0.5, y: 0.5 });
  const [isTouch, setIsTouch] = useState(false);
  const [isReduced, setIsReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReduced(mq.matches);
    mq.addEventListener("change", () => setIsReduced(mq.matches));
    return () => mq.removeEventListener("change", () => setIsReduced(mq.matches));
  }, []);

  useEffect(() => {
    const handleTouchStart = () => setIsTouch(true);
    window.addEventListener("touchstart", handleTouchStart, { once: true, passive: true });
    return () => window.removeEventListener("touchstart", handleTouchStart);
  }, []);

  useEffect(() => {
    if (isTouch || isReduced) {
      setPosition({ x: 0.5, y: 0.5 });
      return;
    }
    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [isTouch, isReduced]);

  return { position, isTouch, isReduced };
}

/**
 * Boolean: true if the user prefers reduced motion.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

/**
 * Boolean: true if on a touch-capable / mobile device.
 */
export function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    setMobile(mq.matches);
    const handler = () => setMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return mobile;
}

/**
 * Debounce a callback.
 */
export function useDebounce(callback: () => void, delay: number) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  return (...args: unknown[]) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => callback(), delay);
  };
}
