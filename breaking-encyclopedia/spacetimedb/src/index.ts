import { schema, table, t } from 'spacetimedb/server';

// ============================================================================
// Breaking Encyclopedia - SpacetimeDB Module
// A semantic, visual encyclopedia of breaking culture with real-time
// move-passing graph mechanics.
// ============================================================================

const spacetimedb = schema({
  // Core entity: A dancer (identity-protected)
  dancer: table(
    { public: true },
    {
      handle: t.string(),           // Public mononym: "Menno", "Phil"
      nationality: t.string(),      // "Netherlands", "Canada"
      era_start: t.u16(),           // Year they started
      era_end: t.u16(),             // 0 if still active
      crew: t.string(),             // Crew affiliation, comma-separated
      is_legend: t.bool(),          // Flag for foundational figures
      bio: t.string(),              // Short public bio
      created_at: t.u64(),          // Timestamp
    }
  ),

  // Core entity: A move (with YouTube footage reference)
  move: table(
    { public: true },
    {
      name: t.string(),             // "Windmill", "Airflare"
      category: t.string(),         // "power", "style", "toprock", "footwork", "freeze", "transition"
      inventor_handle: t.string(),  // FK to dancer.handle (can be "unknown")
      year_invented: t.u16(),
      description: t.string(),
      youtube_video_id: t.string(), // e.g. "dQw4w9WgXcQ"
      youtube_start_sec: t.u16(),   // Segment start
      youtube_end_sec: t.u16(),     // Segment end (0 = full video)
      difficulty: t.u8(),           // 1-10
      created_at: t.u64(),
    }
  ),

  // Core entity: A historic event (battle, competition, jam)
  event: table(
    { public: true },
    {
      name: t.string(),             // "Red Bull BC One World Final 2023"
      year: t.u16(),
      location: t.string(),
      event_type: t.string(),       // "bc_one", "boty", "ibe", "freestyle_session", "jam"
      winner_handle: t.string(),    // FK to dancer.handle
      youtube_playlist_id: t.string(),
      description: t.string(),
      created_at: t.u64(),
    }
  ),

  // Graph edge: Move transmission / cultural connection
  // This is the "game theory" core — how moves travel between dancers
  connection: table(
    { public: true },
    {
      from_handle: t.string(),      // Teacher / Innovator
      to_handle: t.string(),        // Learner / Successor
      move_name: t.string(),        // Which move was transmitted
      event_name: t.string(),       // Context: at what event
      year: t.u16(),
      connection_type: t.string(),  // "learned_from", "inspired_by", "battled", "teaches", "invented"
      strength: t.u8(),             // 1-10 how well they know it
      created_at: t.u64(),
    }
  ),

  // are.na-like collection channels
  channel: table(
    { public: true },
    {
      name: t.string(),
      description: t.string(),
      creator_identity: t.string(), // Anonymous or handle
      created_at: t.u64(),
    }
  ),

  // Items inside a channel
  channel_item: table(
    { public: true },
    {
      channel_name: t.string(),
      item_type: t.string(),        // "dancer", "move", "event", "connection"
      item_key: t.string(),         // handle or name or composite key
      added_by: t.string(),
      added_at: t.u64(),
    }
  ),

  // Search index helper (populated by reducers)
  search_token: table(
    { public: true },
    {
      token: t.string(),            // normalized lowercase word
      entity_type: t.string(),      // "dancer", "move", "event"
      entity_key: t.string(),       // handle or name
      field: t.string(),            // which field matched
    }
  ),
});

export default spacetimedb;

// ============================================================================
// Lifecycle Hooks
// ============================================================================

export const init = spacetimedb.init(_ctx => {
  seed_data(_ctx);
});

export const onConnect = spacetimedb.clientConnected(_ctx => {
  // Real-time presence could be tracked here
});

export const onDisconnect = spacetimedb.clientDisconnected(_ctx => {
});

// ============================================================================
// Reducers
// ============================================================================

export const add_dancer = spacetimedb.reducer(
  {
    handle: t.string(),
    nationality: t.string(),
    era_start: t.u16(),
    era_end: t.u16(),
    crew: t.string(),
    is_legend: t.bool(),
    bio: t.string(),
  },
  (ctx, args) => {
    const now = BigInt(Date.now());
    ctx.db.dancer.insert({
      ...args,
      created_at: now,
    });
    index_tokens(ctx, 'dancer', args.handle, [
      args.handle,
      args.nationality,
      args.crew,
      args.bio,
    ]);
  }
);

