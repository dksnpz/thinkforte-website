"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email.includes("@")) setDone(true);
      }}
      className="flex w-full items-center gap-2"
    >
      {done ? (
        <p className="flex items-center gap-2 text-sm font-medium text-accent">
          <Check width={16} height={16} /> You are in - watch your inbox for new
          finishes and tips.
        </p>
      ) : (
        <>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="h-12 w-full flex-1 rounded-xs border border-line bg-canvas px-4 text-sm text-fg placeholder:text-faint focus:border-fg focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Subscribe"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xs bg-fg text-canvas transition-colors hover:bg-white"
          >
            <ArrowRight width={18} height={18} />
          </button>
        </>
      )}
    </form>
  );
}
