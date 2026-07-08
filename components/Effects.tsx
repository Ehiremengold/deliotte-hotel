"use client";

import { useEffect } from "react";

/**
 * Global scroll effects driven by data attributes:
 *  - [data-reveal]   fade-and-rise into view (optional data-reveal-delay in ms)
 *  - [data-clip]     clip-path image reveal
 *  - [data-parallax] container whose <img> drifts at the given factor
 *  - [data-count]    number that counts up from 0 when visible
 */
export default function Effects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document
        .querySelectorAll<HTMLElement>("[data-reveal], [data-clip]")
        .forEach((el) => el.classList.add("is-in"));
      return;
    }

    // Reveal on scroll
    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          const delay = el.dataset.revealDelay;
          if (delay) el.style.setProperty("--reveal-delay", `${delay}ms`);
          el.classList.add("is-in");
          revealIO.unobserve(el);
        }
      },
      { threshold: 0.18 }
    );
    document
      .querySelectorAll("[data-reveal], [data-clip]")
      .forEach((el) => revealIO.observe(el));

    // Counters
    const countIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          countIO.unobserve(el);
          const target = Number(el.dataset.count || "0");
          const start = performance.now();
          const dur = 1600;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.6 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => countIO.observe(el));

    // Parallax
    const layers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    ).map((el) => ({
      el,
      img: el.querySelector("img"),
      factor: Number(el.dataset.parallax || "0.2"),
    }));

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const vh = window.innerHeight;
        for (const { el, img, factor } of layers) {
          if (!img) continue;
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) continue;
          const progress = (r.top + r.height / 2 - vh / 2) / (vh + r.height);
          img.style.transform = `translateY(${(-progress * factor * 100).toFixed(2)}px)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      revealIO.disconnect();
      countIO.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