export const add_move = spacetimedb.reducer(
  {
    name: t.string(),
    category: t.string(),
    inventor_handle: t.string(),
    year_invented: t.u16(),
    description: t.string(),
    youtube_video_id: t.string(),
    youtube_start_sec: t.u16(),
    youtube_end_sec: t.u16(),
    difficulty: t.u8(),
  },
  (ctx, args) => {
    const now = BigInt(Date.now());
    ctx.db.move.insert({
      ...args,
      created_at: now,
    });
    index_tokens(ctx, 'move', args.name, [
      args.name,
      args.category,
      args.description,
      args.inventor_handle,
    ]);
  }
);

export const add_event = spacetimedb.reducer(
  {
    name: t.string(),
    year: t.u16(),
    location: t.string(),
    event_type: t.string(),
    winner_handle: t.string(),
    youtube_playlist_id: t.string(),
    description: t.string(),
  },
  (ctx, args) => {
    const now = BigInt(Date.now());
    ctx.db.event.insert({
      ...args,
      created_at: now,
    });
    index_tokens(ctx, 'event', args.name, [
      args.name,
      args.location,
      args.description,
      args.event_type,
    ]);
  }
);

export const add_connection = spacetimedb.reducer(
  {
    from_handle: t.string(),
    to_handle: t.string(),
    move_name: t.string(),
    event_name: t.string(),
    year: t.u16(),
    connection_type: t.string(),
    strength: t.u8(),
  },
  (ctx, args) => {
    const now = BigInt(Date.now());
    ctx.db.connection.insert({
      ...args,
      created_at: now,
    });
  }
);

export const create_channel = spacetimedb.reducer(
  {
    name: t.string(),
    description: t.string(),
    creator_identity: t.string(),
  },
  (ctx, args) => {
    const now = BigInt(Date.now());
    ctx.db.channel.insert({
      ...args,
      created_at: now,
    });
  }
);

export const add_to_channel = spacetimedb.reducer(
  {
    channel_name: t.string(),
    item_type: t.string(),
    item_key: t.string(),
    added_by: t.string(),
  },
  (ctx, args) => {
    const now = BigInt(Date.now());
    ctx.db.channel_item.insert({
      ...args,
      added_at: now,
    });
  }
);

// ============================================================================
// Search Reducers
// ============================================================================

export const search = spacetimedb.reducer(
  {
    query: t.string(),
    entity_type: t.string(), // "all", "dancer", "move", "event"
  },
  (ctx, { query, entity_type }) => {
    const normalized = query.toLowerCase().trim();
    const tokens = normalized.split(/\s+/).filter(t => t.length > 1);

    const results = {
      dancers: [] as any[],
      moves: [] as any[],
      events: [] as any[],
    };

    if (tokens.length === 0) {
      return results;
    }

    // Search by token index
    for (const token of tokens) {
      for (const st of ctx.db.search_token.iter()) {
        if (st.token.includes(token)) {
          if (entity_type === 'all' || entity_type === st.entity_type) {
            if (st.entity_type === 'dancer') {
              for (const d of ctx.db.dancer.iter()) {
                if (d.handle === st.entity_key && !results.dancers.find((x: any) => x.handle === d.handle)) {
                  results.dancers.push(d);
                }
              }
            } else if (st.entity_type === 'move') {
              for (const m of ctx.db.move.iter()) {
                if (m.name === st.entity_key && !results.moves.find((x: any) => x.name === m.name)) {
                  results.moves.push(m);
                }
              }
            } else if (st.entity_type === 'event') {
              for (const e of ctx.db.event.iter()) {
                if (e.name === st.entity_key && !results.events.find((x: any) => x.name === e.name)) {
                  results.events.push(e);
                }
              }
            }
          }
        }
      }
    }

    return results;
  }
);

export const get_dancer_lineage = spacetimedb.reducer(
  { handle: t.string() },
  (ctx, { handle }) => {
    const incoming = [] as any[]; // Who they learned from
    const outgoing = [] as any[]; // Who they taught

    for (const c of ctx.db.connection.iter()) {
      if (c.to_handle === handle) {
        incoming.push(c);
      }
      if (c.from_handle === handle) {
        outgoing.push(c);
      }
    }

    return { incoming, outgoing };
  }
);

export const get_timeline = spacetimedb.reducer(
  {
    year_start: t.u16(),
    year_end: t.u16(),
  },
  (ctx, { year_start, year_end }) => {
    const events = [] as any[];
    const moves = [] as any[];
    const connections = [] as any[];

    for (const e of ctx.db.event.iter()) {
      if (e.year >= year_start && e.year <= year_end) {
        events.push(e);
      }
    }

    for (const m of ctx.db.move.iter()) {
      if (m.year_invented >= year_start && m.year_invented <= year_end) {
        moves.push(m);
      }
    }

    for (const c of ctx.db.connection.iter()) {
      if (c.year >= year_start && c.year <= year_end) {
        connections.push(c);
      }
    }

    return { events, moves, connections };
  }
);

