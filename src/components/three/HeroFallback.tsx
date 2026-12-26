import Image from "next/image";

/**
 * Flagship static architectural GR-orbital fallback rendered immediately during
 * SSR, chunk loading, reduced-motion mode, or when WebGL is unavailable.
 */
export function HeroFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden rounded-lg border border-border bg-brand-navy"
    >
      <Image
        src="/images/hero-gr-orbit.jpg"
        alt="GOKIVERSE GR futuristic 3D orbital emblem"
        fill
        priority
        sizes="(max-width: 1024px) 92vw, 44vw"
        className="object-cover"
      />
    </div>
  );
}
