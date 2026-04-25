# Breaking Encyclopedia

A semantic, visual encyclopedia of breaking culture with real-time move-passing graph mechanics.

## Architecture

```
Gleam/Lustre Frontend  ←──HTTP──→  Ruby on Rails API  ←──SQLite──→  Data
     │                                    │
     │                                    ├── CORS-enabled REST JSON
     │                                    ├── Full CRUD + search
     │                                    └── Timeline filtering
     │
     ├── IBM Carbon Design System (no shadows, clean lines)
     ├── IBM Plex Sans + Mono typography
     └── Chrome DevTools MCP integration
```

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Gleam + Lustre v5 | Type-safe ELM Architecture, compiles to JS |
| **Backend API** | Ruby on Rails 8.1 | RESTful JSON API, SQLite DB |
| **Real-time DB** | SpacetimeDB 2.1 | WebSocket subscriptions, reducers (optional) |
| **Design System** | IBM Carbon Design System | Flat hierarchy, high-contrast utility |
| **DevTools** | Chrome DevTools MCP | DOM inspection, console, network, performance |

## Quick Start

### Prerequisites
- Ruby 3.3+ with Rails 8.1
- Gleam 1.0+ (`brew install gleam`)
- Bun or Node.js for Vite

### 1. Set up Rails API

```bash
cd breaking-encyclopedia-rails
export PATH="/opt/homebrew/opt/ruby/bin:/opt/homebrew/lib/ruby/gems/4.0.0/bin:$PATH"
bundle install
rails db:create db:migrate db:seed
rails server -p 3001
```

### 2. Build & serve Gleam frontend (with Vite proxy)

In a new terminal from the **project root**:

```bash
# One-shot: builds Gleam, starts Rails + Vite with concurrent logging
bun run dev
```

Or manually:

```bash
# Terminal A: Rails (if not already running)
cd breaking-encyclopedia-rails
export PATH="/opt/homebrew/opt/ruby/bin:/opt/homebrew/lib/ruby/gems/4.0.0/bin:$PATH"
rails server -p 3001

# Terminal B: Gleam build + Vite (from project root)
bun run build:gleam
bun run dev:vite
```

Open **http://localhost:5173**

Vite proxies `/api/*` to Rails on `localhost:3001`, so the Gleam frontend fetches data seamlessly.

### 3. Standalone Gleam (no backend)

If Rails is not running, the Gleam frontend automatically falls back to static seed data after a brief loading attempt.

```bash
cd breaking-encyclopedia-gleam/breaking_gleam
gleam build --target javascript
python3 -m http.server 8080
```

Open **http://localhost:8080**

## Design System — IBM Carbon

This project uses a custom Carbon-inspired theme:
- **No shadows** — flat hierarchy with 1px borders
- **IBM Plex Sans** for UI text, **IBM Plex Mono** for labels and data
- **Gray 100 / Gray 10** dual-theme palette
- **Blue 60 (#0f62fe)** as primary accent
- **0px border-radius** for utilitarian clarity
- High contrast, accessible color combinations

## Chrome DevTools MCP

The project includes `.mcp.json` for Chrome DevTools MCP integration. This allows the agent to:
- Inspect the live DOM
- Capture screenshots for visual regression
- Monitor network requests to the Rails API
- Read console logs for errors
- Profile performance (Core Web Vitals)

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

## The "Move Passing" Game Theory

The core concept is modeled in the `connections` table:
- `from_handle` → `to_handle`
- `move_name` + `event_name` + `year`
- `connection_type`: `learned_from`, `inspired_by`, `battled`, `teaches`, `invented`
- `strength`: 1–10

When you use the **"Simulate Cultural Transmission"** button in a dancer's modal, it creates a graph edge that persists in the Rails database.

## Integration Notes

### Gleam → Rails Bridge
The Gleam frontend uses JavaScript FFI (`fetch_ffi.mjs`) to call the browser's `fetch` API. On init, it fires 4 parallel requests to:
- `/api/dancers`
- `/api/moves`
- `/api/events`
- `/api/connections`

Responses are decoded using `gleam/dynamic/decode` into typed Gleam records. If any request fails, the app gracefully falls back to compiled-in seed data.

### Gleam → SpacetimeDB
SpacetimeDB doesn't have a Gleam SDK. To integrate:
1. **JavaScript FFI**: Bridge from Gleam → JS → SpacetimeDB TypeScript client
2. **HTTP API**: Use SpacetimeDB's HTTP endpoints (if available in your version)

## Next Steps

- [ ] YouTube embed integration (video IDs already in schema)
- [ ] Era-compatibility gates for move passing
- [ ] Style authenticity scoring
- [ ] Hypertime / time-travel timeline animation
- [ ] Semantic NLP search (embeddings)
- [ ] Channel collections UI (are.na-style drag-and-drop)
- [ ] Chrome DevTools MCP automated visual regression tests
