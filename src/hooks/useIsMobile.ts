"use client";

import { useSyncExternalStore } from "react";

export type ViewportTier = "mobile" | "tablet" | "desktop";

const MOBILE_QUERY = "(max-width: 767px)";
const TABLET_QUERY = "(max-width: 1023px)";

function subscribe(callback: () => void): () => void {
  const mobile = window.matchMedia(MOBILE_QUERY);
  const tablet = window.matchMedia(TABLET_QUERY);
  mobile.addEventListener("change", callback);
  tablet.addEventListener("change", callback);
  return () => {
    mobile.removeEventListener("change", callback);
    tablet.removeEventListener("change", callback);
  };
}

function getViewportSnapshot(): ViewportTier {
  if (window.matchMedia(MOBILE_QUERY).matches) return "mobile";
  if (window.matchMedia(TABLET_QUERY).matches) return "tablet";
  return "desktop";
}

function getServerViewportSnapshot(): ViewportTier {
  return "desktop";
}

export function useViewportTier(): ViewportTier {
  return useSyncExternalStore(
    subscribe,
    getViewportSnapshot,
    getServerViewportSnapshot,
  );
}

export function useIsMobile(): boolean {
  return useViewportTier() === "mobile";
}
