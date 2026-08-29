# Sepang Weekend — Race Companion

An unofficial fan companion built for Formula 1's return to Sepang
International Circuit (2–4 October 2026). Mobile-first, single clear
flow across five tabs:

- **Overview** — countdown to lights-out, quick facts, and a jump-off
  point to every other section.
- **Circuit** — a tappable, stylised map of Sepang's 15 corners, each
  tagged as an overtaking, technical, or flow section.
- **Strategy Lab** — set track temperature, rain probability, and race
  distance; get a plain-language tyre-compound and pit-window call.
- **Predict** — pick a podium, save it (stored on-device only), and
  share a generated prediction card.
- **Learn** — a six-question crash course on F1 basics using Sepang's
  own history, plus a short timeline from 1999 to the 2026 return.

No official F1, FIA, or Sepang branding, logos, or trademarked assets
are used — all visuals are original.

## Run locally

```bash
npm install
npm run dev
```

## Deploy (fastest path: Vercel)

1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new, import the repo, keep all defaults
   (Next.js is auto-detected), and click **Deploy**.
3. Vercel gives you a public `*.vercel.app` URL in about a minute.

No environment variables or backend are required — everything runs
client-side.
