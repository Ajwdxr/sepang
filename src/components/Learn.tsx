"use client";
import { useState } from "react";
import { QUIZ, TIMELINE } from "@/lib/data";

export default function Learn() {
  const [mode, setMode] = useState<"quiz" | "timeline">("quiz");
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <TabButton active={mode === "quiz"} onClick={() => setMode("quiz")}>
          Crash-course quiz
        </TabButton>
        <TabButton active={mode === "timeline"} onClick={() => setMode("timeline")}>
          Sepang timeline
        </TabButton>
      </div>
      {mode === "quiz" ? <Quiz /> : <Timeline />}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`focus-ring flex-1 text-sm py-2 rounded-lg border transition-colors ${
        active
          ? "bg-turmeric text-ink border-turmeric font-semibold"
          : "border-white/15 text-mist"
      }`}
    >
      {children}
    </button>
  );
}

function Quiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUIZ[index];

  const choose = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= QUIZ.length) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="rounded-xl border border-white/10 bg-ink-2 p-6 text-center animate-rise">
        <p className="text-xs uppercase tracking-widest text-mist mb-2">Result</p>
        <p className="font-display text-3xl font-bold text-turmeric">
          {score} / {QUIZ.length}
        </p>
        <p className="text-sm text-mist mt-2">
          {score === QUIZ.length
            ? "Pit wall material. You know your Sepang."
            : score >= QUIZ.length / 2
            ? "Solid grasp of the basics — a few gaps left."
            : "Good starting point — read the timeline and try again."}
        </p>
        <button
          onClick={restart}
          className="focus-ring mt-4 px-4 py-2 rounded-lg border border-turmeric text-turmeric font-semibold"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-ink-2 p-4 animate-rise" key={q.id}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] uppercase tracking-wider text-mist">
          Question {index + 1} / {QUIZ.length}
        </span>
        <span className="font-mono text-xs text-turmeric">Score {score}</span>
      </div>
      <h4 className="font-display text-base font-semibold text-paper mb-3 leading-snug">
        {q.question}
      </h4>
      <div className="flex flex-col gap-2">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.answer;
          const isChosen = i === selected;
          let style = "border-white/15 text-paper";
          if (selected !== null) {
            if (isCorrect) style = "border-monsoon-light bg-monsoon-light/15 text-paper";
            else if (isChosen) style = "border-hibiscus bg-hibiscus/15 text-paper";
            else style = "border-white/10 text-mist";
          }
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              className={`focus-ring text-left text-sm px-3 py-2.5 rounded-lg border transition-colors ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className="mt-3 text-sm text-mist bg-black/20 rounded-lg p-3 leading-relaxed">
          {q.explain}
        </div>
      )}
      {selected !== null && (
        <button
          onClick={next}
          className="focus-ring mt-3 w-full py-2.5 rounded-lg bg-turmeric text-ink font-semibold"
        >
          {index + 1 >= QUIZ.length ? "See result" : "Next question"}
        </button>
      )}
    </div>
  );
}

function Timeline() {
  return (
    <div className="relative pl-5 flex flex-col gap-5 before:content-[''] before:absolute before:left-[7px] before:top-1 before:bottom-1 before:w-px before:bg-white/10">
      {TIMELINE.map((t) => (
        <div key={t.year} className="relative">
          <span className="absolute -left-5 top-1 h-3 w-3 rounded-full bg-turmeric border-2 border-ink" />
          <span className="font-mono text-xs text-turmeric">{t.year}</span>
          <h4 className="font-display text-base font-semibold text-paper mt-0.5">
            {t.title}
          </h4>
          <p className="text-sm text-mist mt-1 leading-relaxed">{t.body}</p>
        </div>
      ))}
    </div>
  );
}
