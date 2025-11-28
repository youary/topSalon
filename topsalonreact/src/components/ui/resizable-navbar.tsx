"use client";
import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";


interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

interface NavBodyProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface NavItemsProps {
  items: {
    name: string;
    link: string;
  }[];
  className?: string;
  onItemClick?: () => void;
  onActivate?: (href: string) => void;
  activeLink?: string;
}

interface MobileNavProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface MobileNavHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface MobileNavMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const Navbar = ({ children, className }: NavbarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const [visible, setVisible] = useState<boolean>(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  return (
    <motion.div
      ref={ref}
      className={cn("z-40 w-full", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(
              child as React.ReactElement<{ visible?: boolean }>,
              { visible },
            )
          : child,
      )}
    </motion.div>
  );
};

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
  return (
    <motion.div
      initial={{
        backdropFilter: "none",
        backgroundColor: "rgba(var(--obsidian-rgb), 0.35)",
        borderColor: "rgba(var(--fade-rgb), 0)",
        boxShadow: "none",
        scale: 1,
        y: 0,
        paddingLeft: 32,
        paddingRight: 32,
      }}
      animate={{
        backdropFilter: visible ? "blur(12px)" : "none",
        backgroundColor: visible
          ? "rgba(var(--obsidian-rgb), 0.88)"
          : "rgba(var(--obsidian-rgb), 0.35)",
        borderColor: visible
          ? "rgba(var(--fade-rgb), 0.45)"
          : "rgba(var(--fade-rgb), 0)",
        boxShadow: visible
          ? "0 28px 60px rgba(8, 8, 10, 0.45), 0 1px 0 rgba(255, 255, 255, 0.08) inset"
          : "none",
        scale: visible ? 0.975 : 1,
        y: visible ? 18 : 0,
        paddingLeft: visible ? 24 : 32,
        paddingRight: visible ? 24 : 32,
      }}
      transition={{
        type: "spring",
        stiffness: 320,
        damping: 42,
        mass: 0.8,
      }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full max-w-[1320px] flex-row items-center justify-between self-start rounded-[2rem] border border-transparent bg-transparent px-0 py-3 lg:flex ts-container pointer-events-auto gap-6",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({
  items,
  className,
  onItemClick,
  onActivate,
  activeLink,
}: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const prevRectRef = useRef<{ left: number; width: number } | null>(null);
  const [resizeCounter, setResizeCounter] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setResizeCounter((count) => count + 1);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    prevRectRef.current = null;
  }, [items]);

  useLayoutEffect(() => {
    if (!activeLink) return;
    const containerEl = containerRef.current;
    const indicatorEl = indicatorRef.current;
    const linkEl = linkRefs.current[activeLink];
    if (!containerEl || !indicatorEl || !linkEl) return;

    const linkRect = linkEl.getBoundingClientRect();
    const containerRect = containerEl.getBoundingClientRect();
    const target = {
      left: linkRect.left - containerRect.left,
      width: linkRect.width,
    };

    gsap.killTweensOf(indicatorEl);

    if (!prevRectRef.current) {
      gsap.set(indicatorEl, {
        opacity: 1,
        x: target.left,
        width: target.width,
        transformOrigin: "left center",
      });
    } else {
      const movingRight = target.left >= prevRectRef.current.left;
      const collapseOrigin = movingRight ? "right center" : "left center";
      const expandOrigin = movingRight ? "left center" : "right center";

      const tl = gsap.timeline();
      tl.set(indicatorEl, {
        transformOrigin: collapseOrigin,
        opacity: 1,
      });
      tl.to(indicatorEl, {
        duration: 0.22,
        width: 0,
        ease: "power2.in",
      });
      tl.set(indicatorEl, {
        x: target.left,
        transformOrigin: expandOrigin,
      });
      tl.to(indicatorEl, {
        duration: 0.35,
        width: target.width,
        ease: "power3.out",
      });
    }

    prevRectRef.current = target;
  }, [activeLink, items, resizeCounter]);

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "absolute inset-0 hidden flex-1 items-center justify-center lg:flex",
        className,
      )}
      style={{ fontFamily: "var(--font-signage)" }}
    >
      <div
        ref={containerRef}
        className="relative flex flex-row items-center gap-2 text-sm font-medium uppercase tracking-[0.08em] text-[rgba(var(--bone-rgb),0.72)] lg:gap-3"
      >
        <div
          ref={indicatorRef}
          className="pointer-events-none absolute bottom-0 h-[2px] w-0 rounded-full bg-[var(--accent-primary)] opacity-0"
        />
        {items.map((item, idx) => (
          <a
            ref={(node) => {
              if (node) {
                linkRefs.current[item.link] = node;
              } else {
                delete linkRefs.current[item.link];
              }
            }}
            onMouseEnter={() => setHovered(idx)}
            onClick={() => {
              onActivate?.(item.link);
              onItemClick?.();
            }}
            className="relative px-4 py-2 text-[rgba(var(--bone-rgb),0.72)]"
            key={`link-${idx}`}
            href={item.link}
          >
            {hovered === idx && (
              <motion.div
                layoutId="hovered"
                className="absolute inset-0 h-full w-full rounded-full bg-[rgba(var(--bone-rgb),0.08)]"
              />
            )}
            <span className="relative z-20">{item.name}</span>
          </a>
        ))}
      </div>
    </motion.div>
  );
};

