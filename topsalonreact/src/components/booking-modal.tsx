"use client";

import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Instagram, MessageCircle, Phone, X } from "lucide-react";

type BookingModalProps = {
  open: boolean;
  onClose: () => void;
};

type ContactOption = {
  id: string;
  label: string;
  value: string;
  icon: ReactNode;
  onSelect: () => void;
};

const PHONE_NUMBER = "(555) 555-0100";

export function BookingModal({ open, onClose }: BookingModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setReduceMotion(media.matches);
    handleChange();
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === overlayRef.current) {
      onClose();
    }
  };

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 1800);
  };

  const contactOptions: ContactOption[] = useMemo(
    () => [
      {
        id: "phone",
        label: "Call Us",
        value: PHONE_NUMBER,
        icon: <Phone className="h-8 w-8 text-[var(--accent-primary)]" aria-hidden />,
        onSelect: () => {
          navigator.clipboard
            .writeText(PHONE_NUMBER)
            .then(() => showToast("Phone number copied!"))
            .catch(() => showToast("Copy unavailable—tap to call instead."));
          window.location.href = `tel:${PHONE_NUMBER.replace(/\D/g, "")}`;
        },
      },
      {
        id: "instagram",
        label: "Instagram DM",
        value: "@topsalon",
        icon: <Instagram className="h-8 w-8 text-[var(--accent-primary)]" aria-hidden />,
        onSelect: () => {
          window.open("https://www.instagram.com/topsalon", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        value: "Message Us",
        icon: <MessageCircle className="h-8 w-8 text-[var(--accent-primary)]" aria-hidden />,
        onSelect: () => {
          window.open("https://wa.me/15555550100", "_blank", "noopener,noreferrer");
        },
      },
    ],
    [],
  );

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={overlayRef}
          role="presentation"
          aria-hidden={!open}
          onClick={handleOverlayClick}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[rgba(11,11,12,0.85)] backdrop-blur-md px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.25 }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            className="relative w-full max-w-[520px] rounded-2xl border border-[rgba(var(--fade-rgb),0.2)] bg-[var(--bg-surface)] p-10 shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
            initial={{ y: reduceMotion ? 0 : 12, opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: reduceMotion ? 0 : 12, opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.28 }}
          >
            <button
              ref={closeRef}
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
              aria-label="Close booking modal"
            >
              <X className="h-6 w-6" aria-hidden />
            </button>

            <div className="flex flex-col gap-3">
              <h3 id="booking-modal-title" className="m-0 text-2xl font-semibold">
                Book Your Appointment
              </h3>
              <p className="text-base text-[var(--text-secondary)]">
                Choose your preferred contact method.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4">
              {contactOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={option.onSelect}
                  className="group flex w-full items-center justify-between gap-4 rounded-xl border border-[rgba(var(--fade-rgb),0.2)] bg-[var(--bg-primary)] p-6 text-left transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  <div className="flex items-center gap-4">
                    {option.icon}
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--fade)]">
                        {option.label}
                      </span>
                      <span className="text-lg font-semibold text-[var(--text-primary)]">
                        {option.value}
                      </span>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-[var(--accent-primary)] group-hover:underline">
                    {option.id === "phone" ? "Copy & call" : "Open"}
                  </span>
                </button>
              ))}
            </div>

            {toast ? (
              <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
                <div className="rounded-full bg-[var(--success)] px-4 py-2 text-sm font-medium text-[var(--text-inverse)] shadow-lg">
                  {toast}
                </div>
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
