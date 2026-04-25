# Breaking Encyclopedia

A semantic, visual encyclopedia of breaking culture built on **SpacetimeDB** with real-time move-passing graph mechanics.

## Architecture

```
SpacetimeDB Module (TypeScript)
  ├─ dancer          — Identity-protected profiles (handle, nationality, era, crew)
  ├─ move            — Moves with YouTube footage refs (category, inventor, year)
  ├─ event           — Historic battles & competitions (BC One, BOTY, etc.)
  ├─ connection      — Graph edges: how moves travel between dancers (the game theory core)
  ├─ channel         — are.na-like collections
  └─ search_token    — Inverted index for semantic search

Web Client (TypeScript + Vite)
  ├─ Grid view       — Filterable dancer cards by nationality
  ├─ Timeline view   — Year-slider for historic events (1970–2025)
  ├─ Dancer modal    — Bio, crew, move lineage (learned from / passed to)
  └─ Pass Move game  — Simulate cultural transmission between dancers
```

## Quick Start

### 1. Start SpacetimeDB Server

```bash
cd spacetimedb
export PATH="$HOME/.local/bin:$PATH"
spacetime start
```

### 2. Publish Module (if not already)

```bash
cd spacetimedb
npm run build
spacetime publish breaking-encyclopedia-v8toy --server local
```

### 3. Start Web Client

```bash
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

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

## Game Theory Concept

The "Pass Move" interaction lets you simulate how a move travels from one dancer to another:

1. Select a move from the global repertoire
2. Select a target dancer
3. The system creates a `connection` edge in the graph

Future iterations can add:
- **Era compatibility checks** (you can't teach a 1994 move in 1980)
- **Style authenticity gates** (power vs style vs footwork compatibility)
- **Cultural distance scoring** (nationality proximity, crew rivalry)
- **Time-travel / hypertime views** (see the graph evolve as you scrub the timeline)

## Semantic Search

The `search` reducer tokenizes dancer names, nationalities, crews, bios, move names, descriptions, and event metadata into a `search_token` table. Queries do substring matching across all indexed fields.

## YouTube Integration (Placeholder)

Each move and event stores `youtube_video_id` / `youtube_playlist_id`. The UI has a placeholder embed component ready for segment-linked footage.

## Notes

- **Identity protection**: Only public handles (`Menno`, `Phil`) are exposed. Real names are not stored.
- **Real-time**: All data syncs live via WebSocket. If two users open the app, they see move-passing updates instantly.
- **Open source ready**: SQLite-like file deployment for SpacetimeDB means anyone can clone and run locally.
