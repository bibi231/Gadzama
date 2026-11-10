"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import SocialIcon from "@/components/SocialIcon";

/**
 * Click-to-load wrapper for third-party embeds. Nothing from the provider (no
 * script, iframe, image or cookie) is requested until the visitor presses the
 * button. After that, `children` is rendered and `scriptSrc` (if any) is
 * injected once per page; `onReady` runs when the script is available.
 */

const loadedScripts = new Map<string, Promise<void>>();

function loadScript(src: string): Promise<void> {
  const existing = loadedScripts.get(src);
  if (existing) return existing;
  const p = new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.charset = "utf-8";
    s.onload = () => resolve();
    s.onerror = () => {
      loadedScripts.delete(src);
      reject(new Error(`Could not load ${src}`));
    };
    document.body.appendChild(s);
  });
  loadedScripts.set(src, p);
  return p;
}

type Props = {
  network: string;
  icon: "linkedin" | "twitter" | "facebook" | "instagram" | "youtube" | "map";
  title: string;
  handle?: string;
  profileUrl: string;
  profileLabel?: string;
  /** Short line under the title on the placeholder card. */
  blurb: string;
  /** Height reserved for the placeholder, matching the loaded embed. */
  minHeight?: number;
  scriptSrc?: string;
  onReady?: (container: HTMLElement) => void;
  loadLabel?: string;
  children: ReactNode;
};

function MapIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function ConsentEmbed({
  network,
  icon,
  title,
  handle,
  profileUrl,
  profileLabel,
  blurb,
  minHeight = 520,
  scriptSrc,
  onReady,
  loadLabel = "Load posts",
  children,
}: Props) {
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state !== "loading") return;
    const el = ref.current;
    if (!el) return;
    if (!scriptSrc) {
      onReady?.(el);
      setState("ready");
      return;
    }
    let cancelled = false;
    loadScript(scriptSrc)
      .then(() => {
        if (cancelled) return;
        onReady?.(el);
        setState("ready");
      })
      .catch(() => !cancelled && setState("error"));
    return () => {
      cancelled = true;
    };
  }, [state, scriptSrc, onReady]);

  const loaded = state !== "idle";

  return (
    <section
      aria-label={`${network}: ${title}`}
      className="relative bg-surface border border-hairline rounded-lg overflow-hidden card-accent-top shadow-sm"
    >
      <header className="flex items-center gap-4 px-5 sm:px-6 py-4 border-b border-hairline">
        <span className="shrink-0 w-11 h-11 rounded-full bg-accent/10 text-accent-deep flex items-center justify-center">
          {icon === "map" ? <MapIcon className="w-5 h-5" /> : <SocialIcon icon={icon} className="w-5 h-5" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="eyebrow !tracking-[0.22em] mb-0.5">{network}</p>
          <h2 className="text-lg sm:text-xl text-text leading-snug truncate">{title}</h2>
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex shrink-0 arrow-link"
        >
          {profileLabel ?? "Open"} <span aria-hidden>↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </header>

      {!loaded ? (
        <div
          className="relative flex flex-col items-center justify-center text-center px-6 py-10 bg-surface2/60"
          style={{ minHeight }}
        >
          <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden>
            <div className="absolute inset-x-10 top-10 h-3 rounded bg-hairline/70" />
            <div className="absolute inset-x-10 top-16 h-3 w-1/2 rounded bg-hairline/50" />
            <div className="absolute inset-x-10 bottom-10 h-3 rounded bg-hairline/50" />
          </div>
          <span className="relative w-16 h-16 rounded-full bg-surface border border-hairline text-accent-deep flex items-center justify-center shadow-sm mb-5">
            {icon === "map" ? <MapIcon className="w-7 h-7" /> : <SocialIcon icon={icon} className="w-7 h-7" />}
          </span>
          {handle && <p className="relative text-text font-semibold">{handle}</p>}
          <p className="relative text-text-muted text-sm leading-relaxed max-w-sm mt-1.5">{blurb}</p>
          <button
            type="button"
            onClick={() => setState("loading")}
            className="relative btn-filled mt-6"
          >
            {loadLabel}
          </button>
          <p className="relative text-text-muted text-xs leading-relaxed max-w-xs mt-4">
            Content loads from {network} only after you click, and {network} may then set its own cookies.
          </p>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative sm:hidden arrow-link mt-5"
          >
            {profileLabel ?? "Open"} <span aria-hidden>↗</span>
          </a>
        </div>
      ) : (
        <div ref={ref} className="relative px-3 sm:px-5 py-5 flex justify-center" style={{ minHeight }}>
          {state === "loading" && (
            <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-text-muted text-sm" role="status">
              Loading from {network}…
            </p>
          )}
          {state === "error" ? (
            <p className="self-center text-center text-text-muted text-sm max-w-sm" role="alert">
              {network} could not be reached (it may be blocked by your browser or network).{" "}
              <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="text-accent-deep underline">
                Open it on {network}
              </a>
              .
            </p>
          ) : (
            <div className="w-full flex justify-center">{children}</div>
          )}
        </div>
      )}
    </section>
  );
}
