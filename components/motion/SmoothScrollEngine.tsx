"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "motion/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ScrollContextValue {
  scrollTo: (
    target: string | HTMLElement | number,
    options?: Record<string, unknown>
  ) => void;
  scrollToSection: (id: string) => void;
  pause: () => void;
  resume: () => void;
  lenis: Lenis | null;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  scrollToSection: () => {},
  pause: () => {},
  resume: () => {},
  lenis: null,
});

export const useScrollEngine = () => useContext(ScrollContext);
export const useLenis = () => useContext(ScrollContext);

export default function SmoothScrollEngine({
  children,
}: {
  children: ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reapply a fresh direct link after measuring layout. Avoid interfering
    // with restored scroll positions on back/forward (or ordinary reloads).
    const hash = window.location.hash;
    const anchor = document.getElementById(hash.slice(1));
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const restoreHash = window.requestAnimationFrame(() => {
      if (anchor && hash === window.location.hash && navigation?.type !== "back_forward"
          && (navigation?.type === "navigate" || window.scrollY <= 1)) {
        anchor.scrollIntoView({ behavior: "instant" });
      }
    });

    // Respect user's motion preferences
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Fixed top global scroll progress bar driven by GSAP ScrollTrigger
    let progressTrigger: ScrollTrigger | null = null;
    if (progressBarRef.current) {
      const progressAnim = gsap.to(progressBarRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          start: "top top",
          end: "bottom bottom",
          scrub: 0.1,
          onRefresh: (self) => {
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress });
            }
          },
        },
      });
      progressTrigger = progressAnim.scrollTrigger ?? null;
    }

    if (prefersReducedMotion) {
      return () => {
        window.cancelAnimationFrame(restoreHash);
        progressTrigger?.kill();
      };
    }

    // Ultra-smooth organic exponential easing function (Apple / Awwwards deceleration curve)
    const smoothEase = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

    // Initialize Lenis with weighted, liquid-smooth inertia, preserving native touch momentum
    const lenis = new Lenis({
      duration: 1.3,
      easing: smoothEase,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      syncTouch: false,
      orientation: "vertical",
      gestureOrientation: "vertical",
    });

    lenisRef.current = lenis;

    // Connect Lenis scroll events to GSAP ScrollTrigger
    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", handleScroll);

    // Sync Lenis RAF into GSAP ticker
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Refresh triggers once layout settles
    ScrollTrigger.refresh();

    return () => {
      window.cancelAnimationFrame(restoreHash);
      gsap.ticker.remove(tickerCallback);
      lenis.off("scroll", handleScroll);
      progressTrigger?.kill();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = (
    target: string | HTMLElement | number,
    options?: Record<string, unknown>
  ) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: -80,
        duration: 1.3,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        ...options,
      });
    } else if (typeof target === "string" && target.startsWith("#")) {
      const element = document.querySelector(target);
      element?.scrollIntoView({ behavior: "instant" });
    }
  };

  const scrollToSection = (id: string) => {
    const target = id.startsWith("#") ? id : `#${id}`;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: -80,
        duration: 1.3,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const element = document.querySelector(target);
      element?.scrollIntoView({ behavior: "instant" });
    }
  };

  const pause = () => {
    lenisRef.current?.stop();
  };

  const resume = () => {
    lenisRef.current?.start();
  };

  return (
    <ScrollContext.Provider
      value={{
        scrollTo,
        scrollToSection,
        pause,
        resume,
        get lenis() {
          return lenisRef.current;
        },
      }}
    >
      <MotionConfig reducedMotion="user">
        {/* Global GSAP-driven Scroll Progress Bar */}
        <div
          ref={progressBarRef}
          className="fixed top-0 left-0 right-0 h-[2px] bg-blue-600 origin-left z-[100] pointer-events-none"
          style={{ transform: "scaleX(0)", transformOrigin: "0% 50%" }}
          aria-hidden="true"
        />
        {children}
      </MotionConfig>
    </ScrollContext.Provider>
  );
}
