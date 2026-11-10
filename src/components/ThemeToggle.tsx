"use client";

import { useEffect, useState } from "react";

import { THEME_KEY } from "@/lib/theme";

function currentMode(): "light" | "dark" {
  return document.documentElement.dataset.mode === "dark" ? "dark" : "light";
}

function applyMode(mode: "light" | "dark", animate: boolean) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add("theme-transition");
    window.setTimeout(() => root.classList.remove("theme-transition"), 350);
  }
  root.dataset.mode = mode;
  root.style.colorScheme = mode;
  window.dispatchEvent(new CustomEvent("gadzama:theme", { detail: mode }));
}

/**
 * Light/dark switch. The initial mode is applied before first paint by the
 * inline script in layout.tsx; this button only flips it and remembers the
 * choice. Without a stored choice the site follows the system setting live.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(currentMode() === "dark");

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (e: MediaQueryListEvent) => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem(THEME_KEY);
      } catch {
        /* storage blocked */
      }
      if (stored) return;
      applyMode(e.matches ? "dark" : "light", true);
    };
    const onThemeEvent = () => setDark(currentMode() === "dark");

    media.addEventListener("change", onSystemChange);
    window.addEventListener("gadzama:theme", onThemeEvent);
    return () => {
      media.removeEventListener("change", onSystemChange);
      window.removeEventListener("gadzama:theme", onThemeEvent);
    };
  }, []);

  const toggle = () => {
    const next = currentMode() === "dark" ? "light" : "dark";
    applyMode(next, true);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage blocked: the choice lasts for this page view only */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`theme-toggle ${className}`}
    >
      {/* Moon: shown in light mode */}
      <svg className="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      {/* Sun: shown in dark mode */}
      <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56" />
      </svg>
    </button>
  );
}
