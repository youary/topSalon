"use client";

import { useEffect, useRef } from "react";
import { Star } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Testimonial = {
  name: string;
  quote: string;
  stars: number; // 0..5
  source: string;
};

function StarRating({ stars }: { stars: number }) {
  const full = Math.max(0, Math.min(5, Math.round(stars)));
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < full
              ? "h-4 w-4 text-[var(--accent-primary)]"
              : "h-4 w-4 text-[rgba(var(--fade-rgb),0.5)]"
          }
          fill={i < full ? "currentColor" : "none"}
        />
      ))}
    </div>
  );
}

function Card({ t }: { t: Testimonial }) {
  return (
    <article
      data-testimonial-card
      className="min-w-[280px] max-w-[320px] flex-shrink-0 rounded-[var(--radius-sm)] border border-[rgba(var(--bone-rgb),0.18)] bg-[rgba(var(--obsidian-rgb),0.55)] p-4 shadow-sm"
      style={{
        boxShadow: "0 1px 0 rgba(var(--fade-rgb),0.2) inset",
        opacity: 0,
        transform: "translateY(100px)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="font-semibold" style={{ fontFamily: "var(--font-signage)" }}>
          {t.name}
        </div>
        <span className="text-xs uppercase tracking-wide text-[rgba(var(--fade-rgb),0.8)]">
          {t.source}
        </span>
      </div>
      <p className="mt-2 text-sm line-clamp-3">“{t.quote}”</p>
      <div className="mt-3">
        <StarRating stars={t.stars} />
      </div>
    </article>
  );
}

export function TestimonialsMarquee({
  row1,
  row2,
  duration = 49.5,
}: {
  row1: Testimonial[];
  row2: Testimonial[];
  duration?: number; // seconds
}) {
  const repeated1 = [...row1, ...row1];
  const repeated2 = [...row2, ...row2];
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-testimonial-card]");
      if (!cards.length) return;

      gsap.set(cards, { opacity: 0, y: 100 });

      const rows = [
        cards.filter((_, idx) => idx % 2 === 0),
        cards.filter((_, idx) => idx % 2 === 1),
      ];

      gsap.to(rows[0], {
        opacity: 1,
        y: 0,
        duration: 1.6,
        ease: "power2.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.to(rows[1], {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        stagger: 0.1,
        delay: 0.2,
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="flex flex-col gap-6">
      <div
        className="ts-marquee-wrapper ts-marquee-mask"
        style={{
          ["--marquee-duration" as any]: `${duration}s`,
          animationPlayState: reduceMotion ? "paused" : "running",
        }}
      >
        <div className={`ts-marquee-track ts-marquee-left ${reduceMotion ? "motion-reduce" : ""}`}>
          {repeated1.map((t, i) => (
            <Card key={`r1-${i}-${t.name}`} t={t} />
          ))}
        </div>
      </div>
      <div
        className="ts-marquee-wrapper ts-marquee-mask"
        style={{
          ["--marquee-duration" as any]: `${duration * 1.1}s`,
          animationPlayState: reduceMotion ? "paused" : "running",
        }}
      >
        <div className={`ts-marquee-track ts-marquee-right ${reduceMotion ? "motion-reduce" : ""}`}>
          {repeated2.map((t, i) => (
            <Card key={`r2-${i}-${t.name}`} t={t} />
          ))}
        </div>
      </div>
    </div>
  );
}

export type { Testimonial };
