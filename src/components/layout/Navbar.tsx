"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import {
  ctaNavItem,
  isRouteActive,
  primaryNavItems,
} from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { BrandMark, buttonVariants, Container } from "@/components/ui";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

const MOBILE_MENU_ID = "mobile-navigation-drawer";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    function updateScrolled() {
      rafId = null;
      setScrolled(window.scrollY > 12);
    }

    function handleScroll() {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrolled);
    }

    rafId = window.requestAnimationFrame(updateScrolled);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-[var(--z-sticky)] w-full border-b",
          "transition-[background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-standard)]",
          scrolled
            ? "border-border bg-background/95 backdrop-blur-sm"
            : "border-transparent bg-background",
        )}
      >
        <Container className="flex h-[var(--navbar-height-mobile)] items-center justify-between gap-4 lg:h-[var(--navbar-height)]">
          {/* Left: GOKIVERSE GR Brand Mark */}
          <Link
            href="/"
            aria-label={`${siteConfig.name} — Home`}
            className="inline-flex shrink-0 items-center gap-2.5 font-display text-lg font-semibold tracking-[-0.03em] text-foreground transition-opacity duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:opacity-85 lg:text-[1.125rem]"
          >
            <BrandMark className="h-6 lg:h-7" />
            <span>{siteConfig.name}</span>
          </Link>

          {/* Center: Desktop Primary Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1.5"
          >
            {primaryNavItems.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "gv-nav relative inline-flex h-10 items-center px-2.5 xl:px-3",
                    "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                    active
                      ? "text-foreground"
                      : "text-foreground-secondary hover:text-foreground",
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute bottom-1.5 left-2.5 right-2.5 h-[1.5px] bg-accent-text xl:left-3 xl:right-3",
                      "transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)] origin-left",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Desktop Theme Switcher & CTA */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <ThemeToggle variant="dropdown" />
            <Link
              href={ctaNavItem.href}
              className={buttonVariants({ variant: "primary", size: "sm" })}
            >
              {ctaNavItem.label}
            </Link>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label="Open navigation menu"
            className={cn(
              "inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-border text-foreground lg:hidden",
              "transition-[background-color,border-color] duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
              "hover:border-border-strong hover:bg-surface-elevated",
            )}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </Container>
      </header>

      <MobileMenu
        id={MOBILE_MENU_ID}
        isOpen={mobileMenuOpen}
        pathname={pathname}
        onClose={closeMobileMenu}
        triggerRef={triggerRef}
      />
    </>
  );
}
