"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

const TOPICS = [
  "General enquiry",
  "Product advice",
  "Coverage & quantities",
  "Trade account",
  "Delivery & returns",
];

const field =
  "h-12 w-full rounded-xs border border-line bg-canvas px-4 text-sm text-fg placeholder:text-faint focus:border-fg focus:outline-none";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-md border border-line bg-surface px-8 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Check width={26} height={26} />
        </span>
        <h3 className="text-xl font-bold">Message received</h3>
        <p className="max-w-sm text-muted">
          Thanks for getting in touch. Our team typically replies within one
          working day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-5 rounded-md border border-line bg-surface p-7 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            Name
          </span>
          <input required className={field} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            Email
          </span>
          <input required type="email" className={field} placeholder="you@email.com" />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          Topic
        </span>
        <select className={field} defaultValue={TOPICS[0]}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          Message
        </span>
        <textarea
          required
          rows={5}
          className="w-full rounded-xs border border-line bg-canvas px-4 py-3 text-sm text-fg placeholder:text-faint focus:border-fg focus:outline-none"
          placeholder="How can we help?"
        />
      </label>
      <Button type="submit" size="lg" fullWidth>
        Send message <Send width={16} height={16} />
      </Button>
    </form>
  );
}
