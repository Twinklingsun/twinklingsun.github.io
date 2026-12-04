"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "dark";
}

function setTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem("theme", theme);
  } catch {}
  listeners.forEach((listener) => listener());
}

const polar = (r: number, a: number) =>
  `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;

/** Twelve short rounded rays around the sun outline. */
const SUN_RAYS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
  return `M${polar(35, a)}L${polar(44, a)}`;
}).join("");

/** Four-point sparkle with slightly concave sides. */
function sparkle(x: number, y: number, s: number) {
  const k = s * 0.16;
  return [
    `M${x} ${y - s}`,
    `Q${x + k} ${y - k} ${x + s} ${y}`,
    `Q${x + k} ${y + k} ${x} ${y + s}`,
    `Q${x - k} ${y + k} ${x - s} ${y}`,
    `Q${x - k} ${y - k} ${x} ${y - s}Z`,
  ].join("");
}

// Crescent = circle (44,56) r32 minus circle (60,40) r27; the arcs meet at the two intersection points.
const MOON = "M75.4 62.2A32 32 0 1 1 37.8 24.6A27 27 0 0 0 75.4 62.2Z";
const STARS = [sparkle(84, 38, 10), sparkle(68, 21, 7), sparkle(71, 53, 6)].join("");

// Thumb position and icons follow the `dark` class on <html> (set before paint),
// not React state, so the thumb never jumps during hydration.
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const dark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Тёмная тема"
      title={dark ? "Включить светлую тему" : "Включить тёмную тему"}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="relative inline-flex h-8 w-[60px] shrink-0 items-center rounded-full border border-line bg-surface-2 p-[3px] transition-colors hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg active:scale-[0.98]"
    >
      <span
        aria-hidden
        className="relative inline-flex size-6 items-center justify-center rounded-full border border-line bg-bg text-fg transition-transform duration-300 ease-out motion-reduce:transition-none dark:translate-x-7"
      >
        <svg
          viewBox="0 0 100 100"
          className="absolute size-[18px] transition-[opacity,scale] duration-300 ease-out dark:scale-75 dark:opacity-0"
        >
          <g fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
            <path d={SUN_RAYS} />
            <circle cx="50" cy="50" r="23" />
            <path d="M39 50A11 11 0 0 1 50 39" />
          </g>
        </svg>
        <svg
          viewBox="0 0 100 100"
          className="absolute size-[18px] scale-75 opacity-0 transition-[opacity,scale] duration-300 ease-out dark:scale-100 dark:opacity-100"
        >
          <path d={MOON} fill="none" stroke="currentColor" strokeWidth="7" strokeLinejoin="round" />
          <path d={STARS} fill="currentColor" />
        </svg>
      </span>
    </button>
  );
}
