/**
 * GATHR Animation Helpers
 *
 * Reusable GSAP / Motion helpers so animation code isn't scattered across
 * pages. Import these instead of writing ad-hoc animations.
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsMobile, useReducedMotion } from "@/hooks/use-cursor";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveal a block of text word-by-word or line-by-line on enter.
 * Expects children wrapped in <span> elements.
 */
export function revealText(element: HTMLElement, options?: {
  delay?: number;
  duration?: number;
  ease?: string;
  stagger?: number;
}) {
  const {
    delay = 0,
    duration = 0.8,
    ease = "power3.out",
    stagger = 0.04,
  } = options || {};

  return gsap.to(element.querySelectorAll("span"), {
    y: 0,
    opacity: 1,
    duration,
    ease,
    delay,
    stagger,
    clearProps: "transform,opacity",
  });
}

/**
 * Fade up an element on scroll entry.
 */
export function fadeUp(element: HTMLElement, options?: {
  delay?: number;
  duration?: number;
  start?: string;
  trigger?: Element;
}) {
  const {
    delay = 0,
    duration = 0.8,
    start = "top 85%",
    trigger = element,
  } = options || {};

  gsap.fromTo(
    element,
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      ease: "power3.out",
      delay,
      scrollTrigger: {
        trigger,
        start,
        toggleActions: "play none none reverse",
      },
    }
  );
}

/**
 * Pin a section and scrub a value from 0 to 1 based on scroll progress.
 * Returns a cleanup function.
 */
export function scrubProgress({
  trigger,
  from = 0,
  to = 1,
  start = "top top",
  end = "+=100%",
  onUpdate,
}: {
  trigger: Element;
  from?: number;
  to?: number;
  start?: string;
  end?: string;
  onUpdate: (value: number) => void;
}) {
  const tween = gsap.fromTo(
    { value: from },
    { value: to },
    {
      value: to,
      ease: "none",
      scrollTrigger: {
        trigger,
        start,
        end,
        scrub: 1,
        onUpdate: () => onUpdate(Number(gsap.getProperty({}, "value"))),
      },
    }
  );
  return () => tween.kill();
}

/**
 * Kill all ScrollTriggers associated with a given trigger element.
 */
export function killScrollTriggersFor(element: Element) {
  ScrollTrigger.getAll().forEach((t) => {
    if (t.trigger === element || element.contains(t.trigger as Element)) {
      t.kill();
    }
  });
}

/**
 * Stagger-reveal a list of children on scroll.
 */
export function staggerReveal(elements: HTMLElement[], options?: {
  delay?: number;
  duration?: number;
  stagger?: number;
  start?: string;
}) {
  const {
    delay = 0,
    duration = 0.6,
    stagger = 0.1,
    start = "top 85%",
  } = options || {};

  return gsap.fromTo(
    elements,
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      ease: "power3.out",
      delay,
      stagger,
      scrollTrigger: {
        trigger: elements[0],
        start,
        toggleActions: "play none none reverse",
      },
    }
  );
}

/**
 * Check if reduced motion is preferred (client-side).
 */
export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
}

/**
 * Check if on a touch/coarse pointer device.
 */
export function isCoarsePointer(): boolean {
  return typeof window !== "undefined"
    ? window.matchMedia("(pointer: coarse)").matches
    : false;
}
