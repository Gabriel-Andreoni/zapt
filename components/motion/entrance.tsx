"use client";

import { useEffect } from "react";
import { animate, cubicBezier, stagger } from "animejs";

/**
 * Plays the page's entrance animations. Elements opt in with `data-enter`:
 *
 * - `hero`: rises on load, right after the headline. Its starting state lives
 *   in globals.css so it is already in place on the first paint.
 * - `rise`: rises when it scrolls into view. Neighbours follow one another.
 * - `image`: uncovered from top to bottom, like a page loading.
 *
 * Each one plays once. Scroll items are only hidden here, and only while they
 * are below the screen, so the content never depends on JavaScript to show up.
 */

const easeOut = cubicBezier(0.23, 1, 0.32, 1);

const from = {
  rise: { opacity: "0", transform: "translateY(20px)" },
  image: { clipPath: "inset(0% 0% 100% 0%)" },
};

const motion = {
  hero: {
    opacity: [0, 1],
    translateY: ["16px", "0px"],
    duration: 600,
    delay: stagger(70),
  },
  rise: {
    opacity: [0, 1],
    translateY: ["20px", "0px"],
    duration: 600,
    delay: stagger(80),
  },
  image: {
    clipPath: ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"],
    duration: 900,
    delay: stagger(120),
  },
};

/** How far above the bottom of the screen an element is when it starts. */
const startLine = { rise: "12%", image: "30%" };

function clearStyles(element: HTMLElement) {
  element.style.removeProperty("opacity");
  element.style.removeProperty("transform");
  element.style.removeProperty("clip-path");
}

export function EntranceAnimations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const find = (kind: keyof typeof motion) =>
      Array.from(
        document.querySelectorAll<HTMLElement>(`[data-enter="${kind}"]`),
      );

    const running = new Set<ReturnType<typeof animate>>();

    const play = (kind: keyof typeof motion, elements: HTMLElement[]) => {
      if (elements.length === 0) return;

      const animation = animate(elements, {
        ...motion[kind],
        ease: easeOut,
        onComplete: () => {
          running.delete(animation);
          elements.forEach((element) => {
            element.removeAttribute("data-enter");
            clearStyles(element);
          });
        },
      });
      running.add(animation);
    };

    const observers = (["rise", "image"] as const).map((kind) => {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .map((entry) => entry.target as HTMLElement);

          visible.forEach((element) => observer.unobserve(element));
          play(kind, visible);
        },
        { rootMargin: `0px 0px -${startLine[kind]} 0px` },
      );

      find(kind).forEach((element) => {
        if (element.getBoundingClientRect().top <= window.innerHeight) return;
        Object.assign(element.style, from[kind]);
        observer.observe(element);
      });

      return observer;
    });

    play("hero", find("hero"));

    return () => {
      observers.forEach((observer) => observer.disconnect());
      running.forEach((animation) => animation.cancel());
      document
        .querySelectorAll<HTMLElement>("[data-enter]")
        .forEach(clearStyles);
    };
  }, []);

  return null;
}
