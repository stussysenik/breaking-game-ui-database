# Breaking Encyclopedia

A typed Gleam frontend and Rails API mapping how breaking moves pass between dancers.

**Reviewed 2026-11-27** · 2026-04-25 → 2026-05-29 · 5 commits

- **What it is** — Lustre app in Elm architecture over a Rails 8.1 JSON API with SQLite
- **Focus** — modelling cultural transmission as dancers, moves, events and directed connections
- **Learning outcome** — browse lineages by nationality, era and category, then inspect a dancer's influences
- **Innovation** — any failed API call falls back wholesale to typed seed data, so the UI never renders partial records
- **Build** — 34 days, 5 commits

## Screenshots / evidence

No captured visual surface — the browser screenshots in this repo are gitignored

## Run

```bash
bun install
bun run db:setup
bun run dev

# standalone Gleam, no backend
cd breaking-encyclopedia-gleam/breaking_gleam
gleam build --target javascript
python3 -m http.server 8080
```

## Details

- SpacetimeDB module exists without a client; "Pass a Move" edits stay local until POST wiring lands
- Vite proxies `/api/*` to Rails on `:3001`; compiled Gleam JS is tracked in git
