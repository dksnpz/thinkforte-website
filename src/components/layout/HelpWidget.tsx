"use client";

import { useState } from "react";
import Link from "next/link";
import { Headset, Phone, Mail, MessageCircle, X } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function HelpWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 left-4 z-[65] print:hidden">
      {open && (
        <div
          role="dialog"
          aria-label="Contact us"
          className="mb-3 w-72 overflow-hidden rounded-md border border-line bg-surface shadow-soft"
        >
          <div className="border-b border-line bg-elevated px-5 py-4">
            <p className="text-sm font-bold">Need a hand?</p>
            <p className="mt-0.5 text-xs text-muted">
              Talk to a stone carpet specialist 7 days a week.
            </p>
          </div>
          <div className="flex flex-col p-2">
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-sm px-3 py-3 transition-colors hover:bg-elevated"
            >
              <Phone width={17} height={17} className="text-accent" />
              <span className="text-sm">
                <span className="block font-semibold">Call us</span>
                <span className="block text-xs text-muted">{SITE.phone}</span>
              </span>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-3 rounded-sm px-3 py-3 transition-colors hover:bg-elevated"
            >
              <Mail width={17} height={17} className="text-accent" />
              <span className="text-sm">
                <span className="block font-semibold">Email us</span>
                <span className="block text-xs text-muted">{SITE.email}</span>
              </span>
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-sm px-3 py-3 transition-colors hover:bg-elevated"
            >
              <MessageCircle width={17} height={17} className="text-accent" />
              <span className="text-sm font-semibold">Send a message</span>
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close help" : "Need help? Contact us"}
        className={cn(
          "flex items-center gap-2 rounded-full border border-line-strong bg-fg px-4 py-3 text-canvas shadow-soft transition-transform hover:scale-105",
          open && "bg-accent"
        )}
      >
        {open ? <X width={20} height={20} /> : <Headset width={20} height={20} />}
        {!open && (
          <span className="text-xs font-bold uppercase tracking-[0.12em]">
            Help
          </span>
        )}
      </button>
    </div>
  );
}
