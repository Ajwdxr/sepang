export const RACE = {
  officialName: "Formula 1 Gulf Air Bahrain Grand Prix in Malaysia",
  venue: "Sepang International Circuit, Selangor",
  dates: "2–4 October 2026",
  startISO: "2026-10-02T00:00:00+08:00",
  raceStartISO: "2026-10-04T15:00:00+08:00",
  note:
    "Sepang returns to the F1 calendar for the first time since 2017, hosting a round contracted to Bahrain. Schedule shown is a planning estimate — always confirm session times against the official Sepang International Circuit and Formula1.com pages before finalising travel.",
};

export const CIRCUIT = {
  length: "5.543 km",
  corners: "15 (10 right, 5 left)",
  drsZones: 2,
  lapRecord: "1:34.080 — Sebastian Vettel, Ferrari (2017)",
  direction: "Clockwise",
  opened: "1999, designed by Hermann Tilke",
  backStraight: "927 m back straight, feeding the Turn 15 hairpin",
};

export type Corner = {
  id: number;
  name: string;
  range: string;
  note: string;
  tag: "overtake" | "technical" | "flow";
};

export const CORNERS: Corner[] = [
  {
    id: 1,
    name: "Turn 1–2",
    range: "End of main straight",
    note:
      "The braking zone everyone talks about. Cars arrive near top speed and stand on the brakes into a long, wide double-apex right-hander — the single biggest passing zone on the lap.",
    tag: "overtake",
  },
  {
    id: 2,
    name: "Turn 4",
    range: "First sector",
    note:
      "A tightening right-hander after a short chute. Drivers who carried too much speed out of Turn 1 pay for it here — a common second look for a pass.",
    tag: "overtake",
  },
  {
    id: 3,
    name: "Turns 5–6 (\"The Loop\")",
    range: "Mid first sector",
    note:
      "A twisting, uphill-feeling combination that rewards a car balanced on entry. Cars lose visibility over the crest — this is where a raggedy lap gets punished.",
    tag: "technical",
  },
  {
    id: 4,
    name: "Turns 7–9",
    range: "Second sector",
    note:
      "A flowing right-left-right sequence where minimum-corner-speed matters more than outright downforce. This is a rhythm section, not a braking one.",
    tag: "flow",
  },
  {
    id: 5,
    name: "Turns 12–14",
    range: "Back section",
    note:
      "A long, high-speed sweeping run onto the back straight. Getting the exit right here is worth several tenths by the time cars reach Turn 15.",
    tag: "flow",
  },
  {
    id: 6,
    name: "Turn 15",
    range: "End of back straight",
    note:
      "The tight hairpin joining the two long straights. A late, committed brake here sets up the run down the pit straight — a classic last-lap passing spot.",
    tag: "overtake",
  },
];

export type TimelineEvent = {
  year: string;
  title: string;
  body: string;
};

export const TIMELINE: TimelineEvent[] = [
  {
    year: "1999",
    title: "Sepang opens",
    body:
      "The Malaysian Grand Prix debuts as round two of the season. Eddie Irvine wins for Ferrari at the very first attempt.",
  },
  {
    year: "2004",
    title: "The lap record that stood for years",
    body:
      "Juan Pablo Montoya sets a 1:34.223 in the Williams-BMW — a benchmark that would stand for the better part of a decade.",
  },
  {
    year: "2009",
    title: "The monsoon race",
    body:
      "A tropical storm floods the circuit mid-race. Officials red-flag the event after 32 of 56 laps and award half points — Jenson Button takes the win in the shortest championship race on record at the time.",
  },
  {
    year: "2017",
    title: "One last rain gamble",
    body:
      "In the final Malaysian Grand Prix, Daniel Ricciardo gambles on slick tyres before his rivals during a drying track and wins. Vettel's 1:34.080 becomes the circuit's standing F1 lap record the same weekend.",
  },
  {
    year: "2026",
    title: "The return",
    body:
      "Formula 1 comes back to Sepang for the first time in nine years, hosting a round of the championship contracted to Bahrain — 2–4 October.",
  },
];

export type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  answer: number;
  explain: string;
};

export const QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: "How many corners does the Sepang Grand Prix layout have?",
    options: ["12", "15", "18", "22"],
    answer: 1,
    explain: "15 corners — 10 right-handers and 5 left-handers — across 5.543 km.",
  },
  {
    id: 2,
    question: "Why do cars usually need more than one pit stop at Sepang?",
    options: [
      "The pit lane is very short",
      "The track surface is unusually abrasive, wearing tyres faster",
      "Refuelling is required by regulation",
      "The paddock is too small for one set of tyres",
    ],
    answer: 1,
    explain:
      "Sepang's track surface is more abrasive than most calendar venues, which historically pushed teams toward multi-stop strategies.",
  },
  {
    id: 3,
    question: "What made the 2009 Malaysian Grand Prix historic?",
    options: [
      "It was the first ever Malaysian Grand Prix",
      "It finished under a safety car",
      "A tropical storm forced the race to be stopped early, with half points awarded",
      "It was run entirely at night",
    ],
    answer: 2,
    explain:
      "A sudden monsoon flooded the track and the race was red-flagged after 32 of 56 laps — one of F1's most dramatic weather stories.",
  },
  {
    id: 4,
    question: "In tyre strategy, what does 'undercut' mean?",
    options: [
      "Pitting before your rival to gain lap time on fresh tyres before they stop",
      "Driving underneath another car on track",
      "Starting the race on a lower fuel load",
      "Using a softer compound than allowed",
    ],
    answer: 0,
    explain:
      "An undercut means stopping earlier than a rival — the fresh tyres are so much faster that you can leapfrog them once they eventually pit.",
  },
  {
    id: 5,
    question: "What is DRS and when can drivers use it?",
    options: [
      "A braking aid, usable anywhere on track",
      "A rear-wing flap drivers can open in designated zones when close enough to the car ahead",
      "A tyre-warming device used only in the pit lane",
      "An engine mode only available in qualifying",
    ],
    answer: 1,
    explain:
      "Drag Reduction System — a rear wing flap that opens in marked zones to reduce drag and aid overtaking, usable only within one second of the car ahead.",
  },
  {
    id: 6,
    question: "Sepang's tropical climate makes which weather pattern common on race day?",
    options: [
      "Snow in the hills nearby",
      "Sudden, localised afternoon thunderstorms",
      "Consistent light drizzle all day",
      "No rainfall is possible in Malaysia",
    ],
    answer: 1,
    explain:
      "Malaysia's equatorial climate produces fast-forming, highly localised storms — one part of the lap can be soaked while another stays dry.",
  },
];

export const TYRE_COMPOUNDS = ["Soft", "Medium", "Hard", "Intermediate", "Wet"] as const;
export type TyreCompound = (typeof TYRE_COMPOUNDS)[number];

export const DRIVERS_PLACEHOLDER = [
  "Car #1", "Car #4", "Car #11", "Car #16", "Car #44", "Car #55",
  "Car #63", "Car #77", "Car #81", "Car #23",
];
