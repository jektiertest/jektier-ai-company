import { useEffect, useState } from "react";

import { offer } from "@/content/site";

function parts(msLeft: number) {
  const s = Math.max(0, Math.floor(msLeft / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/** New Year offer countdown. Disappears by itself once the offer ends. */
export function OfferCountdown() {
  const end = new Date(offer.endsAt).getTime();
  const [left, setLeft] = useState(() => end - Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setLeft(end - Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [end]);

  if (!Number.isFinite(left) || left <= 0) return null;
  const p = parts(left);
  const cells: Array<[number, string]> = [
    [p.days, "يوم"],
    [p.hours, "ساعة"],
    [p.minutes, "دقيقة"],
    [p.seconds, "ثانية"],
  ];

  return (
    <div className="jkw-avoid mt-6 rounded-2xl border border-highlight/40 bg-highlight/10 p-4 md:inline-block">
      <p className="font-heading text-base font-extrabold text-highlight md:text-lg">{offer.headline}</p>
      <div className="mt-3 flex items-stretch gap-2" role="timer" aria-live="off">
        {cells.map(([value, label]) => (
          <div
            key={label}
            className="min-w-[58px] rounded-xl bg-background/70 px-2 py-2 text-center md:min-w-[68px]"
          >
            <span className="num block text-xl font-bold md:text-2xl">{String(value).padStart(2, "0")}</span>
            <span className="block text-[11px] text-muted-foreground md:text-xs">{label}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground md:text-sm">{offer.endsLabel}</p>
    </div>
  );
}
