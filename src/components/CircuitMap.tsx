"use client";
import { useState } from "react";
import { CORNERS, Corner } from "@/lib/data";

// Stylised, non-official interpretation of Sepang's flowing layout for
// wayfinding only — not a scaled or licensed track map.
const PATH =
  "M 60 210 L 300 210 C 335 210 345 190 345 170 C 345 148 328 135 305 135 C 282 135 268 150 268 170 C 268 190 285 205 310 205 L 420 205 C 460 205 480 175 460 145 C 445 122 415 118 395 138 C 380 153 385 172 405 178 L 470 178 C 520 178 545 130 520 90 C 500 60 455 55 430 80 C 415 95 420 112 440 118 L 520 118 C 555 118 575 95 575 70 L 575 60 C 575 40 555 25 530 25 L 200 25 C 170 25 150 45 150 70 L 150 130 C 150 160 130 175 105 175 L 70 175 C 45 175 30 195 30 210 C 30 225 44 232 60 232 Z";

const MARKERS: { id: number; x: number; y: number }[] = [
  { id: 1, x: 60, y: 218 },
  { id: 2, x: 300, y: 170 },
  { id: 3, x: 400, y: 170 },
  { id: 4, x: 480, y: 120 },
  { id: 5, x: 560, y: 60 },
  { id: 6, x: 90, y: 195 },
];

const TAG_COLOR: Record<Corner["tag"], string> = {
  overtake: "#C8322A",
  technical: "#E3A008",
  flow: "#17847B",
};

export default function CircuitMap() {
  const [active, setActive] = useState<number>(1);
  const corner = CORNERS.find((c) => c.id === active) ?? CORNERS[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl border border-white/10 bg-ink-2 p-3">
        <svg viewBox="0 0 610 250" className="w-full h-auto">
          <path
            d={PATH}
            fill="none"
            stroke="#2a3a44"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={PATH}
            fill="none"
            stroke="#7c8f99"
            strokeWidth="2"
            strokeDasharray="6 8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.5"
          />
          {/* start/finish tick */}
          <rect x="55" y="200" width="10" height="20" fill="#F2EFE6" opacity="0.85" />
          {MARKERS.map((m) => {
            const c = CORNERS.find((cc) => cc.id === m.id)!;
            const isActive = active === m.id;
            return (
              <g
                key={m.id}
                transform={`translate(${m.x}, ${m.y})`}
                onClick={() => setActive(m.id)}
                className="cursor-pointer"
              >
                <circle
                  r={isActive ? 12 : 9}
                  fill={TAG_COLOR[c.tag]}
                  opacity={isActive ? 1 : 0.75}
                  stroke="#0B1220"
                  strokeWidth="2"
                />
                <text
                  textAnchor="middle"
                  dy="4"
                  fontSize="10"
                  fontWeight="700"
                  fill="#0B1220"
                  className="select-none pointer-events-none"
                >
                  {m.id}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="text-[11px] text-mist mt-2 text-center">
          Stylised layout for orientation only — tap a marker to read the corner.
        </p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {CORNERS.map((c) => (
          <button
            key={c.id}
            onClick={() => setActive(c.id)}
            className={`focus-ring text-xs px-2.5 py-1.5 rounded-full border transition-colors ${
              active === c.id
                ? "bg-turmeric text-ink border-turmeric font-semibold"
                : "border-white/15 text-mist hover:border-white/30"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-ink-2 border border-white/10 p-4 animate-rise" key={corner.id}>
        <div className="flex items-center gap-2 mb-1">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: TAG_COLOR[corner.tag] }}
          />
          <span className="text-[10px] uppercase tracking-wider text-mist">
            {corner.tag === "overtake"
              ? "Overtaking zone"
              : corner.tag === "technical"
              ? "Technical section"
              : "Flow section"}
          </span>
        </div>
        <h4 className="font-display text-lg font-semibold text-paper">
          {corner.name}
        </h4>
        <p className="text-sm text-mist mt-1 leading-relaxed">{corner.note}</p>
      </div>
    </div>
  );
}
