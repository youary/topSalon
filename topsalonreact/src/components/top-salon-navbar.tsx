"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { CrestIcon } from "@/components/crest-icon";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavBody,
  NavItems,
  Navbar,
} from "@/components/ui/resizable-navbar";

type NavLink = {
  label: string;
  href: string;
};

interface TopSalonNavbarProps {
  navLinks: NavLink[];
}

export function TopSalonNavbar({
  navLinks,
}: TopSalonNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(() => navLinks[0]?.href ?? "");

  const navItems = useMemo(
    () => navLinks.map((link) => ({ name: link.label, link: link.href })),
    [navLinks],
  );

  const closeMobile = () => setMobileOpen(false);

  useEffect(() => {
    setActiveLink(navLinks[0]?.href ?? "");
  }, [navLinks]);

  const trackedSectionIds = useMemo(
    () =>
      navLinks
        .map((link) => (link.href.startsWith("#") ? link.href.slice(1) : ""))
        .filter(Boolean),
    [navLinks],
  );

  useEffect(() => {
    if (trackedSectionIds.length === 0) {
      return;
    }

    const sections = trackedSectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) {
      return;
    }

    let animationFrame: number | null = null;

    const resolveActiveSection = () => {
      const viewportAnchor = window.innerHeight * 0.35;
      let closest: { section: HTMLElement; distance: number } | null = null;
      let exactMatchHref: string | null = null;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();

        if (rect.top <= viewportAnchor && rect.bottom >= viewportAnchor) {
          exactMatchHref = `#${section.id}`;
          return;
        }

        const distance = Math.min(
          Math.abs(rect.top - viewportAnchor),
          Math.abs(rect.bottom - viewportAnchor),
        );

        if (!closest || distance < closest.distance) {
          closest = { section, distance };
        }
      });

      const targetHref = exactMatchHref ?? (closest ? `#${closest.section.id}` : null);

      if (targetHref) {
        setActiveLink((prev) => (prev === targetHref ? prev : targetHref));
      }
    };

    const handleScroll = () => {
      if (animationFrame !== null) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null;
        resolveActiveSection();
      });
    };

    resolveActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [trackedSectionIds]);

  const handleNavActivate = (href: string) => {
    setActiveLink(href);
  };

  return (
    <header className="relative">
      <Navbar className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <NavBody>
          <Brand lockupVariant="desktop" />

          <NavItems
            items={navItems}
            onActivate={handleNavActivate}
            activeLink={activeLink}
            className="font-semibold text-[var(--text-primary)]"
          />

          <Link href="#scheduler" className="ts-cta-primary">
            Book your cut
          </Link>
        </NavBody>

        <MobileNav>
          <MobileNavHeader>
            <Brand lockupVariant="mobile" onNavigate={closeMobile} />
            <MobileNavToggle
              isOpen={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            />
          </MobileNavHeader>
          <MobileNavMenu isOpen={mobileOpen} onClose={closeMobile}>
            <nav className="flex w-full flex-col gap-3">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-lg font-medium uppercase tracking-[0.08em] text-[var(--text-primary)]"
                  onClick={() => {
                    setActiveLink(item.href);
                    closeMobile();
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex w-full flex-col gap-4 pt-4">
              <Link
                href="#scheduler"
                className="ts-cta-primary w-full text-center"
                onClick={closeMobile}
              >
                Book your cut
              </Link>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
      <div className="h-[72px]" aria-hidden />
    </header>
  );
}

function Brand({
  lockupVariant,
  onNavigate,
}: {
  lockupVariant: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  return (
    <Link
      href="#home"
      className="flex items-center gap-3"
      onClick={onNavigate}
    >
      <span
        className="flex h-10 w-10 items-center justify-center rounded-full border ts-border-default"
        style={{
          color: "var(--accent-primary)",
          borderColor: "rgba(var(--shear-red-rgb), 0.45)",
        }}
      >
        <CrestIcon width={lockupVariant === "mobile" ? 24 : 28} />
      </span>
      <div>
        <span className="ts-label">TOPSALON</span>
        <p
          className="m-0 text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          Vintage craft · Modern finish
        </p>
      </div>
    </Link>
  );
}
