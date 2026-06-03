"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

const BUSINESS_TYPES = [
  "Installer / Contractor",
  "Builder / Developer",
  "Retailer / Merchant",
  "Architect / Designer",
  "Other",
];

const VOLUMES = [
  "Under 100 m² / month",
  "100 - 500 m² / month",
  "500 - 2,000 m² / month",
  "2,000 m²+ / month",
];

const field =
  "h-12 w-full rounded-xs border border-line bg-canvas px-4 text-sm text-fg placeholder:text-faint focus:border-fg focus:outline-none";

const labelText =
  "mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-muted";

export function WholesaleForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-md border border-line bg-surface px-8 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Check width={26} height={26} />
        </span>
        <h3 className="text-xl font-bold">Enquiry received</h3>
        <p className="max-w-sm text-muted">
          Thanks for your interest in a THINK FORTE trade partnership. Our trade
          team will be in touch within one working day to discuss pricing and
          next steps.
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
          <span className={labelText}>Company name</span>
          <input required className={field} placeholder="Your company" aria-label="Company name" autoComplete="organization" />
        </label>
        <label className="block">
          <span className={labelText}>Contact name</span>
          <input required className={field} placeholder="Your name" aria-label="Contact name" autoComplete="name" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={labelText}>Email</span>
          <input required type="email" className={field} placeholder="you@company.com" aria-label="Email" autoComplete="email" />
        </label>
        <label className="block">
          <span className={labelText}>Phone</span>
          <input className={field} placeholder="Optional" aria-label="Phone" autoComplete="tel" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={labelText}>Business type</span>
          <select className={field} defaultValue={BUSINESS_TYPES[0]} aria-label="Business type">
            {BUSINESS_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={labelText}>Estimated volume</span>
          <select className={field} defaultValue={VOLUMES[0]} aria-label="Estimated volume">
            {VOLUMES.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className={labelText}>Tell us about your business</span>
        <textarea
          required
          rows={4}
          className="w-full rounded-xs border border-line bg-canvas px-4 py-3 text-sm text-fg placeholder:text-faint focus:border-fg focus:outline-none"
          placeholder="What do you install or sell, and what volumes are you working with?"
          aria-label="Tell us about your business"
        />
      </label>
      <Button type="submit" size="lg" fullWidth>
        Request trade pricing <Send width={16} height={16} />
      </Button>
    </form>
  );
}
