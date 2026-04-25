// ============================================================================
// Breaking Encyclopedia — Gleam/Lustre Frontend
// The Elm Architecture: Model, Update, View, Subscriptions
// Bridges to Rails API via HTTP fetch FFI
// ============================================================================

import gleam/dict
import gleam/int
import gleam/list
import gleam/option.{None, Some}
import gleam/string

import lustre
import lustre/attribute.{class, id, type_, placeholder, value}
import lustre/effect.{type Effect, batch, none}
import lustre/element.{type Element, text}
import lustre/element/html as html
import lustre/event.{on_click, on_input}

import types.{
  type Channel, type Connection, type Dancer, type Event, type Model, type Move,
  type Msg, type Theme, type View, AllEntities, BcOne, Battled, Boty,
  ChannelView, DancersOnly, DarkTheme, EventsOnly, Freeze, Footwork,
  FreestyleSession, GridView, Ibe, InspiredBy, Invented, Jam, LearnedFrom,
  LightTheme, Model, MovesOnly, NoOp, Power, Style, Teaches, TimelineView,
  Toprock, Transition, UserChangedTimelineEnd, UserChangedTimelineStart,
  UserClickedCategory, UserClickedDancer, UserClickedGridFilter,
  UserClickedNationality, UserClickedTheme, UserClickedView, UserClosedModal,
  UserPassedMove, UserSelectedPassMove, UserSelectedPassTarget,
  UserTypedSearch, ApiDancersLoaded, ApiMovesLoaded, ApiEventsLoaded,
  ApiConnectionsLoaded, ApiLoadFailed, UseStaticData,
}
import data
import decode
import api

// ============================================================================
// Init — Load from Rails API, fallback to static seed data
// ============================================================================

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let model = Model(
    theme: LightTheme,
    view: GridView,
    grid_filter: AllEntities,
    search_query: "",
    active_nationality: "",
    active_category: "",
    selected_dancer: None,
    selected_pass_move: "",
    selected_pass_target: "",
    timeline_start: 1970,
    timeline_end: 2025,
    dancers: [],
    moves: [],
    events: [],
    connections: [],
    channels: data.channels(),
    is_loading: True,
    api_error: None,
    use_static_data: False,
  )

  let effects = batch([
    api.fetch_json("/api/dancers", fn(json) {
      case decode.decode_dancers(json) {
        Ok(dancers) -> ApiDancersLoaded(dancers)
        Error(e) -> ApiLoadFailed(e)
      }
    }, ApiLoadFailed),
    api.fetch_json("/api/moves", fn(json) {
      case decode.decode_moves(json) {
        Ok(moves) -> ApiMovesLoaded(moves)
        Error(e) -> ApiLoadFailed(e)
      }
    }, ApiLoadFailed),
    api.fetch_json("/api/events", fn(json) {
      case decode.decode_events(json) {
        Ok(events) -> ApiEventsLoaded(events)
        Error(e) -> ApiLoadFailed(e)
      }
    }, ApiLoadFailed),
    api.fetch_json("/api/connections", fn(json) {
      case decode.decode_connections(json) {
        Ok(connections) -> ApiConnectionsLoaded(connections)
        Error(e) -> ApiLoadFailed(e)
      }
    }, ApiLoadFailed),
  ])

  #(model, effects)
}

