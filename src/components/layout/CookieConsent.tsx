"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "tf-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      // localStorage unavailable - fail silently and don't block the page
    }
  }, []);

  function decide(value: "all" | "essential") {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-3xl rounded-md border border-line bg-surface/95 p-5 shadow-soft backdrop-blur-md sm:inset-x-4 sm:bottom-4"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Cookie width={20} height={20} className="mt-0.5 shrink-0 text-accent" />
          <p className="text-sm leading-relaxed text-muted">
            We use essential cookies to run the store and optional analytics
            cookies to improve it. See our{" "}
            <Link href="/privacy" className="text-fg underline underline-offset-2 hover:text-accent">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 gap-2.5">
          <button
            type="button"
            onClick={() => decide("essential")}
            className="inline-flex h-10 items-center justify-center rounded-xs border border-line-strong px-4 text-xs font-semibold uppercase tracking-[0.12em] text-fg transition-colors hover:border-fg"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => decide("all")}
            className="inline-flex h-10 items-center justify-center rounded-xs bg-accent px-4 text-xs font-semibold uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-accent-soft"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
