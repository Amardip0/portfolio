import { useEffect, useRef, useState } from "react";

/**
 * Tracks overall page scroll progress (0..1) via passive scroll + rAF
 * and writes it to a CSS transform on the top hairline progress bar.
 */
export function useScrollProgress(barRef) {
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = barRef.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [barRef]);
}

/**
 * Triggers smooth once-only reveal animations for `[data-reveal]` elements
 * as they enter the viewport using IntersectionObserver.
 */
export function useReveal(trigger = null) {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll("[data-reveal]:not(.is-visible)"),
    );
    if (!nodes.length) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [trigger]);
}

/**
 * Calculates subtle GPU-only scale & brightness depth for sticky stacked
 * journey cards as newer cards scroll over earlier ones.
 */
export function useStickyStack(containerRef, count) {
  const cardRefs = useRef([]);

  useEffect(() => {
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const cards = cardRefs.current.filter(Boolean);
      if (!cards.length) return;

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const next = cards[i + 1];
        if (!next) {
          card.style.setProperty("--stack-scale", "1");
          card.style.setProperty("--stack-brightness", "1");
          continue;
        }
        const rect = card.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();
        const overlapSpan = Math.max(1, rect.height * 0.75);
        const distance = nextRect.top - rect.top;
        const progress = Math.min(
          1,
          Math.max(0, 1 - distance / overlapSpan),
        );
        const scale = 1 - progress * 0.04;
        const brightness = 1 - progress * 0.08;
        card.style.setProperty("--stack-scale", scale.toFixed(4));
        card.style.setProperty("--stack-brightness", brightness.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [containerRef, count]);

  return cardRefs;
}

/**
 * Smoothly scrolls to a target section ID or top of page.
 */
export function scrollToSection(id) {
  if (!id || id === "hero" || id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Tracks whether the navbar has scrolled past the top hero threshold
 * and whether the back-to-top button should be visible.
 */
export function useScrollFlags() {
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowTop(y > 600);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return { scrolled, showTop };
}
