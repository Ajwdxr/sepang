"use client";
import { useEffect, useRef, useState } from "react";

type Prediction = {
  p1: string;
  p2: string;
  p3: string;
  fastestLap: string;
  rain: "Dry" | "Wet" | "Mixed";
  safetyCar: boolean;
  name: string;
};

const STORAGE_KEY = "sepang-weekend-prediction";

const empty: Prediction = {
  p1: "",
  p2: "",
  p3: "",
  fastestLap: "",
  rain: "Dry",
  safetyCar: false,
  name: "",
};

export default function Predict() {
  const [form, setForm] = useState<Prediction>(empty);
  const [saved, setSaved] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setForm(JSON.parse(raw));
        setSaved(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const update = <K extends keyof Prediction>(key: K, value: Prediction[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  };

  const canSave = form.p1.trim() && form.p2.trim() && form.p3.trim() && form.name.trim();

  const save = () => {
    if (!canSave) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    setSaved(true);
  };

  const share = async () => {
    const text = `My Sepang GP prediction 🏁\n${form.name}'s podium:\n🥇 ${form.p1}\n🥈 ${form.p2}\n🥉 ${form.p3}\nFastest lap: ${form.fastestLap || "—"}\nConditions: ${form.rain}${form.safetyCar ? " · Safety Car called" : ""}\n#SepangWeekend`;
    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch {
        // fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      alert("Prediction copied — paste it anywhere to share.");
    } catch {
      alert(text);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-xl border border-white/10 bg-ink-2 p-4 flex flex-col gap-4">
        <Field label="Your name / handle">
          <input
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="e.g. Ajwad"
            className="input"
          />
        </Field>
        <div className="grid grid-cols-1 gap-3">
          <Field label="🥇 P1 pick">
            <input
              value={form.p1}
              onChange={(e) => update("p1", e.target.value)}
              placeholder="Driver name"
              className="input"
            />
          </Field>
          <Field label="🥈 P2 pick">
            <input
              value={form.p2}
              onChange={(e) => update("p2", e.target.value)}
              placeholder="Driver name"
              className="input"
            />
          </Field>
          <Field label="🥉 P3 pick">
            <input
              value={form.p3}
              onChange={(e) => update("p3", e.target.value)}
              placeholder="Driver name"
              className="input"
            />
          </Field>
          <Field label="Fastest lap">
            <input
              value={form.fastestLap}
              onChange={(e) => update("fastestLap", e.target.value)}
              placeholder="Driver name"
              className="input"
            />
          </Field>
        </div>
        <Field label="Race conditions">
          <div className="flex gap-2">
            {(["Dry", "Mixed", "Wet"] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => update("rain", opt)}
                className={`focus-ring flex-1 text-sm py-2 rounded-lg border transition-colors ${
                  form.rain === opt
                    ? "bg-turmeric text-ink border-turmeric font-semibold"
                    : "border-white/15 text-mist"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </Field>
        <label className="flex items-center gap-2 text-sm text-paper">
          <input
            type="checkbox"
            checked={form.safetyCar}
            onChange={(e) => update("safetyCar", e.target.checked)}
            className="accent-turmeric h-4 w-4"
          />
          I think a Safety Car gets called
        </label>

        <button
          onClick={save}
          disabled={!canSave}
          className="focus-ring mt-1 py-2.5 rounded-lg bg-monsoon-light text-paper font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {saved ? "Saved ✓" : "Save my prediction"}
        </button>
      </div>

      {saved && (
        <div
          ref={cardRef}
          className="rounded-xl p-5 bg-gradient-to-br from-monsoon to-ink-2 border border-white/10 animate-rise"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-paper/70">
              Sepang Weekend · Fan Prediction
            </span>
            <span className="text-[10px] font-mono text-turmeric">2–4 OCT</span>
          </div>
          <p className="text-sm text-paper/80 mb-3">{form.name}&rsquo;s podium call</p>
          <ol className="flex flex-col gap-1.5 mb-3">
            <li className="text-paper font-display font-semibold">🥇 {form.p1}</li>
            <li className="text-paper/90">🥈 {form.p2}</li>
            <li className="text-paper/80">🥉 {form.p3}</li>
          </ol>
          <div className="flex flex-wrap gap-2 text-xs text-paper/70">
            {form.fastestLap && (
              <span className="px-2 py-1 rounded-full bg-black/20">
                Fastest lap: {form.fastestLap}
              </span>
            )}
            <span className="px-2 py-1 rounded-full bg-black/20">{form.rain} race</span>
            {form.safetyCar && (
              <span className="px-2 py-1 rounded-full bg-black/20">Safety Car called</span>
            )}
          </div>
          <button
            onClick={share}
            className="focus-ring mt-4 w-full py-2.5 rounded-lg border border-turmeric text-turmeric font-semibold"
          >
            Share prediction
          </button>
        </div>
      )}

      <p className="text-[11px] text-mist leading-relaxed">
        Predictions are stored only on this device, purely for fun — this isn&rsquo;t
        a betting product and has no connection to Formula 1 or the circuit.
      </p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs uppercase tracking-wider text-mist">{label}</label>
      {children}
    </div>
  );
}