export const MobileNav = ({ children, className, visible }: MobileNavProps) => {
  return (
    <motion.div
      initial={{
        backdropFilter: "none",
        backgroundColor: "rgba(var(--obsidian-rgb), 0.35)",
        borderColor: "rgba(var(--fade-rgb), 0)",
        boxShadow: "none",
        paddingLeft: 0,
        paddingRight: 0,
        y: 0,
      }}
      animate={{
        backdropFilter: visible ? "blur(12px)" : "none",
        backgroundColor: visible
          ? "rgba(var(--obsidian-rgb), 0.9)"
          : "rgba(var(--obsidian-rgb), 0.35)",
        borderColor: visible
          ? "rgba(var(--fade-rgb), 0.45)"
          : "rgba(var(--fade-rgb), 0)",
        boxShadow: visible
          ? "0 20px 45px rgba(8, 8, 10, 0.4)"
          : "none",
        borderRadius: visible ? "1.5rem" : "2rem",
        paddingLeft: visible ? 12 : 0,
        paddingRight: visible ? 12 : 0,
        y: visible ? 14 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 280,
        damping: 40,
        mass: 0.8,
      }}
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between border border-transparent bg-transparent px-0 py-2 lg:hidden pointer-events-auto",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn(
        "flex w-full flex-row items-center justify-between",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
  onClose,
}: MobileNavMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={cn(
            "absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start justify-start gap-4 rounded-3xl border border-[rgba(var(--fade-rgb),0.45)] bg-[rgba(var(--obsidian-rgb),0.95)] px-4 py-8 shadow-[0_0_24px_rgba(11,_11,_12,_0.18),_0_1px_1px_rgba(0,_0,_0,_0.25)]",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => {
  return isOpen ? (
    <IconX
      className="text-[var(--text-primary)]"
      onClick={onClick}
      role="button"
      aria-label="Close navigation"
    />
  ) : (
    <IconMenu2
      className="text-[var(--text-primary)]"
      onClick={onClick}
      role="button"
      aria-label="Open navigation"
    />
  );
};

export const NavbarLogo = () => {
  return (
    <a
      href="#"
      className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-black"
    >
      <img
        src="https://assets.aceternity.com/logo-dark.png"
        alt="logo"
        width={30}
        height={30}
      />
      <span className="font-medium text-black dark:text-white">Startup</span>
    </a>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}: {
  href?: string;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark" | "gradient";
} & (
  | React.ComponentPropsWithoutRef<"a">
  | React.ComponentPropsWithoutRef<"button">
)) => {
  const baseStyles =
    "px-4 py-2 rounded-md bg-white button bg-white text-black text-sm font-bold relative cursor-pointer hover:-translate-y-0.5 transition duration-200 inline-block text-center";

  const variantStyles = {
    primary:
      "shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]",
    secondary: "bg-transparent shadow-none dark:text-white",
    dark: "bg-black text-white shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]",
    gradient:
      "bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.3)_inset]",
  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