// ============================================================================
// Helpers
// ============================================================================

function index_tokens(
  ctx: any,
  entity_type: string,
  entity_key: string,
  fields: string[]
) {
  const seen = new Set<string>();
  for (const field of fields) {
    const words = field
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(w => w.length > 1);
    for (const word of words) {
      const key = `${word}:${entity_type}:${entity_key}`;
      if (!seen.has(key)) {
        seen.add(key);
        ctx.db.search_token.insert({
          token: word,
          entity_type,
          entity_key,
          field: '',
        });
      }
    }
  }
}

// ============================================================================
// Seed Data: Red Bull BC One Legends & Foundational Moves
// ============================================================================

function seed_data(ctx: any) {
  const now = BigInt(Date.now());

  // Only seed if empty
  let count = 0;
  for (const _ of ctx.db.dancer.iter()) { count++; }
  if (count > 0) return;

  const dancers = [
    { handle: 'Menno', nationality: 'Netherlands', era_start: 2000, era_end: 0, crew: 'Hustle Kidz, Red Bull BC One All Stars', is_legend: true, bio: 'Three-time Red Bull BC One World Champion. Known for signature style and control.' },
    { handle: 'Phil Wizard', nationality: 'Canada', era_start: 2010, era_end: 0, crew: 'Now or Never, 7 Commandoz', is_legend: true, bio: 'Red Bull BC One World Champion 2022. Known for intricate threads and freezes.' },
    { handle: 'Victor', nationality: 'USA', era_start: 1995, era_end: 0, crew: 'MF Kidz, Squadron', is_legend: true, bio: 'Red Bull BC One World Champion 2015. Power moves master with explosive energy.' },
    { handle: 'Lil Zoo', nationality: 'Morocco', era_start: 2004, era_end: 0, crew: 'Lil Zoo Energy, El Mouwahidin', is_legend: true, bio: 'Red Bull BC One World Champion 2019. Blends power and style with North African flavor.' },
    { handle: 'Hong 10', nationality: 'South Korea', era_start: 2000, era_end: 0, crew: 'Drifterz, 7 Commandoz', is_legend: true, bio: 'Two-time Red Bull BC One World Champion. Pioneer of modern power move combinations.' },
    { handle: 'Shigekix', nationality: 'Japan', era_start: 2012, era_end: 0, crew: 'Foundnation, Body Carnival', is_legend: false, bio: 'Olympic medalist. Known for speed and dynamic footwork.' },
    { handle: 'Ami', nationality: 'Japan', era_start: 2010, era_end: 0, crew: 'Good Foot', is_legend: true, bio: 'Red Bull BC One World Champion 2018 and 2023. Dominant female competitor.' },
    { handle: 'Logistx', nationality: 'USA', era_start: 2015, era_end: 0, crew: 'Underground Flow', is_legend: false, bio: 'Red Bull BC One World Champion 2021. Youngest champion at age 16.' },
    { handle: 'Issei', nationality: 'Japan', era_start: 2008, era_end: 0, crew: 'Foundnation', is_legend: true, bio: 'Red Bull BC One World Champion 2016. Master of power move flow and transitions.' },
    { handle: 'Wing', nationality: 'South Korea', era_start: 2002, era_end: 0, crew: 'Jinjo Crew, 7 Commandoz', is_legend: true, bio: 'Red Bull BC One World Champion 2008. Style master with impeccable musicality.' },
  ];

  for (const d of dancers) {
    ctx.db.dancer.insert({ ...d, created_at: now });
    index_tokens(ctx, 'dancer', d.handle, [d.handle, d.nationality, d.crew, d.bio]);
  }

  const moves = [
    { name: 'Windmill', category: 'power', inventor_handle: 'unknown', year_invented: 1983, description: 'Continuous rotational power move using back and shoulders as pivot.', youtube_video_id: '', youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 5 },
    { name: 'Airflare', category: 'power', inventor_handle: 'unknown', year_invented: 1994, description: 'Horizontal spinning power move with both hands leaving the ground.', youtube_video_id: '', youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 9 },
    { name: 'Headspin', category: 'power', inventor_handle: 'unknown', year_invented: 1980, description: 'Spinning on the head. One of the earliest power moves.', youtube_video_id: '', youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 4 },
    { name: '1990s', category: 'power', inventor_handle: 'unknown', year_invented: 1990, description: 'One-handed spin on the back, named after the year.', youtube_video_id: '', youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 7 },
    { name: 'Flare', category: 'power', inventor_handle: 'unknown', year_invented: 1984, description: 'Legs swing in a circular motion while hands support.', youtube_video_id: '', youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 6 },
    { name: 'Thread', category: 'style', inventor_handle: 'unknown', year_invented: 1995, description: 'Weaving limbs through each other to create knot-like patterns.', youtube_video_id: '', youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 5 },
    { name: 'Footwork 6-step', category: 'footwork', inventor_handle: 'unknown', year_invented: 1978, description: 'The foundational footwork pattern of breaking.', youtube_video_id: '', youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 2 },
    { name: 'Chair Freeze', category: 'freeze', inventor_handle: 'unknown', year_invented: 1982, description: 'Balancing on one hand with legs hooked around the arm.', youtube_video_id: '', youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 4 },
    { name: 'Baby Freeze', category: 'freeze', inventor_handle: 'unknown', year_invented: 1980, description: 'Basic freeze position, head and hands form a tripod.', youtube_video_id: '', youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 2 },
    { name: 'Hollowback', category: 'freeze', inventor_handle: 'unknown', year_invented: 1990, description: 'Inverted freeze with back arched and feet touching the ground.', youtube_video_id: '', youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 7 },
  ];

  for (const m of moves) {
    ctx.db.move.insert({ ...m, created_at: now });
    index_tokens(ctx, 'move', m.name, [m.name, m.category, m.description, m.inventor_handle]);
  }

  const events = [
    { name: 'Red Bull BC One World Final 2023', year: 2023, location: 'Paris, France', event_type: 'bc_one', winner_handle: 'Ami', youtube_playlist_id: '', description: 'Ami won her second title.' },
    { name: 'Red Bull BC One World Final 2022', year: 2022, location: 'New York, USA', event_type: 'bc_one', winner_handle: 'Phil Wizard', youtube_playlist_id: '', description: 'Phil Wizard claimed his first title.' },
    { name: 'Red Bull BC One World Final 2021', year: 2021, location: 'Moscow, Russia', event_type: 'bc_one', winner_handle: 'Logistx', youtube_playlist_id: '', description: 'Logistx became the youngest champion.' },
    { name: 'Red Bull BC One World Final 2019', year: 2019, location: 'Mumbai, India', event_type: 'bc_one', winner_handle: 'Lil Zoo', youtube_playlist_id: '', description: 'Lil Zoo brought Moroccan flavor to the top.' },
    { name: 'Red Bull BC One World Final 2018', year: 2018, location: 'Zurich, Switzerland', event_type: 'bc_one', winner_handle: 'Ami', youtube_playlist_id: '', description: 'Ami became the first female champion.' },
    { name: 'Red Bull BC One World Final 2016', year: 2016, location: 'Nagoya, Japan', event_type: 'bc_one', winner_handle: 'Issei', youtube_playlist_id: '', description: 'Issei dominated with power flow.' },
    { name: 'Red Bull BC One World Final 2015', year: 2015, location: 'Rome, Italy', event_type: 'bc_one', winner_handle: 'Victor', youtube_playlist_id: '', description: 'Victor finally claimed the title.' },
    { name: 'Battle of the Year 1990', year: 1990, location: 'Hanover, Germany', event_type: 'boty', winner_handle: 'unknown', youtube_playlist_id: '', description: 'The first major international breaking competition.' },
  ];

  for (const e of events) {
    ctx.db.event.insert({ ...e, created_at: now });
    index_tokens(ctx, 'event', e.name, [e.name, e.location, e.description, e.event_type]);
  }

  // Cultural connections (dummy game-theory edges)
  const connections = [
    { from_handle: 'Hong 10', to_handle: 'Phil Wizard', move_name: 'Airflare', event_name: 'Red Bull BC One World Final 2022', year: 2022, connection_type: 'inspired_by', strength: 8 },
    { from_handle: 'Victor', to_handle: 'Issei', move_name: 'Windmill', event_name: 'Red Bull BC One World Final 2016', year: 2016, connection_type: 'learned_from', strength: 7 },
    { from_handle: 'Menno', to_handle: 'Wing', move_name: 'Thread', event_name: 'Red Bull BC One World Final 2008', year: 2008, connection_type: 'inspired_by', strength: 9 },
    { from_handle: 'Lil Zoo', to_handle: 'Hong 10', move_name: '1990s', event_name: 'Red Bull BC One World Final 2019', year: 2019, connection_type: 'learned_from', strength: 8 },
    { from_handle: 'Shigekix', to_handle: 'Issei', move_name: 'Airflare', event_name: 'Red Bull BC One World Final 2023', year: 2023, connection_type: 'teaches', strength: 6 },
    { from_handle: 'Ami', to_handle: 'Logistx', move_name: 'Footwork 6-step', event_name: 'Red Bull BC One World Final 2021', year: 2021, connection_type: 'battled', strength: 10 },
  ];

  for (const c of connections) {
    ctx.db.connection.insert({ ...c, created_at: now });
  }
}
