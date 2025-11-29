"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";

import { BookingModal } from "@/components/booking-modal";

type NavLink = {
  label: string;
  href: string;
};

interface TopSalonNavbarProps {
  navLinks: NavLink[];
  bookLabel?: string;
  langToggle?: {
    href: string;
    label: string;
    ariaLabel?: string;
  };
}

export function TopSalonNavbar({
  navLinks,
  bookLabel = "Book Now",
  langToggle,
}: TopSalonNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openBooking = () => {
    setBookingOpen(true);
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-[rgba(var(--asphalt-rgb),0.85)] bg-[rgba(var(--obsidian-rgb),0.95)] backdrop-blur-xl">
        <div
          className="flex h-[72px] w-full items-center justify-between gap-4"
          style={{
            paddingLeft: "clamp(24px, 7vw, 60px)",
            paddingRight: "clamp(24px, 7vw, 96px)",
          }}
        >
          <Brand onNavigate={() => setMobileOpen(false)} />

          <nav className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)] lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative pb-1 transition-colors hover:text-[var(--text-primary)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {langToggle ? (
              <Link
                href={langToggle.href}
                aria-label={langToggle.ariaLabel ?? langToggle.label}
                className="hidden text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] lg:inline-block"
              >
                {langToggle.label}
              </Link>
            ) : null}
            <button
              type="button"
              onClick={openBooking}
              className="hidden min-h-[44px] items-center gap-2 rounded-[10px] border-2 border-[var(--accent-primary)] px-5 py-2 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--bone)] transition hover:bg-[var(--accent-primary)] hover:text-[var(--text-inverse)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] lg:inline-flex"
              
            >
              <Phone className="h-4 w-4" aria-hidden />
              {bookLabel}
              
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(var(--fade-rgb),0.4)] bg-[rgba(var(--bone-rgb),0.04)] text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 bg-[rgba(var(--obsidian-rgb),0.96)] backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 py-8">
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="flex flex-col gap-4">
                {langToggle ? (
                  <Link
                    href={langToggle.href}
                    aria-label={langToggle.ariaLabel ?? langToggle.label}
                    className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {langToggle.label}
                  </Link>
                ) : null}
                <button
                  type="button"
                  onClick={openBooking}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[var(--accent-primary)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--bone)] transition hover:bg-[var(--accent-primary)] hover:text-[var(--text-inverse)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  <Phone className="h-5 w-5" aria-hidden />
                  {bookLabel}
                </button>
                <p className="text-sm text-[var(--text-secondary)]">
                  Call, DM, or WhatsApp anytime. Bookings stay visible across the site.
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="h-[72px]" aria-hidden />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </header>
  );
}

function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="#home"
      className="flex items-center gap-2"
      onClick={onNavigate}
    >
      <div className="flex flex-col gap-1">
        <div className="relative flex items-end gap-2">
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "43px",
              letterSpacing: "-0.06em",
              textTransform: "uppercase",
              color: "var(--text-primary)",
              lineHeight: 1,
            }}
          >
            Topsalon
          </span>
          
        </div>
        
      </div>
    </Link>
  );
}
