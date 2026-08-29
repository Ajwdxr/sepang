"use client";
import { useState } from "react";
import StartLights from "@/components/StartLights";
import Countdown from "@/components/Countdown";
import CircuitMap from "@/components/CircuitMap";
import StrategyLab from "@/components/StrategyLab";
import Predict from "@/components/Predict";
import Learn from "@/components/Learn";
import { RACE, CIRCUIT } from "@/lib/data";

type Tab = "overview" | "circuit" | "strategy" | "predict" | "learn";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "🏁" },
  { id: "circuit", label: "Circuit", icon: "🛣️" },
  { id: "strategy", label: "Strategy", icon: "🌦️" },
  { id: "predict", label: "Predict", icon: "🏆" },
  { id: "learn", label: "Learn", icon: "📘" },
];

export default function Home() {
  const [tab, setTab] = useState<Tab>("overview");

  return (
    <main className="min-h-dvh flex flex-col bg-ink bg-grid-fade">
      <header className="sticky top-0 z-20 backdrop-blur bg-ink/85 border-b border-white/10">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-hibiscus" />
            <span className="text-xs font-mono uppercase tracking-widest text-mist">
              Sepang Weekend
            </span>
          </div>
          <span className="text-[10px] font-mono text-turmeric">{RACE.dates}</span>
        </div>
      </header>

      <div className="flex-1 max-w-xl mx-auto w-full px-4 pb-28 pt-5">
        {tab === "overview" && <Overview onNavigate={setTab} />}
        {tab === "circuit" && (
          <Section title="Circuit guide" eyebrow="15 corners, one lap">
            <CircuitMap />
          </Section>
        )}
        {tab === "strategy" && (
          <Section title="Strategy lab" eyebrow="Weather → tyre → pit window">
            <StrategyLab />
          </Section>
        )}
        {tab === "predict" && (
          <Section title="Fan predictions" eyebrow="Call your podium">
            <Predict />
          </Section>
        )}
        {tab === "learn" && (
          <Section title="Learn Sepang" eyebrow="Basics, in local context">
            <Learn />
          </Section>
        )}
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-20 bg-ink-2/95 backdrop-blur border-t border-white/10">
        <div className="max-w-xl mx-auto grid grid-cols-5">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`focus-ring flex flex-col items-center gap-0.5 py-2.5 text-[11px] transition-colors ${
                tab === t.id ? "text-turmeric" : "text-mist"
              }`}
            >
              <span className="text-base leading-none">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
      </nav>
    </main>
  );
}

function Overview({ onNavigate }: { onNavigate: (t: Tab) => void }) {
  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col items-center text-center gap-4 pt-2 pb-1">
        <StartLights />
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-monsoon-light mb-1.5">
            Unofficial fan companion
          </p>
          <h1 className="font-display text-3xl font-bold text-paper leading-tight">
            Formula 1 returns
            <br />
            to Sepang
          </h1>
          <p className="text-sm text-mist mt-2 max-w-sm">
            {RACE.officialName} · {RACE.venue}
          </p>
        </div>
        <Countdown />
      </section>

      <div className="grid grid-cols-3 gap-2">
        <Stat label="Length" value={CIRCUIT.length} />
        <Stat label="Corners" value="15" />
        <Stat label="Lap record" value="1:34.080" />
      </div>

      <div className="rounded-xl border border-white/10 bg-ink-2 p-4">
        <p className="text-xs uppercase tracking-wider text-mist mb-2">Why this weekend matters</p>
        <p className="text-sm text-paper/90 leading-relaxed">
          Sepang hosted the Malaysian Grand Prix from 1999 to 2017 and built a
          reputation as one of Hermann Tilke&rsquo;s best designs — wide, fast,
          and famous for storms that flip a race in ten minutes. Nine years
          later, F1 is back for a round of the championship contracted to
          Bahrain.
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        <NavCard
          onClick={() => onNavigate("circuit")}
          emoji="🛣️"
          title="Walk the circuit"
          desc="15 corners, tagged by what actually happens there."
        />
        <NavCard
          onClick={() => onNavigate("strategy")}
          emoji="🌦️"
          title="Run the strategy lab"
          desc="Set temperature and rain chance, get a tyre call."
        />
        <NavCard
          onClick={() => onNavigate("predict")}
          emoji="🏆"
          title="Call your podium"
          desc="Save a prediction and share it with friends."
        />
        <NavCard
          onClick={() => onNavigate("learn")}
          emoji="📘"
          title="New to F1?"
          desc="A six-question crash course, plus Sepang's history."
        />
      </div>

      <p className="text-[11px] text-mist text-center leading-relaxed pt-1">
        Fan-made project, not affiliated with Formula 1, FIA, or Sepang
        International Circuit. Session times are planning estimates —
        confirm against official sources.
      </p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-ink-2 py-2.5 text-center">
      <div className="font-mono text-sm font-semibold text-turmeric">{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-mist mt-0.5">{label}</div>
    </div>
  );
}

function NavCard({
  onClick,
  emoji,
  title,
  desc,
}: {
  onClick: () => void;
  emoji: string;
  title: string;
  desc: string;
}) {
  return (
    <button
      onClick={onClick}
      className="focus-ring flex items-center gap-3 rounded-xl border border-white/10 bg-ink-2 p-3.5 text-left hover:border-turmeric/50 transition-colors"
    >
      <span className="text-2xl">{emoji}</span>
      <span className="flex-1">
        <span className="block font-display font-semibold text-paper text-sm">
          {title}
        </span>
        <span className="block text-xs text-mist mt-0.5">{desc}</span>
      </span>
      <span className="text-mist">→</span>
    </button>
  );
}

function Section({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-monsoon-light mb-1">
          {eyebrow}
        </p>
        <h2 className="font-display text-2xl font-bold text-paper">{title}</h2>
      </div>
      {children}
    </div>
  );
}
