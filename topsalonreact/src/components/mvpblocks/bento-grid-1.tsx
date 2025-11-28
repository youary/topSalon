"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

type MediaKind = "image" | "video";

export interface BentoMediaItem {
  id: number;
  kind: MediaKind;
  title: string;
  description: string;
  src: string;
  alt: string;
  span?: string;
  fit?: "cover" | "contain";
  mediaClassName?: string;
  containerClassName?: string;
  overlay?: boolean;
  containerStyle?: CSSProperties;
  mediaStyle?: CSSProperties;
  cardStyle?: CSSProperties;
}

interface BentoGridProps {
  items: BentoMediaItem[];
  className?: string;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 30 },
  },
};

function parseDimsFromSrc(src: string): { w: number; h: number } | null {
  // Match patterns like 750x780, 1280×720, allowing unicode spaces around the separator
  const m = src.match(/(\d{2,4})\s*[x×]\s*(\d{2,4})/i);
  if (m) {
    const w = parseInt(m[1], 10);
    const h = parseInt(m[2], 10);
    if (w > 0 && h > 0) return { w, h };
  }
  return null;
}

export function BentoGrid({ items, className }: BentoGridProps) {
  return (
    <motion.div
      className={cn(
        "grid grid-cols-2 gap-4 grid-flow-dense sm:grid-cols-6 lg:grid-cols-6",
        className,
      )}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {(() => {
        const squaresLandPortrait = (it: BentoMediaItem) => {
          const d = parseDimsFromSrc(it.src) ?? (it.kind === "video" ? { w: 720, h: 1280 } : { w: 1, h: 1 });
          const ar = d.h / d.w;
          // 0: square-ish, 1: landscape, 2: portrait
          return ar <= 1.25 && ar >= 0.85 ? 0 : ar < 0.85 ? 1 : 2;
        };
        const explicit = items.filter((i) => i.span && /col-start-/.test(i.span as string));
        const rest = items.filter((i) => !(i.span && /col-start-/.test(i.span as string)));
        const videos = rest.filter((i) => i.kind === "video");
        const others = rest
          .filter((i) => i.kind !== "video")
          .sort((a, b) => squaresLandPortrait(a) - squaresLandPortrait(b));

        const mid = Math.floor(others.length / 2);
        const ordered = [...explicit, ...others.slice(0, mid), ...videos, ...others.slice(mid)];

        return ordered.map((item) => {
          const dims = parseDimsFromSrc(item.src) ?? (item.kind === "video" ? { w: 720, h: 1280 } : { w: 900, h: 900 });
          // If no explicit span classes, estimate row span from aspect ratio.
          // For a square cell, rows ~= cols / aspectRatio. Default cols = 1 (video uses 2)
          const hasExplicit = Boolean(item.span);
          const defaultCols = item.kind === "video" ? 2 : 1;
          const estRows = Math.max(1, Math.min(4, Math.round((dims.h / dims.w) * defaultCols)));
          const style: React.CSSProperties = hasExplicit
            ? {}
            : ({
                gridColumn: `span ${defaultCols} / span ${defaultCols}`,
                gridRow: `span ${estRows} / span ${estRows}`,
              } as React.CSSProperties);
          const combinedStyle = { ...style, ...item.cardStyle };
          return (
            <motion.article
              key={item.id}
              variants={itemVariants}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[rgba(var(--bone-rgb),0.12)] bg-[rgba(var(--obsidian-rgb),0.65)] backdrop-blur-sm",
                item.span ?? "sm:col-span-2",
              )}
              style={combinedStyle}
            >
              <div
                className={cn(
                  "relative h-full w-full overflow-hidden bg-[rgba(var(--obsidian-rgb),0.25)]",
                  item.containerClassName,
                )}
                style={item.containerStyle}
              >
                {item.kind === "video" ? (
                  <video
                    src={item.src}
                    muted
                    loop
                    autoPlay
                    playsInline
                    aria-label={item.alt}
                    className={cn(
                      "h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]",
                      item.fit === "cover" ? "object-cover" : "object-contain",
                      item.mediaClassName,
                    )}
                    style={item.mediaStyle}
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]",
                      item.fit === "contain" ? "object-contain" : "object-cover",
                      item.mediaClassName,
                    )}
                    style={item.mediaStyle}
                  />
                )}
                {(item.overlay ?? true) && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(var(--obsidian-rgb),0.85)] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                )}
                <div className="pointer-events-none absolute inset-0 flex items-end">
                  <div className="w-full p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="ts-label block" style={{ color: "var(--accent-primary)" }}>
                      {item.title}
                    </span>
                    <p className="text-sm text-[rgba(var(--bone-rgb),0.92)]">{item.description}</p>
                  </div>
                </div>
              </div>
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[rgba(var(--shear-red-rgb),0.0)] via-[rgba(var(--shear-red-rgb),0.5)] to-[rgba(var(--shear-red-rgb),0.0)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.article>
          );
        });
      })()}
    </motion.div>
  );
}

export default BentoGrid;