// ============================================================================
// Update
// ============================================================================

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    UserClickedTheme(theme) -> {
      #(Model(..model, theme: theme), none())
    }

    UserClickedView(view) -> {
      let new_model = Model(
        ..model,
        view: view,
        selected_dancer: None,
        selected_pass_move: "",
        selected_pass_target: "",
      )
      #(new_model, none())
    }

    UserClickedGridFilter(filter) -> {
      let new_model = Model(..model, grid_filter: filter)
      #(new_model, none())
    }

    UserTypedSearch(query) -> {
      let new_model = Model(..model, search_query: query)
      #(new_model, none())
    }

    UserClickedNationality(nationality) -> {
      let new_nationality = case model.active_nationality == nationality && nationality != "" {
        True -> ""
        False -> nationality
      }
      #(Model(..model, active_nationality: new_nationality), none())
    }

    UserClickedCategory(category) -> {
      let new_category = case model.active_category == category && category != "" {
        True -> ""
        False -> category
      }
      #(Model(..model, active_category: new_category), none())
    }

    UserClickedDancer(dancer) -> {
      #(
        Model(
          ..model,
          selected_dancer: Some(dancer),
          selected_pass_move: "",
          selected_pass_target: "",
        ),
        none(),
      )
    }

    UserClosedModal -> {
      #(
        Model(
          ..model,
          selected_dancer: None,
          selected_pass_move: "",
          selected_pass_target: "",
        ),
        none(),
      )
    }

    UserSelectedPassMove(move_name) -> {
      #(Model(..model, selected_pass_move: move_name), none())
    }

    UserSelectedPassTarget(target_handle) -> {
      #(Model(..model, selected_pass_target: target_handle), none())
    }

    UserChangedTimelineStart(year) -> {
      #(Model(..model, timeline_start: year), none())
    }

    UserChangedTimelineEnd(year) -> {
      #(Model(..model, timeline_end: year), none())
    }

    UserPassedMove(move_name, target_handle) -> {
      case get_selected_dancer_handle(model) == "unknown" || move_name == "" || target_handle == "" {
        True -> #(model, none())
        False -> {
          let new_connection = types.Connection(
            from_handle: get_selected_dancer_handle(model),
            to_handle: target_handle,
            move_name: move_name,
            event_name: "Simulated Transmission",
            year: 2026,
            connection_type: Teaches,
            strength: 5,
          )
          let new_connections = [new_connection, ..model.connections]
          #(
            Model(
              ..model,
              connections: new_connections,
              selected_pass_move: "",
              selected_pass_target: "",
            ),
            none(),
          )
        }
      }
    }

    ApiDancersLoaded(dancers) -> {
      #(Model(..model, dancers: dancers, is_loading: is_still_loading(model, "dancers")), none())
    }

    ApiMovesLoaded(moves) -> {
      #(Model(..model, moves: moves, is_loading: is_still_loading(model, "moves")), none())
    }

    ApiEventsLoaded(events) -> {
      #(Model(..model, events: events, is_loading: is_still_loading(model, "events")), none())
    }

    ApiConnectionsLoaded(connections) -> {
      #(Model(..model, connections: connections, is_loading: is_still_loading(model, "connections")), none())
    }

    ApiLoadFailed(error) -> {
      case model.use_static_data {
        True -> #(model, none())
        False -> {
          // Fall back to static seed data on first failure
          #(Model(
            ..model,
            dancers: data.dancers(),
            moves: data.moves(),
            events: data.events(),
            connections: data.connections(),
            is_loading: False,
            api_error: Some(error),
            use_static_data: True,
          ), none())
        }
      }
    }

    UseStaticData -> {
      #(Model(
        ..model,
        dancers: data.dancers(),
        moves: data.moves(),
        events: data.events(),
        connections: data.connections(),
        is_loading: False,
        use_static_data: True,
      ), none())
    }

    NoOp -> #(model, none())
  }
}

fn is_still_loading(model: Model, loaded: String) -> Bool {
  case loaded {
    "dancers" -> list.is_empty(model.moves) && list.is_empty(model.events) && list.is_empty(model.connections)
    "moves" -> list.is_empty(model.dancers) && list.is_empty(model.events) && list.is_empty(model.connections)
    "events" -> list.is_empty(model.dancers) && list.is_empty(model.moves) && list.is_empty(model.connections)
    "connections" -> list.is_empty(model.dancers) && list.is_empty(model.moves) && list.is_empty(model.events)
    _ -> False
  }
}

fn get_selected_dancer_handle(model: Model) -> String {
  case model.selected_dancer {
    Some(dancer) -> dancer.handle
    None -> "unknown"
  }
}

// ============================================================================
// View
// ============================================================================

pub fn view(model: Model) -> Element(Msg) {
  html.div([class("app-shell " <> theme_class(model.theme))], [
    render_header(model),
    html.div([class("main-layout")], [
      render_sidebar(model),
      html.main([class("content-area")], [
        html.div([class("content-max-width")], [render_content(model)]),
      ]),
    ]),
    render_status_bar(model),
    case model.selected_dancer {
      Some(dancer) -> render_dancer_modal(model, dancer)
      None -> element.none()
    },
  ])
}

// ============================================================================
// Header
// ============================================================================

