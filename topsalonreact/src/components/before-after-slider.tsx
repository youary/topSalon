"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "motion/react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const x = useMotionValue(50);
  const rotation = useTransform(x, [0, 100], [0, 360]);

  const handleMove = (clientX: number) => {
    const element = containerRef.current;
    if (!element) return;

    const bounds = element.getBoundingClientRect();
    const position = ((clientX - bounds.left) / bounds.width) * 100;
    const clamped = Math.max(0, Math.min(100, position));

    setSliderPosition(clamped);
    x.set(clamped);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    handleMove(event.clientX);
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length === 0) return;
    handleMove(event.touches[0].clientX);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      const next = Math.max(0, sliderPosition - 5);
      setSliderPosition(next);
      x.set(next);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = Math.min(100, sliderPosition + 5);
      setSliderPosition(next);
      x.set(next);
    }
  };

  useEffect(() => {
    const release = () => {
      isDragging.current = false;
    };

    window.addEventListener("mouseup", release);
    window.addEventListener("touchend", release);

    return () => {
      window.removeEventListener("mouseup", release);
      window.removeEventListener("touchend", release);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-[var(--radius-sm)] border border-[rgba(var(--bone-rgb),0.12)]"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
      role="region"
      aria-label="Before and after transformation"
    >
      <div className="absolute inset-0">
        <Image src={beforeImage} alt={beforeAlt} fill className="object-cover" />
      </div>

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <Image src={afterImage} alt={afterAlt} fill className="object-cover" />
      </div>

      <div
        className="absolute inset-y-0 w-px"
        style={{
          left: `${sliderPosition}%`,
          backgroundColor: "rgba(var(--bone-rgb), 0.5)",
        }}
      >
        <motion.div
          className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2"
          style={{
            rotate: rotation,
            borderColor: "rgba(var(--bone-rgb), 0.65)",
            background: "rgba(var(--obsidian-rgb), 0.92)",
            boxShadow: "0 16px 40px rgba(9, 9, 12, 0.45)",
            cursor: "grab",
          }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
          onKeyDown={handleKeyDown}
          role="slider"
          aria-label="Before and after comparison slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(sliderPosition)}
          tabIndex={0}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div
            className="absolute inset-1 rounded-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(var(--shear-red-rgb), 0.85) 0px, rgba(var(--shear-red-rgb), 0.85) 8px, rgba(var(--bone-rgb), 0.9) 8px, rgba(var(--bone-rgb), 0.9) 16px)",
            }}
          />
          <svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(var(--bone-rgb), 0.92)"
            strokeWidth={2}
          >
            <path strokeLinecap="square" strokeLinejoin="miter" d="M8 9l4-4 4 4m0 6-4 4-4-4" />
          </svg>
        </motion.div>
      </div>

      <div
        className="absolute left-4 top-4 rounded-sm px-3 py-1"
        style={{
          backgroundColor: "rgba(var(--obsidian-rgb), 0.82)",
          backdropFilter: "blur(6px)",
        }}
      >
        <span
          className="text-xs uppercase tracking-[0.14em]"
          style={{ fontFamily: "var(--font-signage)", color: "var(--bone)" }}
        >
          Before
        </span>
      </div>
      <div
        className="absolute top-4 right-4 rounded-sm px-3 py-1"
        style={{
          backgroundColor: "rgba(var(--obsidian-rgb), 0.82)",
          backdropFilter: "blur(6px)",
        }}
      >
        <span
          className="text-xs uppercase tracking-[0.14em]"
          style={{ fontFamily: "var(--font-signage)", color: "var(--bone)" }}
        >
          After
        </span>
      </div>
    </div>
  );
}

export default BeforeAfterSlider;
