"use client";
import { useEffect, useState } from "react";

export default function StartLights({ size = "md" }: { size?: "sm" | "md" }) {
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 1; i <= 5; i++) {
      timers.push(setTimeout(() => setLit(i), i * 450));
    }
    timers.push(
      setTimeout(() => setLit(0), 5 * 450 + 900)
    );
    const loop = setInterval(() => {
      setLit(0);
      for (let i = 1; i <= 5; i++) {
        timers.push(setTimeout(() => setLit(i), i * 450));
      }
      timers.push(setTimeout(() => setLit(0), 5 * 450 + 900));
    }, 5 * 450 + 2200);

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(loop);
    };
  }, []);

  const dot = size === "sm" ? "h-2.5 w-2.5" : "h-4 w-4 sm:h-5 sm:w-5";
  const gap = size === "sm" ? "gap-1.5" : "gap-2.5 sm:gap-3";

  return (
    <div
      className={`flex ${gap} items-center justify-center rounded-md bg-[#050a12] px-3 py-2 border border-white/10`}
      role="img"
      aria-label="Formula 1 style start lights sequence"
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`${dot} rounded-full transition-colors duration-150`}
          style={{
            backgroundColor: i <= lit ? "#C8322A" : "#3a1414",
            boxShadow: i <= lit ? "0 0 10px rgba(200,50,42,0.85)" : "none",
          }}
        />
      ))}
    </div>
  );
}