fn render_header(model: Model) -> Element(Msg) {
  html.header([class("app-header")], [
    html.div([class("logo-lockup")], [
      html.div([class("logo")], [text("BREAKING"), html.span([], [text("DB")])]),
      html.p([class("logo-caption")], [text("Reference manual for movement, lineage, and scene memory")]),
    ]),
    html.div([class("search-bar")], [
      html.input([
        class("search-input"),
        type_("text"),
        placeholder("Search dancers, moves, events, nationalities..."),
        value(model.search_query),
        on_input(UserTypedSearch),
      ]),
    ]),
    html.nav([class("header-actions")], [
      render_view_button("Grid", GridView, model.view),
      render_view_button("Timeline", TimelineView, model.view),
      render_view_button("Channels", ChannelView, model.view),
    ]),
    html.div([class("theme-toggle"), attribute.attribute("aria-label", "Color theme")], [
      render_theme_button("Light", LightTheme, model.theme),
      render_theme_button("Dark", DarkTheme, model.theme),
    ]),
  ])
}

fn render_view_button(label: String, view: View, current: View) -> Element(Msg) {
  let btn_class = case view == current {
    True -> "btn btn-secondary active"
    False -> "btn btn-secondary"
  }
  html.button([class(btn_class), on_click(UserClickedView(view))], [text(label)])
}

fn render_theme_button(label: String, theme: Theme, current: Theme) -> Element(Msg) {
  let btn_class = case theme == current {
    True -> "btn btn-secondary active"
    False -> "btn btn-secondary"
  }
  html.button([class(btn_class), on_click(UserClickedTheme(theme))], [text(label)])
}

// ============================================================================
// Sidebar
// ============================================================================

fn render_sidebar(model: Model) -> Element(Msg) {
  let nationalities = get_nationalities(model.dancers)
  let categories = get_move_categories(model.moves)

  html.aside([class("sidebar")], [
    render_sidebar_section("View", [
      render_filter_chip("All", model.grid_filter == AllEntities, UserClickedGridFilter(AllEntities)),
      render_filter_chip("Dancers", model.grid_filter == DancersOnly, UserClickedGridFilter(DancersOnly)),
      render_filter_chip("Moves", model.grid_filter == MovesOnly, UserClickedGridFilter(MovesOnly)),
      render_filter_chip("Events", model.grid_filter == EventsOnly, UserClickedGridFilter(EventsOnly)),
    ]),
    render_sidebar_section("Nationality", list.map(nationalities, fn(n) {
      let is_active = model.active_nationality == n.0
      render_filter_chip(n.0 <> " (" <> int.to_string(n.1) <> ")", is_active, UserClickedNationality(n.0))
    })),
    render_sidebar_section("Move Category", list.map(categories, fn(c) {
      let is_active = model.active_category == c.0
      render_filter_chip(c.0 <> " (" <> int.to_string(c.1) <> ")", is_active, UserClickedCategory(c.0))
    })),
    render_sidebar_section("Statistics", [
      render_stat_chip("Dancers", list.length(model.dancers)),
      render_stat_chip("Moves", list.length(model.moves)),
      render_stat_chip("Events", list.length(model.events)),
      render_stat_chip("Connections", list.length(model.connections)),
    ]),
    case model.api_error {
      Some(_) -> render_sidebar_section("API", [
        html.div([class("api-fallback-notice")], [
          html.p([], [text("Rails API unavailable.")]),
          html.button([class("btn btn-secondary btn-sm"), on_click(UseStaticData)], [text("Use static data")]),
        ]),
      ])
      None -> element.none()
    },
  ])
}

fn render_sidebar_section(title: String, items: List(Element(Msg))) -> Element(Msg) {
  html.div([class("sidebar-section")], [
    html.div([class("sidebar-title")], [text(title)]),
    html.div([class("filter-list")], items),
  ])
}

fn render_filter_chip(label: String, is_active: Bool, msg: Msg) -> Element(Msg) {
  let chip_class = case is_active {
    True -> "filter-chip active"
    False -> "filter-chip"
  }
  html.div([class(chip_class), on_click(msg)], [text(label)])
}

fn render_stat_chip(label: String, count: Int) -> Element(Msg) {
  html.div([class("filter-chip")], [
    text(label),
    html.span([class("filter-count")], [text(int.to_string(count))]),
  ])
}

