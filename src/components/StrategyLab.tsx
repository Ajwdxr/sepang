"use client";
import { useMemo, useState } from "react";

type Result = {
  compound: string;
  color: string;
  pitWindow: string;
  headline: string;
  detail: string;
};

function computeStrategy(trackTemp: number, rainChance: number, laps: number): Result {
  if (rainChance >= 70) {
    return {
      compound: "Full Wet",
      color: "#3B82C4",
      pitWindow: "React on standing water, not the forecast",
      headline: "Standing water likely",
      detail:
        "At this rain probability, expect a Safety Car or Virtual Safety Car to be on standby. Track position matters less than staying out of the spray — visibility drops faster at Sepang's back straight than almost anywhere else.",
    };
  }
  if (rainChance >= 35) {
    return {
      compound: "Intermediate",
      color: "#3F9B4E",
      pitWindow: "Cover the undercut, watch for a late dry line",
      headline: "Mixed conditions",
      detail:
        "Sepang's storms are localised — one sector can be soaked while another dries. Teams will split strategy: some gamble on early slicks, others wait for a clear dry line all the way round.",
    };
  }
  if (trackTemp >= 50) {
    return {
      compound: "Hard",
      color: "#D8D8D2",
      pitWindow: `Lap ${Math.round(laps * 0.55)}–${Math.round(laps * 0.68)}`,
      headline: "Extreme track temperature",
      detail:
        "Sepang's abrasive surface plus a track this hot will overheat the rear axle on anything softer. Expect a one-stop built around track position, with degradation — not raw pace — deciding the race.",
    };
  }
  if (trackTemp >= 38) {
    return {
      compound: "Medium",
      color: "#E3A008",
      pitWindow: `Lap ${Math.round(laps * 0.38)}–${Math.round(laps * 0.52)}`,
      headline: "Typical Sepang afternoon",
      detail:
        "Warm but manageable. This is the classic Sepang two-stop window — Medium to open, then a shorter final stint to attack in cooler late-race temperatures.",
    };
  }
  return {
    compound: "Soft",
    color: "#C8322A",
    pitWindow: `Lap ${Math.round(laps * 0.22)}–${Math.round(laps * 0.34)}`,
    headline: "Cooler than usual",
    detail:
      "Lower track temperature keeps the Soft alive longer than normal. Expect an aggressive early stint and a scrap for track position into Turn 1 rather than a pure tyre-management race.",
  };
}

export default function StrategyLab() {
  const [trackTemp, setTrackTemp] = useState(42);
  const [rainChance, setRainChance] = useState(20);
  const [laps, setLaps] = useState(56);

  const result = useMemo(
    () => computeStrategy(trackTemp, rainChance, laps),
    [trackTemp, rainChance, laps]
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-xl border border-white/10 bg-ink-2 p-4 flex flex-col gap-5">
        <SliderRow
          label="Track temperature"
          value={trackTemp}
          min={25}
          max={60}
          unit="°C"
          onChange={setTrackTemp}
          hint="Sepang tarmac regularly runs well above air temperature in direct sun."
        />
        <SliderRow
          label="Rain probability"
          value={rainChance}
          min={0}
          max={100}
          unit="%"
          onChange={setRainChance}
          hint="Equatorial storms build fast and hit one part of the lap, not all of it."
        />
        <SliderRow
          label="Planned race distance"
          value={laps}
          min={40}
          max={56}
          unit=" laps"
          onChange={setLaps}
        />
      </div>

      <div
        className="rounded-xl p-4 border animate-rise"
        style={{
          borderColor: `${result.color}55`,
          background: `linear-gradient(180deg, ${result.color}18, transparent)`,
        }}
        key={`${result.compound}-${trackTemp}-${rainChance}`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] uppercase tracking-wider text-mist">
            Recommended compound
          </span>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded-full border"
            style={{ borderColor: result.color, color: result.color }}
          >
            {result.pitWindow}
          </span>
        </div>
        <h4 className="font-display text-xl font-semibold text-paper flex items-center gap-2">
          <span
            className="h-3.5 w-3.5 rounded-full inline-block"
            style={{ backgroundColor: result.color }}
          />
          {result.compound}
        </h4>
        <p className="text-sm text-turmeric mt-1 font-medium">{result.headline}</p>
        <p className="text-sm text-mist mt-1.5 leading-relaxed">{result.detail}</p>
      </div>

      <p className="text-[11px] text-mist leading-relaxed">
        This is a simplified, illustrative model for fans — not a telemetry tool.
        Real strategy also depends on car-specific degradation, traffic, and Safety
        Car timing that no simulator can predict in advance.
      </p>
    </div>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  unit,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (v: number) => void;
  hint?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1.5">
        <label className="text-sm font-medium text-paper">{label}</label>
        <span className="font-mono text-sm text-turmeric">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-turmeric focus-ring"
      />
      {hint && <p className="text-[11px] text-mist mt-1">{hint}</p>}
    </div>
  );
}
