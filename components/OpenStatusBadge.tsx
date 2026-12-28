"use client";

import { useSyncExternalStore } from "react";
import { club, hours, timeRange } from "@/data/site";

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: club.timeZone,
  weekday: "long",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function readTime() {
  const parts = clock.formatToParts(new Date());
  const part = (type: string) => parts.find(p => p.type === type)?.value;
  return `${part("weekday")} ${part("hour")}:${part("minute")}`;
}

function subscribe(update: () => void) {
  let timeout: number;
  function tick() {
    window.clearTimeout(timeout);
    update();
    timeout = window.setTimeout(tick, 60000 - Date.now() % 60000);
  }
  tick();
  document.addEventListener("visibilitychange", tick);
  return () => {
    window.clearTimeout(timeout);
    document.removeEventListener("visibilitychange", tick);
  };
}

const week = hours.flatMap(slot => slot.days.map(day => ({ day, slot })));

function useClubTime() {
  const snapshot = useSyncExternalStore(subscribe, readTime, () => "");
  const [day, now] = snapshot.split(" ");
  const index = week.findIndex(item => item.day === day);
  return { today: week[index]?.slot, index, now };
}

export function OpenStatusBadge() {
  const { today, index, now } = useClubTime();
  if (!today) return <span className="status">Salon saatleri</span>;

  const open = today.opens && today.closes && now >= today.opens && now < today.closes;
  let message: string;
  if (open) {
    message = `${today.closes}'${today.closeSuffix} kadar`;
  } else if (today.opens && now < today.opens) {
    message = `${today.opens}'da açılır`;
  } else {
    const tomorrow = week[(index + 1) % week.length].slot;
    message = tomorrow.opens ? `Yarın ${tomorrow.opens}'da açılır` : `Pazartesi ${hours[0].opens}'da açılır`;
  }
  return (
    <span className="status" data-open={!!open}>
      Şu an {open ? "açık" : "kapalı"} · {message}
    </span>
  );
}

export function OpeningHours() {
  const { today } = useClubTime();
  return (
    <dl>
      {hours.map(slot => (
        <div key={slot.label} className="schedule-row" aria-current={slot === today ? "date" : undefined}>
          <dt><span className="sm:hidden">{slot.short}</span><span className="hidden sm:inline">{slot.label}</span></dt>
          <dd className="font-semibold tabular-nums">{timeRange(slot)}</dd>
        </div>
      ))}
    </dl>
  );
}