fn get_nationalities(dancers: List(Dancer)) -> List(#(String, Int)) {
  dancers
  |> list.group(fn(d: Dancer) { d.nationality })
  |> dict.to_list
  |> list.map(fn(pair: #(String, List(Dancer))) { #(pair.0, list.length(pair.1)) })
  |> list.sort(fn(a, b) { int.compare(b.1, a.1) })
}

fn get_move_categories(moves: List(Move)) -> List(#(String, Int)) {
  moves
  |> list.group(fn(m: Move) { move_category_to_string(m.category) })
  |> dict.to_list
  |> list.map(fn(pair: #(String, List(Move))) { #(pair.0, list.length(pair.1)) })
  |> list.sort(fn(a, b) { int.compare(b.1, a.1) })
}

fn move_category_to_string(cat: types.MoveCategory) -> String {
  case cat {
    Power -> "power"
    Style -> "style"
    Toprock -> "toprock"
    Footwork -> "footwork"
    Freeze -> "freeze"
    Transition -> "transition"
  }
}

// ============================================================================
// Content
// ============================================================================

fn render_content(model: Model) -> Element(Msg) {
  case model.is_loading {
    True -> render_loading_state()
    False -> case model.view {
      GridView -> render_grid_view(model)
      TimelineView -> render_timeline_view(model)
      ChannelView -> render_channel_view(model)
    }
  }
}

fn render_loading_state() -> Element(Msg) {
  html.div([class("loading-state")], [
    html.div([class("loading-spinner")], []),
    html.p([], [text("Loading from Rails API...")]),
    html.p([class("text-muted")], [text("Ensure Rails is running on port 3001")]),
  ])
}

// ============================================================================
// Grid View
// ============================================================================

fn render_grid_view(model: Model) -> Element(Msg) {
  let filtered_dancers = filter_dancers(model)
  let filtered_moves = filter_moves(model)
  let filtered_events = filter_events(model)

  let blocks = case model.grid_filter {
    AllEntities -> {
      list.flatten([
        list.map(filtered_dancers, render_dancer_block),
        list.map(filtered_moves, render_move_block),
        list.map(filtered_events, render_event_block),
      ])
    }
    DancersOnly -> list.map(filtered_dancers, render_dancer_block)
    MovesOnly -> list.map(filtered_moves, render_move_block)
    EventsOnly -> list.map(filtered_events, render_event_block)
  }

  case list.is_empty(blocks) {
    True -> {
      html.div([class("content-stack")], [
        render_intro_panel(
          "Pitch",
          "A minimal atlas for breaking culture",
          "Use one screen to explain the product: people, moves, events, and the connective tissue between them.",
          [
            render_metric_card("Dancers", int.to_string(list.length(model.dancers))),
            render_metric_card("Moves", int.to_string(list.length(model.moves))),
            render_metric_card("Events", int.to_string(list.length(model.events))),
            render_metric_card("Channels", int.to_string(list.length(model.channels))),
          ],
        ),
        render_section_heading(
          "Archive",
          "No items matched the current filters. The structure is intact; the query is just too narrow.",
        ),
        render_empty_state("No items found matching your criteria."),
      ])
    }
    False -> {
      html.div([class("content-stack")], [
        render_intro_panel(
          "Pitch",
          "A minimal atlas for breaking culture",
          "A calm, editorial overview of dancers, moves, events, and channels designed to explain the database at a glance.",
          [
            render_metric_card("Dancers", int.to_string(list.length(model.dancers))),
            render_metric_card("Moves", int.to_string(list.length(model.moves))),
            render_metric_card("Events", int.to_string(list.length(model.events))),
            render_metric_card("Visible", int.to_string(list.length(blocks))),
          ],
        ),
        render_section_heading(
          "Archive",
          grid_filter_label(model.grid_filter) <> " surfaced through search, nationality, and move filters.",
        ),
        html.div([class("block-grid")], blocks),
      ])
    }
  }
}

fn render_dancer_block(dancer: Dancer) -> Element(Msg) {
  let era_text = case dancer.era_end {
    0 -> int.to_string(dancer.era_start) <> "–present"
    _ -> int.to_string(dancer.era_start) <> "–" <> int.to_string(dancer.era_end)
  }
  let tag = case dancer.is_legend {
    True -> html.span([class("tag tag-accent")], [text("Legend")])
    False -> html.span([class("tag")], [text("Active")])
  }
  
  html.div(
    [class("block"), on_click(UserClickedDancer(dancer))],
    [
      html.div([class("block-image")], [
        html.div([class("block-image-chrome")], [
          html.span([class("block-image-label")], [text("Dancer")]),
          html.div([class("block-image-value")], [text(dancer.handle)]),
        ]),
      ]),
      html.div([class("block-content")], [
        html.div([class("block-title")], [text(dancer.handle)]),
        html.div([class("block-meta")], [
          html.span([], [text(dancer.nationality)]),
          html.span([class("block-meta-separator")], [text("·")]),
          html.span([], [text(era_text)]),
        ]),
        html.div([class("block-description")], [text(dancer.bio)]),
        html.div([class("block-tags")], [tag, html.span([class("tag")], [text(dancer.nationality)])]),
      ]),
    ],
  )
}

fn render_move_block(move: Move) -> Element(Msg) {
  html.div([class("block")], [
    html.div([class("block-image")], [
      html.div([class("block-image-chrome")], [
        html.span([class("block-image-label")], [text("Move")]),
        html.div([class("block-image-value")], [text(move_category_to_string(move.category))]),
      ]),
    ]),
    html.div([class("block-content")], [
      html.div([class("block-title")], [text(move.name)]),
      html.div([class("block-meta")], [
        html.span([], [text(move_category_to_string(move.category))]),
        html.span([class("block-meta-separator")], [text("·")]),
        html.span([], [text("Diff. " <> int.to_string(move.difficulty) <> "/10")]),
        html.span([class("block-meta-separator")], [text("·")]),
        html.span([], [text(int.to_string(move.year_invented))]),
      ]),
      html.div([class("block-description")], [text(move.description)]),
      html.div([class("block-tags")], [html.span([class("tag")], [text(move_category_to_string(move.category))])]),
    ]),
  ])
}

fn render_event_block(event: Event) -> Element(Msg) {
  let winner_tag = case event.winner_handle != "unknown" {
    True -> html.span([class("tag tag-accent")], [text("Winner: " <> event.winner_handle)])
    False -> element.none()
  }
  
  html.div([class("block")], [
    html.div([class("block-image")], [
      html.div([class("block-image-chrome")], [
        html.span([class("block-image-label")], [text("Event")]),
        html.div([class("block-image-value")], [text(int.to_string(event.year))]),
      ]),
    ]),
    html.div([class("block-content")], [
      html.div([class("block-title")], [text(event.name)]),
      html.div([class("block-meta")], [
        html.span([], [text(int.to_string(event.year))]),
        html.span([class("block-meta-separator")], [text("·")]),
        html.span([], [text(event.location)]),
      ]),
      html.div([class("block-description")], [text(event.description)]),
      html.div([class("block-tags")], [html.span([class("tag")], [text(event_type_to_string(event.event_type))]), winner_tag]),
    ]),
  ])
}

fn event_type_to_string(et: types.EventType) -> String {
  case et {
    BcOne -> "BC One"
    Boty -> "BOTY"
    Ibe -> "IBE"
    FreestyleSession -> "Freestyle Session"
    Jam -> "Jam"
  }
}

fn render_empty_state(message: String) -> Element(Msg) {
  html.div([class("empty-state")], [
    html.div([class("empty-state-icon")], [text("—")]),
    html.p([], [text(message)]),
  ])
}

// ============================================================================
// Timeline View
// ============================================================================

fn render_timeline_view(model: Model) -> Element(Msg) {
  let filtered_events = list.filter(model.events, fn(e) {
    e.year >= model.timeline_start && e.year <= model.timeline_end
  })
  |> list.sort(fn(a, b) { int.compare(b.year, a.year) })

  html.div([class("content-stack")], [
    render_intro_panel(
      "Sequence",
      "Scene milestones arranged as a clean timeline",
      "This view makes the database legible as a story: foundational events, recent champions, and a controllable historical range.",
      [
        render_metric_card("Window", int.to_string(model.timeline_start) <> "–" <> int.to_string(model.timeline_end)),
        render_metric_card("Visible events", int.to_string(list.length(filtered_events))),
        render_metric_card("Total events", int.to_string(list.length(model.events))),
      ],
    ),
    html.div([class("timeline-container")], [
      html.div([class("timeline-header")], [
        html.div([], [
          html.div([class("timeline-title")], [text("Historic Timeline")]),
          html.p([class("timeline-copy")], [text("Move the range to isolate eras, world finals, and key competition milestones.")]),
        ]),
        html.div([class("timeline-range-display")], [
          text(int.to_string(model.timeline_start) <> " → " <> int.to_string(model.timeline_end)),
        ]),
      ]),
      html.div([class("timeline-slider-container")], [
        html.input([
          class("timeline-slider"),
          attribute.attribute("type", "range"),
          attribute.attribute("min", "1970"),
          attribute.attribute("max", "2025"),
          attribute.attribute("value", int.to_string(model.timeline_start)),
          on_input(fn(val) {
            case int.parse(val) {
              Ok(year) -> UserChangedTimelineStart(year)
              Error(_) -> NoOp
            }
          }),
        ]),
      ]),
      html.div([class("timeline-slider-container")], [
        html.input([
          class("timeline-slider"),
          attribute.attribute("type", "range"),
          attribute.attribute("min", "1970"),
          attribute.attribute("max", "2025"),
          attribute.attribute("value", int.to_string(model.timeline_end)),
          on_input(fn(val) {
            case int.parse(val) {
              Ok(year) -> UserChangedTimelineEnd(year)
              Error(_) -> NoOp
            }
          }),
        ]),
      ]),
      html.div([class("timeline-events")], list.map(filtered_events, fn(event) {
        html.div([class("timeline-event")], [
          html.div([class("timeline-event-year")], [text(int.to_string(event.year))]),
          html.div([], [
            html.div([class("timeline-event-title")], [text(event.name)]),
            html.div([class("timeline-event-desc")], [
              text(event.location <> " · " <> event.description),
              case event.winner_handle != "unknown" {
                True -> html.span([], [text(" · Winner: "), html.span([class("font-semibold")], [text(event.winner_handle)])])
                False -> element.none()
              },
            ]),
          ]),
        ])
      })),
    ]),
  ])
}

// ============================================================================
// Channel View
// ============================================================================

fn render_channel_view(model: Model) -> Element(Msg) {
  html.div([class("content-stack")], [
    render_intro_panel(
      "Collections",
      "Channels turn the archive into arguments",
      "Each channel behaves like a tiny pitch deck: a curated thesis, a list of supporting references, and a quick reason to care.",
      [
        render_metric_card("Channels", int.to_string(list.length(model.channels))),
        render_metric_card("Moves", int.to_string(list.length(model.moves))),
        render_metric_card("Dancers", int.to_string(list.length(model.dancers))),
      ],
    ),
    render_section_heading(
      "Curated sets",
      "Collections are the most direct way to explain why this database exists and what it can surface.",
    ),
    html.div([class("block-grid")], list.map(model.channels, render_channel_block)),
  ])
}

fn render_channel_block(channel: Channel) -> Element(Msg) {
  html.div([class("block")], [
    html.div([class("block-image")], [
      html.div([class("block-image-chrome")], [
        html.span([class("block-image-label")], [text("Channel")]),
        html.div([class("block-image-value")], [text(int.to_string(list.length(channel.items)) <> " items")]),
      ]),
    ]),
    html.div([class("block-content")], [
      html.div([class("block-title")], [text(channel.name)]),
      html.div([class("block-description")], [text(channel.description)]),
      html.div([class("block-tags")], [
        html.span([class("tag")], [text(int.to_string(list.length(channel.items)) <> " items")]),
      ]),
    ]),
  ])
}

// ============================================================================
// Modal
// ============================================================================

fn render_dancer_modal(model: Model, dancer: Dancer) -> Element(Msg) {
  let connections = get_dancer_connections(model, dancer.handle)

  html.div([class("modal-overlay"), on_click(UserClosedModal)], [
    html.div([class("modal")], [
      html.button([class("modal-close"), on_click(UserClosedModal)], [text("×")]),
      html.div([class("modal-header")], [
        html.div([class("modal-title")], [text(dancer.handle)]),
        html.div([class("modal-subtitle")], [
          text(dancer.nationality <> " · " <> int.to_string(dancer.era_start) <> "–" <> case dancer.era_end {
            0 -> "present"
            _ -> int.to_string(dancer.era_end)
          }),
          case dancer.is_legend {
            True -> html.span([attribute.style("color", "var(--color-accent-primary)")], [text(" · Legend")])
            False -> element.none()
          },
        ]),
      ]),
      html.div([class("modal-body")], [
        html.div([class("detail-strip")], [
          render_detail_stat("Crew", dancer.crew),
          render_detail_stat("Received", int.to_string(list.length(connections.0))),
          render_detail_stat("Passed", int.to_string(list.length(connections.1))),
          render_detail_stat("Status", case dancer.is_legend { True -> "Legend" False -> "Active" }),
        ]),
        render_modal_section("Bio", html.p([], [text(dancer.bio)])),
        render_modal_section("Crew Affiliations", html.p([], [text(dancer.crew)])),
        render_modal_section(
          "Move Lineage — Learned From",
          render_connection_list(connections.0, True),
        ),
        render_modal_section(
          "Move Lineage — Passed To",
          render_connection_list(connections.1, False),
        ),
        render_modal_section("Game Theory — Pass a Move", render_pass_move_game(model, dancer)),
      ]),
    ]),
  ])
}

fn render_modal_section(title: String, content: Element(Msg)) -> Element(Msg) {
  html.div([class("modal-section")], [
    html.div([class("modal-section-title")], [text(title)]),
    content,
  ])
}

fn render_detail_stat(label: String, value: String) -> Element(Msg) {
  html.div([class("detail-stat")], [
    html.span([class("detail-stat-label")], [text(label)]),
    html.div([class("detail-stat-value")], [text(value)]),
  ])
}

fn render_connection_list(connections: List(Connection), is_incoming: Bool) -> Element(Msg) {
  case list.is_empty(connections) {
    True -> html.p([class("text-muted")], [text("No recorded connections yet.")])
    False -> html.div([class("connection-list")], list.map(connections, fn(c) {
      let source = case is_incoming { True -> c.from_handle False -> c.to_handle }
      let arrow = case is_incoming { True -> "→" False -> "←" }
      html.div([class("connection-item")], [
        html.span([class("connection-source")], [text(source)]),
        html.span([class("connection-arrow")], [text(arrow)]),
        html.span([class("connection-target")], [text(c.move_name)]),
        html.span([class("connection-meta")], [
          text(int.to_string(c.year) <> " · " <> connection_type_to_string(c.connection_type) <> " · " <> int.to_string(c.strength) <> "/10"),
        ]),
      ])
    }))
  }
}

fn connection_type_to_string(ct: types.ConnectionType) -> String {
  case ct {
    LearnedFrom -> "learned from"
    InspiredBy -> "inspired by"
    Battled -> "battled"
    Teaches -> "teaches"
    Invented -> "invented"
  }
}

fn render_pass_move_game(model: Model, dancer: Dancer) -> Element(Msg) {
  let other_dancers = list.filter(model.dancers, fn(d) { d.handle != dancer.handle })
  let is_ready = model.selected_pass_move != "" && model.selected_pass_target != ""

  html.div([class("game-panel")], [
    html.div([class("game-grid")], [
      html.select(
        [
          class("select-input"),
          id("pass-move-name"),
          value(model.selected_pass_move),
          on_input(UserSelectedPassMove),
        ],
        [
          html.option([value("")], "Select move"),
          ..list.map(model.moves, fn(m) {
            html.option([value(m.name)], m.name)
          }),
        ],
      ),
      html.div([class("game-divider")], [text("→")]),
      html.select(
        [
          class("select-input"),
          id("pass-target-handle"),
          value(model.selected_pass_target),
          on_input(UserSelectedPassTarget),
        ],
        [
          html.option([value("")], "Target dancer"),
          ..list.map(other_dancers, fn(d) {
            html.option([value(d.handle)], d.handle)
          }),
        ],
      ),
    ]),
    html.button(
      [
        class("btn btn-primary btn-block"),
        on_click(UserPassedMove(model.selected_pass_move, model.selected_pass_target)),
        attribute.attribute("aria-disabled", case is_ready { True -> "false" False -> "true" }),
        case is_ready {
          True -> attribute.attribute("data-ready", "true")
          False -> attribute.attribute("data-ready", "false")
        },
      ],
      [text(case is_ready { True -> "Simulate Cultural Transmission" False -> "Select a move and target" })],
    ),
    html.p([class("text-muted")], [text("This creates a hypothetical connection edge in the graph.")]),
  ])
}

// ============================================================================
// Status Bar
// ============================================================================

fn render_status_bar(model: Model) -> Element(Msg) {
  let #(dot_class, label) = case model.is_loading {
    True -> #("status-dot status-loading", "Loading from Rails API...")
    False -> case model.use_static_data {
      True -> #("status-dot status-static", "Static fallback")
      False -> #("status-dot status-online", "Rails API connected")
    }
  }

  html.div([class("status-bar")], [
    html.div([class(dot_class)], []),
    html.span([], [text(label)]),
  ])
}

fn render_intro_panel(
  eyebrow: String,
  title: String,
  copy: String,
  metrics: List(Element(Msg)),
) -> Element(Msg) {
  html.section([class("intro-panel")], [
    html.div([class("intro-copy-block")], [
      html.p([class("intro-eyebrow")], [text(eyebrow)]),
      html.h1([class("intro-title")], [text(title)]),
      html.p([class("intro-copy")], [text(copy)]),
    ]),
    html.div([class("intro-metrics")], metrics),
  ])
}

fn render_metric_card(label: String, value: String) -> Element(Msg) {
  html.div([class("metric-card")], [
    html.span([class("metric-label")], [text(label)]),
    html.div([class("metric-value")], [text(value)]),
  ])
}

fn render_section_heading(title: String, copy: String) -> Element(Msg) {
  html.div([class("section-heading")], [
    html.h2([class("section-title")], [text(title)]),
    html.p([class("section-copy")], [text(copy)]),
  ])
}

// ============================================================================
// Helpers
// ============================================================================

fn theme_class(theme: Theme) -> String {
  case theme {
    LightTheme -> "theme-light"
    DarkTheme -> "theme-dark"
  }
}

fn grid_filter_label(filter: types.GridFilter) -> String {
  case filter {
    AllEntities -> "All entities"
    DancersOnly -> "Dancers only"
    MovesOnly -> "Moves only"
    EventsOnly -> "Events only"
  }
}

fn filter_dancers(model: Model) -> List(Dancer) {
  model.dancers
  |> list.filter(fn(d) {
    case model.active_nationality != "" {
      True -> d.nationality == model.active_nationality
      False -> True
    }
  })
  |> list.filter(fn(d) {
    case model.search_query != "" {
      True -> {
        let q = string.lowercase(model.search_query)
        string.contains(string.lowercase(d.handle), q)
        || string.contains(string.lowercase(d.nationality), q)
        || string.contains(string.lowercase(d.crew), q)
        || string.contains(string.lowercase(d.bio), q)
      }
      False -> True
    }
  })
}

fn filter_moves(model: Model) -> List(Move) {
  model.moves
  |> list.filter(fn(m) {
    case model.active_category != "" {
      True -> move_category_to_string(m.category) == model.active_category
      False -> True
    }
  })
  |> list.filter(fn(m) {
    case model.search_query != "" {
      True -> {
        let q = string.lowercase(model.search_query)
        string.contains(string.lowercase(m.name), q)
        || string.contains(string.lowercase(move_category_to_string(m.category)), q)
        || string.contains(string.lowercase(m.description), q)
      }
      False -> True
    }
  })
}

fn filter_events(model: Model) -> List(Event) {
  model.events
  |> list.filter(fn(e) {
    case model.search_query != "" {
      True -> {
        let q = string.lowercase(model.search_query)
        string.contains(string.lowercase(e.name), q)
        || string.contains(string.lowercase(e.location), q)
        || string.contains(string.lowercase(e.description), q)
      }
      False -> True
    }
  })
}

fn get_dancer_connections(model: Model, handle: String) -> #(List(Connection), List(Connection)) {
  let incoming = list.filter(model.connections, fn(c) { c.to_handle == handle })
  let outgoing = list.filter(model.connections, fn(c) { c.from_handle == handle })
  #(incoming, outgoing)
}

// ============================================================================
// Main Entry Point
// ============================================================================

pub fn main() {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
}
