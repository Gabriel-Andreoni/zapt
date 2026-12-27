"use client";

import { useEffect } from "react";
import { animate, cubicBezier, stagger } from "animejs";

/**
 * Plays the page's entrance animations. Elements opt in with `data-enter`:
 *
 * - `menu`: the top bar comes down on load, from left to right.
 * - `title`: the headline rises on load, line by line. Goes on each word.
 * - `hero`: rises right after the headline.
 * - `rise`: rises when it scrolls into view. Neighbours follow one another.
 * - `image`: uncovered from top to bottom, like a page loading.
 *
 * Each one plays once. The starting state of the three load animations lives in
 * globals.css so it is already in place on the first paint. Scroll items are only hidden here, and only while they
 * are below the screen, so the content never depends on JavaScript to show up.
 */

const easeOut = cubicBezier(0.23, 1, 0.32, 1);

const from = {
  rise: { opacity: "0", transform: "translateY(20px)" },
  image: { clipPath: "inset(0% 0% 100% 0%)" },
};

const motion = {
  menu: {
    opacity: [0, 1],
    translateY: ["-12px", "0px"],
    duration: 600,
    delay: stagger(60),
  },
  title: {
    opacity: [0, 1],
    translateY: ["28px", "0px"],
    duration: 800,
  },
  hero: {
    opacity: [0, 1],
    translateY: ["16px", "0px"],
    duration: 600,
    delay: stagger(70, { start: 240 }),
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

/** Delays each word by the line it landed on at the current screen width. */
function delayByLine(words: HTMLElement[]) {
  const tops = words.map((word) => word.offsetTop);
  const lines = [...new Set(tops)].sort((a, b) => a - b);
  return (_: unknown, index = 0) => lines.indexOf(tops[index]) * 90;
}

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
        ...(kind === "title" && { delay: delayByLine(elements) }),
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

    for (const kind of ["menu", "title", "hero"] as const) {
      play(kind, find(kind));
    }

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
