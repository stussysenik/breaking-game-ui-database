// ============================================================================
// Types — Semantic Data Model for Breaking Encyclopedia
// ============================================================================

import gleam/option.{type Option}

/// A dancer (identity-protected public persona)
pub type Dancer {
  Dancer(
    handle: String,
    nationality: String,
    era_start: Int,
    era_end: Int,
    crew: String,
    is_legend: Bool,
    bio: String,
  )
}

/// A breaking move with cultural metadata
pub type Move {
  Move(
    name: String,
    category: MoveCategory,
    inventor_handle: String,
    year_invented: Int,
    description: String,
    youtube_video_id: String,
    youtube_start_sec: Int,
    youtube_end_sec: Int,
    difficulty: Int,
  )
}

/// Categories of breaking moves
pub type MoveCategory {
  Power
  Style
  Toprock
  Footwork
  Freeze
  Transition
}

/// A historic event (battle, competition, jam)
pub type Event {
  Event(
    name: String,
    year: Int,
    location: String,
    event_type: EventType,
    winner_handle: String,
    youtube_playlist_id: String,
    description: String,
  )
}

/// Types of breaking events
pub type EventType {
  BcOne
  Boty
  Ibe
  FreestyleSession
  Jam
}

/// A graph edge representing cultural transmission of a move
pub type Connection {
  Connection(
    from_handle: String,
    to_handle: String,
    move_name: String,
    event_name: String,
    year: Int,
    connection_type: ConnectionType,
    strength: Int,
  )
}

/// The nature of the relationship between two dancers
pub type ConnectionType {
  LearnedFrom
  InspiredBy
  Battled
  Teaches
  Invented
}

/// A collection/channel (are.na-like grouping)
pub type Channel {
  Channel(
    name: String,
    description: String,
    items: List(ChannelItem),
  )
}

/// An item inside a channel
pub type ChannelItem {
  ChannelItem(
    item_type: EntityType,
    item_key: String,
  )
}

/// The type of entity in the encyclopedia
pub type EntityType {
  DancerEntity
  MoveEntity
  EventEntity
  ConnectionEntity
}

/// The current view/page
pub type View {
  GridView
  TimelineView
  ChannelView
}

/// Visual theme
pub type Theme {
  LightTheme
  DarkTheme
}

/// The currently selected filter category in the grid
pub type GridFilter {
  AllEntities
  DancersOnly
  MovesOnly
  EventsOnly
}

/// Application state (The Model in Elm Architecture)
pub type Model {
  Model(
    theme: Theme,
    view: View,
    grid_filter: GridFilter,
    search_query: String,
    active_nationality: String,
    active_category: String,
    selected_dancer: Option(Dancer),
    selected_pass_move: String,
    selected_pass_target: String,
    timeline_start: Int,
    timeline_end: Int,
    dancers: List(Dancer),
    moves: List(Move),
    events: List(Event),
    connections: List(Connection),
    channels: List(Channel),
    is_loading: Bool,
    api_error: Option(String),
    use_static_data: Bool,
  )
}

/// Messages (The Msg in Elm Architecture)
pub type Msg {
  UserClickedTheme(Theme)
  UserClickedView(View)
  UserClickedGridFilter(GridFilter)
  UserTypedSearch(String)
  UserClickedNationality(String)
  UserClickedCategory(String)
  UserClickedDancer(Dancer)
  UserClosedModal
  UserSelectedPassMove(String)
  UserSelectedPassTarget(String)
  UserChangedTimelineStart(Int)
  UserChangedTimelineEnd(Int)
  UserPassedMove(String, String)
  ApiDancersLoaded(List(Dancer))
  ApiMovesLoaded(List(Move))
  ApiEventsLoaded(List(Event))
  ApiConnectionsLoaded(List(Connection))
  ApiLoadFailed(String)
  UseStaticData
  NoOp
}
