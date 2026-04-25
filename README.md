# Breaking Encyclopedia

A semantic, visual encyclopedia of breaking culture with real-time move-passing graph mechanics.

## Architecture

This project now has **three integrated backends** and **two frontend options**, giving you flexibility to choose your stack:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            FRONTEND OPTIONS                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│  Option A: Gleam/Lustre (ELM Architecture)                                  │
│  ├─ breaking-encyclopedia-gleam/                                             │
│  ├─ Pure functional reactive UI                                             │
│  ├─ Compiles to JavaScript                                                  │
│  └─ are.na-inspired block-grid layout system                                │
│                                                                              │
│  Option B: TypeScript/Vite + SpacetimeDB Client                            │
│  ├─ breaking-encyclopedia/client/                                           │
│  ├─ Real-time WebSocket sync to SpacetimeDB                                 │
│  └─ Reactive DOM updates                                                    │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      │ HTTP / WebSocket
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           BACKEND OPTIONS                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│  1. Ruby on Rails API (Primary)                                             │
│     ├─ breaking-encyclopedia-rails/                                         │
│     ├─ SQLite/PostgreSQL database                                           │
│     ├─ RESTful JSON API                                                     │
│     ├─ Full CRUD + search + timeline filtering                             │
│     └─ CORS-enabled for frontend integration                               │
│                                                                              │
│  2. SpacetimeDB (Real-time)                                                 │
│     ├─ breaking-encyclopedia/spacetimedb/                                   │
│     ├─ TypeScript module with reducers                                      │
│     ├─ Real-time subscription sync                                          │
│     └─ Graph edge storage for move transmission                             │
│                                                                              │
│  3. Gleam/Lustre (Client-side, static)                                      │
│     ├─ breaking-encyclopedia-gleam/                                         │
│     ├─ Self-contained with seed data                                        │
│     └─ No backend required for demo                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend (Option A)** | Gleam + Lustre v5 | ELM Architecture, type-safe UI |
| **Frontend (Option B)** | TypeScript + Vite | Real-time SpacetimeDB client |
| **Backend API** | Ruby on Rails 8.1 | RESTful API, SQLite DB |
| **Real-time DB** | SpacetimeDB 2.1 | WebSocket subscriptions, reducers |
| **Design System** | CSS Custom Properties | Fluid typography, responsive grids |

## Quick Start

### Option 1: Rails API + Gleam Frontend (Recommended)

Terminal 1 — Rails API:
```bash
cd breaking-encyclopedia-rails
export PATH="/opt/homebrew/opt/ruby/bin:/opt/homebrew/lib/ruby/gems/4.0.0/bin:$PATH"
rails server -p 3001
```

Terminal 2 — Gleam Frontend:
```bash
cd breaking-encyclopedia-gleam/breaking_gleam
gleam build --target javascript
python3 -m http.server 8080
```

Open **http://localhost:8080**

The Gleam frontend will fetch data from Rails API at `http://localhost:3001/api/*`.

### Option 2: SpacetimeDB + TypeScript Client

Terminal 1 — SpacetimeDB Server:
```bash
export PATH="$HOME/.local/bin:$PATH"
spacetime start
```

Terminal 2 — Publish Module:
```bash
cd breaking-encyclopedia/spacetimedb
npm run build
spacetime publish breaking-encyclopedia-v8toy --server local
```

Terminal 3 — Web Client:
```bash
cd breaking-encyclopedia/client
npm run dev
```

Open **http://localhost:5173**

### Option 3: Pure Gleam (No Backend)

```bash
cd breaking-encyclopedia-gleam/breaking_gleam
gleam build --target javascript
python3 -m http.server 8080
```

Open **http://localhost:8080**

This runs entirely client-side with seed data compiled into the app.

## Data Model

### Dancers (seeded with BC ONE legends)
- Menno, Phil Wizard, Victor, Lil Zoo, Hong 10, Shigekix, Ami, Logistx, Issei, Wing

### Moves (foundational)
- Windmill, Airflare, Headspin, 1990s, Flare, Thread, Footwork 6-step, Chair Freeze, Baby Freeze, Hollowback

### Events
- Red Bull BC One World Finals (2015–2023)
- Battle of the Year 1990

### Connections (game theory edges)
- `learned_from`, `inspired_by`, `battled`, `teaches`, `invented`
- Each has a `strength` score (1–10)

## API Endpoints (Rails)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/dancers` | GET | List dancers (filter by `q`, `nationality`) |
| `/api/dancers/:handle` | GET | Show dancer with lineage |
| `/api/dancers` | POST | Create dancer |
| `/api/moves` | GET | List moves (filter by `q`, `category`) |
| `/api/moves/:name` | GET | Show move |
| `/api/events` | GET | List events (filter by `q`, `year_start`, `year_end`) |
| `/api/events/:name` | GET | Show event |
| `/api/connections` | GET | List connections (filter by `from_handle`, `to_handle`) |
| `/api/connections` | POST | Create connection |
| `/api/search?q=` | GET | Search across all entities |

## Design System

The CSS uses:
- **Fluid typography** via `clamp()` (scales from 320px to 1920px viewport)
- **Fluid spacing** scale
- **CSS Grid** with responsive breakpoints
- **are.na-inspired** block cards with hover transforms
- **Dark mode** aesthetic with accent colors

## The "Move Passing" Game Theory

The core concept is modeled in the `connections` table:
- `from_handle` → `to_handle`
- `move_name` + `event_name` + `year`
- `connection_type`: `learned_from`, `inspired_by`, `battled`, `teaches`, `invented`
- `strength`: 1–10

When you use the **"Simulate Cultural Transmission"** button in a dancer's modal, it creates a graph edge that persists and syncs across clients.

## Integration Notes

### Connecting Gleam to Rails
The Gleam frontend currently uses static seed data. To connect it to the Rails API:
1. Add HTTP client capability via JavaScript FFI or fetch API bridge
2. Replace `data.dancers()` etc. with HTTP GET requests to `localhost:3001/api/*`
3. Add JSON decoding for the responses

### Connecting Gleam to SpacetimeDB
SpacetimeDB doesn't have a Gleam SDK. Options:
1. **JavaScript FFI**: Bridge from Gleam → JS → SpacetimeDB TypeScript client
2. **HTTP API**: Use SpacetimeDB's HTTP endpoints (if available in your version)
3. **Elixir bridge**: Gleam compiles to Erlang/BEAM, could theoretically use Erlang SpacetimeDB bindings (not currently available)

## Next Steps

- [ ] YouTube embed integration (video IDs already in schema)
- [ ] Era-compatibility gates for move passing
- [ ] Style authenticity scoring
- [ ] Hypertime / time-travel timeline animation
- [ ] Semantic NLP search (embeddings)
- [ ] Channel collections UI (are.na-style drag-and-drop)
