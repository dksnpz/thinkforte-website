"use client";

import { useEffect, useState } from "react";
import { Truck, ShieldCheck, Sparkles, Clock } from "lucide-react";

const MESSAGES = [
  { icon: Truck, text: "Free UK delivery on orders over £250" },
  { icon: ShieldCheck, text: "Up to 15-year warranty on every system" },
  { icon: Sparkles, text: "Priced per m² - built to your exact area" },
];

const CUTOFF_HOUR = 13; // 1pm

function dispatchCountdown(): string | null {
  const now = new Date();
  const cutoff = new Date(now);
  cutoff.setHours(CUTOFF_HOUR, 0, 0, 0);
  const diffMs = cutoff.getTime() - now.getTime();
  if (diffMs <= 0) return null;
  const totalMin = Math.floor(diffMs / 60000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [countdown, setCountdown] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCountdown(dispatchCountdown());
    const tick = setInterval(() => setCountdown(dispatchCountdown()), 30000);
    const rotate = setInterval(
      () => setIndex((i) => (i + 1) % MESSAGES.length),
      4000
    );
    return () => {
      clearInterval(tick);
      clearInterval(rotate);
    };
  }, []);

  // Before cutoff: show urgency countdown. Otherwise rotate trust messages.
  if (mounted && countdown) {
    return (
      <div className="bg-accent text-canvas">
        <div className="container-tf flex h-9 items-center justify-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em]">
          <Clock width={13} height={13} />
          <span>
            Order within {countdown} for same-day dispatch
          </span>
        </div>
      </div>
    );
  }

  const Active = MESSAGES[index].icon;

  return (
    <div className="bg-fg text-canvas">
      <div className="container-tf flex h-9 items-center justify-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em]">
        <Active width={13} height={13} />
        <span key={index} className="animate-[fadeIn_0.5s_ease]">
          {MESSAGES[index].text}
        </span>
      </div>
    </div>
  );
}
