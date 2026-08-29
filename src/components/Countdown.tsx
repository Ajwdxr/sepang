"use client";
import { useEffect, useState } from "react";
import { RACE } from "@/lib/data";

function getParts(target: number) {
  const now = Date.now();
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { d, h, m, s, done: diff <= 0 };
}

export default function Countdown() {
  const target = new Date(RACE.raceStartISO).getTime();
  const [parts, setParts] = useState(() => getParts(target));

  useEffect(() => {
    const id = setInterval(() => setParts(getParts(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const cells = [
    { label: "days", value: parts.d },
    { label: "hrs", value: parts.h },
    { label: "min", value: parts.m },
    { label: "sec", value: parts.s },
  ];

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs uppercase tracking-[0.2em] text-mist font-mono">
        {parts.done ? "Lights out" : "Time to lights-out · race start"}
      </span>
      <div className="flex gap-2 sm:gap-3">
        {cells.map((c) => (
          <div
            key={c.label}
            className="flex-1 min-w-[64px] rounded-lg bg-ink-2 border border-white/10 px-2 py-2.5 text-center"
          >
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-paper tabular-nums">
              {String(c.value).padStart(2, "0")}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-mist mt-0.5">
              {c.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
