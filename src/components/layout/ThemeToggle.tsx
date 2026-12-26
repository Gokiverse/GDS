"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export type ThemeOptionValue = "light" | "dark" | "system";

interface ThemeOption {
  readonly value: ThemeOptionValue;
  readonly label: string;
  readonly Icon: typeof Sun;
}

const themeOptions: readonly ThemeOption[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export interface ThemeToggleProps {
  variant?: "dropdown" | "segmented";
  className?: string;
}

export function ThemeToggle({
  variant = "dropdown",
  className,
}: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [open, setOpen] = useState(false);

  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const currentTheme: ThemeOptionValue =
    mounted && (theme === "light" || theme === "dark" || theme === "system")
      ? theme
      : "system";

  const ActiveIcon =
    currentTheme === "light" ? Sun : currentTheme === "dark" ? Moon : Monitor;

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (!open || variant !== "dropdown") return;

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeMenu(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, variant, closeMenu]);

  useEffect(() => {
    if (!open || variant !== "dropdown") return;
    const activeIndex = themeOptions.findIndex(
      (option) => option.value === currentTheme,
    );
    const target = itemRefs.current[activeIndex >= 0 ? activeIndex : 0];
    target?.focus();
  }, [open, variant, currentTheme]);

  function handleMenuKeyDown(
    event: ReactKeyboardEvent<HTMLDivElement>,
    index: number,
  ) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      itemRefs.current[(index + 1) % themeOptions.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      itemRefs.current[
        (index - 1 + themeOptions.length) % themeOptions.length
      ]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      itemRefs.current[themeOptions.length - 1]?.focus();
    } else if (event.key === "Tab") {
      closeMenu(false);
    }
  }

  if (variant === "segmented") {
    return (
      <div
        role="radiogroup"
        aria-label="Color theme"
        className={cn(
          "grid w-full grid-cols-3 gap-1 rounded-md border border-border bg-background-secondary p-1",
          className,
        )}
      >
        {themeOptions.map(({ value, label, Icon }) => {
          const isSelected = mounted && currentTheme === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setTheme(value)}
              className={cn(
                "flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm px-2 text-xs font-medium",
                "transition-[background-color,color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                isSelected
                  ? "bg-surface text-foreground shadow-[var(--shadow-sm)]"
                  : "text-foreground-secondary hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={
          mounted
            ? `Theme preference: ${currentTheme}. Change theme`
            : "Change color theme"
        }
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-border bg-transparent text-foreground",
          "transition-[background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
          "hover:border-border-strong hover:bg-surface-elevated",
          open && "border-border-strong bg-surface-elevated",
        )}
      >
        <ActiveIcon
          className={cn("h-4 w-4", !mounted && "opacity-0")}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label="Select theme"
          className={cn(
            "absolute right-0 top-[calc(100%+0.5rem)] z-[var(--z-overlay)] min-w-40 rounded-md border border-border bg-surface p-1 shadow-[var(--shadow-md)]",
          )}
        >
          {themeOptions.map(({ value, label, Icon }, index) => {
            const isSelected = currentTheme === value;
            return (
              <div
                key={value}
                onKeyDown={(event) => handleMenuKeyDown(event, index)}
              >
                <button
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setTheme(value);
                    closeMenu(true);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xs px-3 py-2 text-left text-sm",
                    "transition-[background-color,color] duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                    isSelected
                      ? "bg-surface-elevated font-medium text-foreground"
                      : "text-foreground-secondary hover:bg-surface-elevated hover:text-foreground",
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                  <Check
                    className={cn(
                      "h-3.5 w-3.5 shrink-0 text-accent-text",
                      !isSelected && "opacity-0",
                    )}
                    aria-hidden="true"
                  />
                </button>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
