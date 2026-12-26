"use client";

import { useEffect, useRef, type RefObject } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import {
  ctaNavItem,
  isRouteActive,
  primaryNavItems,
} from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants, Text } from "@/components/ui";
import { ThemeToggle } from "./ThemeToggle";

export interface MobileMenuProps {
  id: string;
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({
  id,
  isOpen,
  pathname,
  onClose,
  triggerRef,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  // Lock background scroll & handle Escape, focus trap, and focus restoration
  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);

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
    }

    function handleResize() {
      if (window.innerWidth >= 1024) {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen, onClose, triggerRef]);

  return (
    <div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={cn(
        "fixed inset-0 z-[var(--z-modal)] lg:hidden",
        "transition-opacity duration-[var(--duration-base)] ease-[var(--ease-standard)]",
        isOpen
          ? "visible opacity-100 pointer-events-auto"
          : "invisible opacity-0 pointer-events-none",
      )}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-brand-navy/60 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* Slide-over Editorial Panel */}
      <div
        ref={panelRef}
        className={cn(
          "absolute right-0 top-0 flex h-dvh w-full max-w-md flex-col border-l border-border bg-background text-foreground",
          "transition-transform duration-[var(--duration-base)] ease-[var(--ease-emphasized)]",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Top Row */}
        <div className="flex h-[var(--navbar-height-mobile)] shrink-0 items-center justify-between border-b border-border px-[var(--container-px)]">
          <Link
            href="/"
            onClick={onClose}
            className="font-display text-lg font-semibold tracking-[-0.03em] text-foreground"
          >
            {siteConfig.name}
          </Link>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className={cn(
              "inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-border text-foreground",
              "transition-[background-color,border-color] duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
              "hover:border-border-strong hover:bg-surface-elevated",
            )}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Mobile"
          data-lenis-prevent
          className="flex-1 overflow-y-auto px-[var(--container-px)] py-6"
        >
          <ul className="divide-y divide-border border-y border-border">
            {primaryNavItems.map((item, index) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group flex min-h-14 items-center justify-between gap-4 py-3",
                      "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                      active
                        ? "text-accent-text"
                        : "text-foreground hover:text-accent-text",
                    )}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="gv-tech text-foreground-secondary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-2xl font-medium tracking-[-0.02em]">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                        "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                        active ? "opacity-100" : "opacity-40 group-hover:opacity-100",
                      )}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Utility Area: Theme Switcher + CTA */}
        <div className="shrink-0 space-y-4 border-t border-border bg-background-secondary/50 px-[var(--container-px)] py-5">
          <div className="space-y-2">
            <Text variant="tech" tone="secondary">
              APPEARANCE
            </Text>
            <ThemeToggle variant="segmented" />
          </div>

          <Link
            href={ctaNavItem.href}
            onClick={onClose}
            className={buttonVariants({
              variant: "primary",
              size: "lg",
              fullWidth: true,
            })}
          >
            <span>{ctaNavItem.label}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
