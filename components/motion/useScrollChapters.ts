"use client";

import { useEffect, useRef, type RefObject } from "react";

const storyMedia = "(min-width: 76rem) and (min-height: 40rem) and (not (pointer: coarse)) and (prefers-reduced-motion: no-preference)";

// Use the document's real scroll position. No wheel handlers, snapping or extra page lock.
export function useScrollChapters(
  track: RefObject<HTMLDivElement | null>,
  panel: RefObject<HTMLDivElement | null>,
  count: number,
  paused: boolean,
  onChapter: (index: number) => void,
) {
  const scrollPosition = useRef<(index: number) => number | null>(() => null);

  useEffect(() => {
    const area = track.current;
    const sticky = panel.current;
    if (!area || !sticky || count < 2) return;
    const media = window.matchMedia(storyMedia);
    let frame = 0;
    // Read the sticky coordinate after layout; CSS resolves calc() to pixels on the panel.
    const stickyTop = () => parseFloat(getComputedStyle(sticky).top) || 0;
    const travel = () => area.offsetHeight - sticky.offsetHeight;

    const update = () => {
      frame = 0;
      const enabled = media.matches && sticky.offsetHeight + stickyTop() + 8 < window.innerHeight;
      area.toggleAttribute("data-scroll-chapters", enabled);
      if (!enabled || paused || sticky.querySelector("#project-stage")?.contains(document.activeElement)) return;

      const distance = stickyTop() - area.getBoundingClientRect().top;
      const length = travel();
      if (length > 0 && distance >= -1 && distance <= length + 1) {
        onChapter(Math.min(count - 1, Math.max(0, Math.round(distance / length * (count - 1)))));
      }
    };

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    scrollPosition.current = (index) => {
      if (!area.hasAttribute("data-scroll-chapters")) return null;
      const distance = stickyTop() - area.getBoundingClientRect().top;
      const length = travel();
      // A click above or below the story remains a plain selection.
      if (length <= 0 || distance < -1 || distance > length + 1) return null;
      return window.scrollY - distance + index / (count - 1) * length;
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(sticky);
    media.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      scrollPosition.current = () => null;
    };
  }, [track, panel, count, paused, onChapter]);

  return scrollPosition;
}
