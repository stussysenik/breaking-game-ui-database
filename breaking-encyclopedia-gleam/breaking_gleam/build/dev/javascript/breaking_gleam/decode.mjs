import * as $dynamic from "../gleam_stdlib/gleam/dynamic.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import { Ok, Error, toList } from "./gleam.mjs";
import * as $types from "./types.mjs";
import {
  Battled,
  BcOne,
  Boty,
  Connection,
  Dancer,
  Event,
  Freeze,
  Footwork,
  FreestyleSession,
  Ibe,
  InspiredBy,
  Invented,
  Jam,
  LearnedFrom,
  Move,
  Power,
  Style,
  Teaches,
  Toprock,
  Transition,
} from "./types.mjs";

function dancer_decoder() {
  return $decode.field(
    "handle",
    $decode.string,
    (handle) => {
      return $decode.field(
        "nationality",
        $decode.string,
        (nationality) => {
          return $decode.field(
            "era_start",
            $decode.int,
            (era_start) => {
              return $decode.field(
                "era_end",
                $decode.int,
                (era_end) => {
                  return $decode.field(
                    "crew",
                    $decode.string,
                    (crew) => {
                      return $decode.field(
                        "is_legend",
                        $decode.bool,
                        (is_legend) => {
                          return $decode.field(
                            "bio",
                            $decode.string,
                            (bio) => {
                              return $decode.success(
                                new Dancer(
                                  handle,
                                  nationality,
                                  era_start,
                                  era_end,
                                  crew,
                                  is_legend,
                                  bio,
                                ),
                              );
                            },
                          );
                        },
                      );
                    },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
}

export function decode_dancers(json) {
  let $ = $decode.run(json, $decode.list(dancer_decoder()));
  if ($ instanceof Ok) {
    return $;
  } else {
    return new Error("Failed to decode dancers");
  }
}

function move_category_decoder() {
  return $decode.then$(
    $decode.string,
    (cat) => {
      if (cat === "power") {
        return $decode.success(new Power());
      } else if (cat === "style") {
        return $decode.success(new Style());
      } else if (cat === "toprock") {
        return $decode.success(new Toprock());
      } else if (cat === "footwork") {
        return $decode.success(new Footwork());
      } else if (cat === "freeze") {
        return $decode.success(new Freeze());
      } else if (cat === "transition") {
        return $decode.success(new Transition());
      } else {
        return $decode.success(new Power());
      }
    },
  );
}

function move_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "category",
        move_category_decoder(),
        (category) => {
          return $decode.field(
            "inventor_handle",
            $decode.string,
            (inventor_handle) => {
              return $decode.field(
                "year_invented",
                $decode.int,
                (year_invented) => {
                  return $decode.field(
                    "description",
                    $decode.string,
                    (description) => {
                      return $decode.field(
                        "youtube_video_id",
                        $decode.string,
                        (youtube_video_id) => {
                          return $decode.field(
                            "youtube_start_sec",
                            $decode.int,
                            (youtube_start_sec) => {
                              return $decode.field(
                                "youtube_end_sec",
                                $decode.int,
                                (youtube_end_sec) => {
                                  return $decode.field(
                                    "difficulty",
                                    $decode.int,
                                    (difficulty) => {
                                      return $decode.success(
                                        new Move(
                                          name,
                                          category,
                                          inventor_handle,
                                          year_invented,
                                          description,
                                          youtube_video_id,
                                          youtube_start_sec,
                                          youtube_end_sec,
                                          difficulty,
                                        ),
                                      );
                                    },
                                  );
                                },
                              );
                            },
                          );
                        },
                      );
                    },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
}

export function decode_moves(json) {
  let $ = $decode.run(json, $decode.list(move_decoder()));
  if ($ instanceof Ok) {
    return $;
  } else {
    return new Error("Failed to decode moves");
  }
}

function event_type_decoder() {
  return $decode.then$(
    $decode.string,
    (et) => {
      if (et === "bc_one") {
        return $decode.success(new BcOne());
      } else if (et === "boty") {
        return $decode.success(new Boty());
      } else if (et === "ibe") {
        return $decode.success(new Ibe());
      } else if (et === "freestyle_session") {
        return $decode.success(new FreestyleSession());
      } else if (et === "jam") {
        return $decode.success(new Jam());
      } else {
        return $decode.success(new BcOne());
      }
    },
  );
}

function event_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "year",
        $decode.int,
        (year) => {
          return $decode.field(
            "location",
            $decode.string,
            (location) => {
              return $decode.field(
                "event_type",
                event_type_decoder(),
                (event_type) => {
                  return $decode.field(
                    "winner_handle",
                    $decode.string,
                    (winner_handle) => {
                      return $decode.field(
                        "youtube_playlist_id",
                        $decode.string,
                        (youtube_playlist_id) => {
                          return $decode.field(
                            "description",
                            $decode.string,
                            (description) => {
                              return $decode.success(
                                new Event(
                                  name,
                                  year,
                                  location,
                                  event_type,
                                  winner_handle,
                                  youtube_playlist_id,
                                  description,
                                ),
                              );
                            },
                          );
                        },
                      );
                    },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
}

export function decode_events(json) {
  let $ = $decode.run(json, $decode.list(event_decoder()));
  if ($ instanceof Ok) {
    return $;
  } else {
    return new Error("Failed to decode events");
  }
}

function connection_type_decoder() {
  return $decode.then$(
    $decode.string,
    (ct) => {
      if (ct === "learned_from") {
        return $decode.success(new LearnedFrom());
      } else if (ct === "inspired_by") {
        return $decode.success(new InspiredBy());
      } else if (ct === "battled") {
        return $decode.success(new Battled());
      } else if (ct === "teaches") {
        return $decode.success(new Teaches());
      } else if (ct === "invented") {
        return $decode.success(new Invented());
      } else {
        return $decode.success(new LearnedFrom());
      }
    },
  );
}

function connection_decoder() {
  return $decode.field(
    "from_handle",
    $decode.string,
    (from_handle) => {
      return $decode.field(
        "to_handle",
        $decode.string,
        (to_handle) => {
          return $decode.field(
            "move_name",
            $decode.string,
            (move_name) => {
              return $decode.field(
                "event_name",
                $decode.string,
                (event_name) => {
                  return $decode.field(
                    "year",
                    $decode.int,
                    (year) => {
                      return $decode.field(
                        "connection_type",
                        connection_type_decoder(),
                        (connection_type) => {
                          return $decode.field(
                            "strength",
                            $decode.int,
                            (strength) => {
                              return $decode.success(
                                new Connection(
                                  from_handle,
                                  to_handle,
                                  move_name,
                                  event_name,
                                  year,
                                  connection_type,
                                  strength,
                                ),
                              );
                            },
                          );
                        },
                      );
                    },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
}

export function decode_connections(json) {
  let $ = $decode.run(json, $decode.list(connection_decoder()));
  if ($ instanceof Ok) {
    return $;
  } else {
    return new Error("Failed to decode connections");
  }
}

export function decode_channels(_) {
  return new Ok(toList([]));
}
