// ============================================================================
// JSON Decoders — Rails API response → Gleam types
// Uses gleam/dynamic/decode (stdlib v1.0 API)
// ============================================================================

import gleam/dynamic
import gleam/dynamic/decode

import types.{
  type Channel, type Connection, type Dancer, type Event, type Move,
  type MoveCategory, type EventType, type ConnectionType,
  Battled, BcOne, Boty, Connection, Dancer, Event,
  Freeze, Footwork, FreestyleSession, Ibe, InspiredBy, Invented, Jam,
  LearnedFrom, Move, Power, Style, Teaches, Toprock, Transition,
}

// ============================================================================
// Dancer decoder
// ============================================================================

fn dancer_decoder() -> decode.Decoder(Dancer) {
  use handle <- decode.field("handle", decode.string)
  use nationality <- decode.field("nationality", decode.string)
  use era_start <- decode.field("era_start", decode.int)
  use era_end <- decode.field("era_end", decode.int)
  use crew <- decode.field("crew", decode.string)
  use is_legend <- decode.field("is_legend", decode.bool)
  use bio <- decode.field("bio", decode.string)
  decode.success(Dancer(handle:, nationality:, era_start:, era_end:, crew:, is_legend:, bio:))
}

pub fn decode_dancers(json: dynamic.Dynamic) -> Result(List(Dancer), String) {
  case decode.run(json, decode.list(dancer_decoder())) {
    Ok(dancers) -> Ok(dancers)
    Error(_) -> Error("Failed to decode dancers")
  }
}

// ============================================================================
// Move decoder
// ============================================================================

fn move_category_decoder() -> decode.Decoder(MoveCategory) {
  use cat <- decode.then(decode.string)
  case cat {
    "power" -> decode.success(Power)
    "style" -> decode.success(Style)
    "toprock" -> decode.success(Toprock)
    "footwork" -> decode.success(Footwork)
    "freeze" -> decode.success(Freeze)
    "transition" -> decode.success(Transition)
    _ -> decode.success(Power)
  }
}

fn move_decoder() -> decode.Decoder(Move) {
  use name <- decode.field("name", decode.string)
  use category <- decode.field("category", move_category_decoder())
  use inventor_handle <- decode.field("inventor_handle", decode.string)
  use year_invented <- decode.field("year_invented", decode.int)
  use description <- decode.field("description", decode.string)
  use youtube_video_id <- decode.field("youtube_video_id", decode.string)
  use youtube_start_sec <- decode.field("youtube_start_sec", decode.int)
  use youtube_end_sec <- decode.field("youtube_end_sec", decode.int)
  use difficulty <- decode.field("difficulty", decode.int)
  decode.success(Move(name:, category:, inventor_handle:, year_invented:, description:, youtube_video_id:, youtube_start_sec:, youtube_end_sec:, difficulty:))
}

pub fn decode_moves(json: dynamic.Dynamic) -> Result(List(Move), String) {
  case decode.run(json, decode.list(move_decoder())) {
    Ok(moves) -> Ok(moves)
    Error(_) -> Error("Failed to decode moves")
  }
}

// ============================================================================
// Event decoder
// ============================================================================

fn event_type_decoder() -> decode.Decoder(EventType) {
  use et <- decode.then(decode.string)
  case et {
    "bc_one" -> decode.success(BcOne)
    "boty" -> decode.success(Boty)
    "ibe" -> decode.success(Ibe)
    "freestyle_session" -> decode.success(FreestyleSession)
    "jam" -> decode.success(Jam)
    _ -> decode.success(BcOne)
  }
}

fn event_decoder() -> decode.Decoder(Event) {
  use name <- decode.field("name", decode.string)
  use year <- decode.field("year", decode.int)
  use location <- decode.field("location", decode.string)
  use event_type <- decode.field("event_type", event_type_decoder())
  use winner_handle <- decode.field("winner_handle", decode.string)
  use youtube_playlist_id <- decode.field("youtube_playlist_id", decode.string)
  use description <- decode.field("description", decode.string)
  decode.success(Event(name:, year:, location:, event_type:, winner_handle:, youtube_playlist_id:, description:))
}

pub fn decode_events(json: dynamic.Dynamic) -> Result(List(Event), String) {
  case decode.run(json, decode.list(event_decoder())) {
    Ok(events) -> Ok(events)
    Error(_) -> Error("Failed to decode events")
  }
}

// ============================================================================
// Connection decoder
// ============================================================================

fn connection_type_decoder() -> decode.Decoder(ConnectionType) {
  use ct <- decode.then(decode.string)
  case ct {
    "learned_from" -> decode.success(LearnedFrom)
    "inspired_by" -> decode.success(InspiredBy)
    "battled" -> decode.success(Battled)
    "teaches" -> decode.success(Teaches)
    "invented" -> decode.success(Invented)
    _ -> decode.success(LearnedFrom)
  }
}

fn connection_decoder() -> decode.Decoder(Connection) {
  use from_handle <- decode.field("from_handle", decode.string)
  use to_handle <- decode.field("to_handle", decode.string)
  use move_name <- decode.field("move_name", decode.string)
  use event_name <- decode.field("event_name", decode.string)
  use year <- decode.field("year", decode.int)
  use connection_type <- decode.field("connection_type", connection_type_decoder())
  use strength <- decode.field("strength", decode.int)
  decode.success(Connection(from_handle:, to_handle:, move_name:, event_name:, year:, connection_type:, strength:))
}

pub fn decode_connections(json: dynamic.Dynamic) -> Result(List(Connection), String) {
  case decode.run(json, decode.list(connection_decoder())) {
    Ok(connections) -> Ok(connections)
    Error(_) -> Error("Failed to decode connections")
  }
}

// ============================================================================
// Channels (static — no Rails endpoint yet)
// ============================================================================

pub fn decode_channels(_json: dynamic.Dynamic) -> Result(List(Channel), String) {
  Ok([])
}
