# Breaking Encyclopedia

A semantic, visual database for breaking (breakdance) culture — tracking dancers, moves, events, and the cultural transmission graph that connects them.

Built with **Gleam/Lustre** (type-safe frontend compiling to JS) and **Ruby on Rails 8.1** (REST API with SQLite), unified in a single monorepo with Vite as the dev bridge.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  Browser                                                     │
│                                                              │
│  index.html                                                  │
│    └─ Gleam/Lustre App (compiles to JS)                     │
│         ├─ Elm Architecture: Model → Update → View           │
│         ├─ api.gleam → fetch_ffi.mjs → browser fetch()      │
│         └─ Graceful fallback to static seed data             │
│                                                              │
│  Vite dev server (:5173)                                    │
│    └─ /api/* ──proxy──→ Rails (:3001)                       │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP JSON
┌──────────────────────▼──────────────────────────────────────┐
│  Ruby on Rails 8.1 (:3001)                                  │
│    ├─ /api/dancers      GET, POST                            │
│    ├─ /api/moves        GET, POST                            │
│    ├─ /api/events       GET, POST                            │
│    ├─ /api/connections  GET, POST                            │
│    ├─ /api/search       GET                                  │
│    └─ SQLite (development)                                   │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│  SpacetimeDB (future — not yet wired)                        │
│    Server module defined but no client connection exists      │
│    Intended for real-time WebSocket subscriptions            │
└──────────────────────────────────────────────────────────────┘
```

## What Works

| Path | Status |
|------|--------|
| Gleam frontend boots and renders | Working |
| Gleam → Rails API (GET /api/dancers, moves, events, connections) | Working |
| Vite proxy `/api/*` → `localhost:3001` | Working |
| JSON field-name alignment (Gleam decoders ↔ Rails serializers) | Working |
| CORS (allow-all origins) | Working |
| Graceful fallback to static seed data when Rails is down | Working |
| Dark/light theme toggle | Working |
| Grid, Timeline, Channel views | Working |
| Search, nationality, category filters | Working |
| Dancer modal with lineage connections | Working |
| "Pass a Move" game theory UI | **Local only** — not persisted to Rails |
| SpacetimeDB real-time layer | **Not connected** — server module exists, no client |

## What Doesn't Work Yet

- **"Pass a Move" persistence**: The `UserPassedMove` message creates a connection locally in the Gleam model but never POSTs to `POST /api/connections`. Data is lost on reload.
- **Channel data from API**: `decode_channels()` is a stub returning `Ok([])`. Channels only exist as hardcoded static data in `data.gleam`. Rails has no `/api/channels` endpoint.
- **Search endpoint**: Rails exposes `GET /api/search` but the Gleam frontend filters everything client-side.
- **Lineage endpoint**: `GET /api/dancers/:id/lineage` exists in Rails but Gleam never calls it.
- **SpacetimeDB**: The server module at `breaking-encyclopedia/spacetimedb/` defines the same data model with channels and search reducers, but has zero integration with either the Gleam frontend or the Rails backend. No WebSocket, no REST bridge, no generated client bindings.

## Data Model

Four core entities plus a connection graph:

```
Dancer                          Move
├── handle (PK)                 ├── name (PK)
├── nationality                 ├── category (power|style|toprock|footwork|freeze|transition)
├── era_start / era_end         ├── inventor_handle
├── crew                        ├── year_invented
├── is_legend                   ├── description
└── bio                         ├── youtube_video_id
                                ├── difficulty (1-10)
Event                           └── youtube_start_sec / youtube_end_sec
├── name (PK)
├── year
├── location                    Connection
├── event_type (bc_one|boty|    ├── from_handle
│   ibe|freestyle_session|jam)  ├── to_handle
├── winner_handle               ├── move_name
├── youtube_playlist_id         ├── event_name
└── description                 ├── year
                                ├── connection_type
Connection types:                    (learned_from|inspired_by|battled|teaches|invented)
                                └── strength (1-10)
```

### Seed Data

Pre-loaded with Red Bull BC One World Champions (2015-2023), foundational breaking moves, historic events, and cultural transmission edges.

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Gleam 1.0+ / Lustre v5 | Type-safe ELM Architecture, compiles to JS |
| **Backend API** | Ruby on Rails 8.1 | RESTful JSON API, SQLite |
| **Build Bridge** | Vite 6 | Dev server with proxy, hot reload |
| **Design System** | IBM Carbon | Flat hierarchy, no shadows, high-contrast |
| **Typography** | IBM Plex Sans + Mono | Via Google Fonts |
| **Real-time (future)** | SpacetimeDB 2.1 | WebSocket subscriptions (not yet wired) |
| **DevTools** | Chrome DevTools MCP | DOM inspection, screenshots, network |

## Monorepo Layout

```
breaking-game-ui-database/
├── index.html                    # Entry point — loads Gleam app
├── package.json                  # Bun scripts: dev, build, build:gleam
├── vite.config.js                # Dev proxy /api → :3001
├── vercel.json                   # Deployment config
├── .mcp.json                     # Chrome DevTools MCP
│
├── breaking-encyclopedia-gleam/  # Gleam/Lustre frontend
│   └── breaking_gleam/
│       ├── src/
│       │   ├── app.gleam         # Main app: init, update, view
│       │   ├── api.gleam         # HTTP bridge (FFI to fetch)
│       │   ├── decode.gleam      # JSON decoders for Rails responses
│       │   ├── types.gleam       # Type definitions (Dancer, Move, Event, etc.)
│       │   ├── data.gleam         # Static seed data (fallback)
│       │   └── fetch_ffi.mjs     # JavaScript FFI for browser fetch()
│       ├── priv/static/styles.css # Carbon Design System CSS
│       ├── build/                # Compiled JS output (tracked in git)
│       └── gleam.toml            # Gleam project config
│
├── breaking-encyclopedia-rails/  # Rails 8.1 API backend
│   ├── app/
│   │   ├── controllers/api/     # Dancers, Moves, Events, Connections, Search
│   │   └── models/              # Dancer, Move, Event, Connection
│   ├── config/
│   │   ├── routes.rb            # API namespace with CRUD routes
│   │   ├── initializers/cors.rb # Rack::CORS allow-all
│   │   └── database.yml         # SQLite
│   ├── db/
│   │   ├── migrate/             # Schema migrations
│   │   ├── schema.rb            # Current schema
│   │   └── seeds.rb             # BC One champion seed data
│   └── Gemfile                  # Rails 8.1, sqlite3, rack-cors
│
└── breaking-encyclopedia/       # SpacetimeDB (not yet wired)
    ├── client/                  # React client (unused)
    └── spacetimedb/             # Server module (unused)
```

## Quick Start

### Prerequisites

- **Ruby 3.3+** with Rails 8.1 (`gem install rails`)
- **Gleam 1.0+** (`brew install gleam`)
- **Bun** or Node.js for Vite
- **SQLite3** (ships with macOS)

### 1. One-command dev (recommended)

From the project root:

```bash
# Install JS dependencies
bun install

# Set up the Rails database (first time only)
bun run db:setup

# Build Gleam, then start Rails + Vite concurrently
bun run dev
```

This runs `gleam build --target javascript` once, then starts Rails on `:3001` and Vite on `:5173` with concurrent logging. Open **http://localhost:5173**.

### 2. Manual startup

```bash
# Terminal A: Rails
cd breaking-encyclopedia-rails
export PATH="/opt/homebrew/opt/ruby/bin:/opt/homebrew/lib/ruby/gems/4.0.0/bin:$PATH"
bundle install
rails db:create db:migrate db:seed
rails server -p 3001

# Terminal B: Gleam + Vite (from project root)
bun run build:gleam
bun run dev:vite
```

### 3. Standalone Gleam (no backend)

If Rails isn't running, the frontend falls back to compiled-in seed data:

```bash
cd breaking-encyclopedia-gleam/breaking_gleam
gleam build --target javascript
python3 -m http.server 8080
```

Open **http://localhost:8080**

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dancers` | List all dancers (filter: `q`, `nationality`) |
| GET | `/api/dancers/:handle` | Show dancer with incoming/outgoing connections |
| POST | `/api/dancers` | Create a dancer |
| GET | `/api/moves` | List all moves (filter: `q`, `category`) |
| GET | `/api/moves/:name` | Show a single move |
| POST | `/api/moves` | Create a move |
| GET | `/api/events` | List all events (filter: `q`, `year_start`, `year_end`) |
| GET | `/api/events/:name` | Show a single event |
| POST | `/api/events` | Create an event |
| GET | `/api/connections` | List connections (filter: `from_handle`, `to_handle`, `move_name`) |
| POST | `/api/connections` | Create a connection |
| GET | `/api/search?q=` | Full-text search across all entities |

## Frontend Architecture (Elm Architecture)

The Gleam/Lustre app follows the classic Elm Architecture pattern:

```
init() → Model + Effects
         │
         ├── api.fetch_json("/api/dancers", ...)  ──→  ApiDancersLoaded
         ├── api.fetch_json("/api/moves", ...)     ──→  ApiMovesLoaded
         ├── api.fetch_json("/api/events", ...)     ──→  ApiEventsLoaded
         └── api.fetch_json("/api/connections", ..) ──→  ApiConnectionsLoaded
                                                        │
update(Model, Msg) → Model + Effects                    │
  ├── UserClickedTheme ─────────────────────── theme   │
  ├── UserClickedView ──────────────────────── view     │
  ├── UserTypedSearch ──────────────────────── query    │
  ├── UserClickedDancer ────────────────────── modal    │
  ├── UserPassedMove ───────────────────────── local    │
  ├── ApiXxxLoaded ──────────────────────────── data ←──┘
  └── ApiLoadFailed ─────────────────── fallback
```

**Key design decisions:**
- `fetch_ffi.mjs` is the only JavaScript file — a thin wrapper around `window.fetch()`
- Gleam's `decode.gleam` maps Rails JSON field names to typed Gleam records
- If any API call fails, the entire app falls back to `data.gleam` static data (no partial states)
- Channels are hardcoded in `data.gleam` — `decode_channels()` returns `Ok([])`

## Design System — IBM Carbon

Custom Carbon-inspired theme with no shadows and utilitarian clarity:

- **No shadows** — flat hierarchy with 1px borders
- **IBM Plex Sans** for UI text, **IBM Plex Mono** for labels and data
- **Gray 100/10** dual-theme palette with light/dark toggle
- **Blue 60 (#0f62fe)** as primary accent
- **0px border-radius** for the entire interface
- CSS custom properties for all colors, spacing, and typography
- Fluid type scale (`clamp()`-based)

## Game Theory — "Pass a Move"

The core mechanic models how breaking culture transmits moves between dancers via directed graph edges:

```
Hong 10 ──inspired_by──→ Phil Wizard    (Airflare, 2022, strength 8)
Victor  ──learned_from──→ Issei          (Windmill, 2016, strength 7)
Menno   ──inspired_by──→ Wing           (Thread, 2008, strength 9)
```

Each connection has:
- **from_handle** → **to_handle**: who passed to whom
- **move_name**: the move being transmitted
- **connection_type**: `learned_from`, `inspired_by`, `battled`, `teaches`, `invented`
- **strength**: 1–10 confidence score

Currently, the "Simulate Cultural Transmission" button creates connections locally in the Gleam model but does not persist them to the Rails backend.

## Chrome DevTools MCP

The `.mcp.json` enables agent-driven browser inspection:

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["@anthropic/chrome-devtools-mcp@latest"]
    }
  }
}
```

Capabilities: DOM inspection, screenshot capture, network request monitoring, console log reading, performance profiling.

## Deployment

### Vercel (current)

The project is configured for Vercel deployment via `vercel.json`. The Vite build outputs to `dist/`.

### Production considerations

Currently Vite serves the Gleam build from `breaking-encyclopedia-gleam/breaking_gleam/build/dev/javascript/` — this is a development path. For production, you'd want Rails to serve the compiled Gleam JS as static assets, or use a CDN.

## Roadmap

- [ ] Persist "Pass a Move" via `POST /api/connections`
- [ ] Add `/api/channels` endpoint and wire `decode_channels()` to real data
- [ ] Wire SpacetimeDB for real-time WebSocket subscriptions
- [ ] YouTube embed integration (video IDs already in schema)
- [ ] Era-compatibility gates for move passing
- [ ] Style authenticity scoring
- [ ] Hypertime / time-travel timeline animation
- [ ] Semantic NLP search (embeddings)
- [ ] Channel collections UI (are.na-style drag-and-drop)
- [ ] Chrome DevTools MCP automated visual regression tests
- [ ] Production build pipeline (Rails serves compiled Gleam assets)

## License

Apache-2.0