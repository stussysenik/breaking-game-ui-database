import * as $dict from "../gleam_stdlib/gleam/dict.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../gleam_stdlib/gleam/option.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attribute from "../lustre/lustre/attribute.mjs";
import { class$, id, type_, placeholder, value } from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import { batch, none } from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import { text } from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import { on_click, on_input } from "../lustre/lustre/event.mjs";
import * as $api from "./api.mjs";
import * as $data from "./data.mjs";
import * as $decode from "./decode.mjs";
import { Ok, toList, prepend as listPrepend, makeError, isEqual } from "./gleam.mjs";
import * as $types from "./types.mjs";
import {
  AllEntities,
  BcOne,
  Battled,
  Boty,
  ChannelView,
  DancersOnly,
  DarkTheme,
  EventsOnly,
  Freeze,
  Footwork,
  FreestyleSession,
  GridView,
  Ibe,
  InspiredBy,
  Invented,
  Jam,
  LearnedFrom,
  LightTheme,
  Model,
  MovesOnly,
  NoOp,
  Power,
  Style,
  Teaches,
  TimelineView,
  Toprock,
  Transition,
  UserChangedTimelineEnd,
  UserChangedTimelineStart,
  UserClickedCategory,
  UserClickedDancer,
  UserClickedGridFilter,
  UserClickedNationality,
  UserClickedTheme,
  UserClickedView,
  UserClosedModal,
  UserPassedMove,
  UserSelectedPassMove,
  UserSelectedPassTarget,
  UserTypedSearch,
  ApiDancersLoaded,
  ApiMovesLoaded,
  ApiEventsLoaded,
  ApiConnectionsLoaded,
  ApiLoadFailed,
  UseStaticData,
} from "./types.mjs";

const FILEPATH = "src/app.gleam";

export function init(_) {
  let model = new Model(
    new LightTheme(),
    new GridView(),
    new AllEntities(),
    "",
    "",
    "",
    new None(),
    "",
    "",
    1970,
    2025,
    toList([]),
    toList([]),
    toList([]),
    toList([]),
    $data.channels(),
    true,
    new None(),
    false,
  );
  let effects = batch(
    toList([
      $api.fetch_json(
        "/api/dancers",
        (json) => {
          let $ = $decode.decode_dancers(json);
          if ($ instanceof Ok) {
            let dancers = $[0];
            return new ApiDancersLoaded(dancers);
          } else {
            let e = $[0];
            return new ApiLoadFailed(e);
          }
        },
        (var0) => { return new ApiLoadFailed(var0); },
      ),
      $api.fetch_json(
        "/api/moves",
        (json) => {
          let $ = $decode.decode_moves(json);
          if ($ instanceof Ok) {
            let moves = $[0];
            return new ApiMovesLoaded(moves);
          } else {
            let e = $[0];
            return new ApiLoadFailed(e);
          }
        },
        (var0) => { return new ApiLoadFailed(var0); },
      ),
      $api.fetch_json(
        "/api/events",
        (json) => {
          let $ = $decode.decode_events(json);
          if ($ instanceof Ok) {
            let events = $[0];
            return new ApiEventsLoaded(events);
          } else {
            let e = $[0];
            return new ApiLoadFailed(e);
          }
        },
        (var0) => { return new ApiLoadFailed(var0); },
      ),
      $api.fetch_json(
        "/api/connections",
        (json) => {
          let $ = $decode.decode_connections(json);
          if ($ instanceof Ok) {
            let connections = $[0];
            return new ApiConnectionsLoaded(connections);
          } else {
            let e = $[0];
            return new ApiLoadFailed(e);
          }
        },
        (var0) => { return new ApiLoadFailed(var0); },
      ),
    ]),
  );
  return [model, effects];
}

function is_still_loading(model, loaded) {
  if (loaded === "dancers") {
    return ($list.is_empty(model.moves) && $list.is_empty(model.events)) && $list.is_empty(
      model.connections,
    );
  } else if (loaded === "moves") {
    return ($list.is_empty(model.dancers) && $list.is_empty(model.events)) && $list.is_empty(
      model.connections,
    );
  } else if (loaded === "events") {
    return ($list.is_empty(model.dancers) && $list.is_empty(model.moves)) && $list.is_empty(
      model.connections,
    );
  } else if (loaded === "connections") {
    return ($list.is_empty(model.dancers) && $list.is_empty(model.moves)) && $list.is_empty(
      model.events,
    );
  } else {
    return false;
  }
}

function get_selected_dancer_handle(model) {
  let $ = model.selected_dancer;
  if ($ instanceof Some) {
    let dancer = $[0];
    return dancer.handle;
  } else {
    return "unknown";
  }
}

export function update(model, msg) {
  if (msg instanceof UserClickedTheme) {
    let theme = msg[0];
    return [
      new Model(
        theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        model.selected_dancer,
        model.selected_pass_move,
        model.selected_pass_target,
        model.timeline_start,
        model.timeline_end,
        model.dancers,
        model.moves,
        model.events,
        model.connections,
        model.channels,
        model.is_loading,
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof UserClickedView) {
    let view$1 = msg[0];
    let new_model = new Model(
      model.theme,
      view$1,
      model.grid_filter,
      model.search_query,
      model.active_nationality,
      model.active_category,
      new None(),
      "",
      "",
      model.timeline_start,
      model.timeline_end,
      model.dancers,
      model.moves,
      model.events,
      model.connections,
      model.channels,
      model.is_loading,
      model.api_error,
      model.use_static_data,
    );
    return [new_model, none()];
  } else if (msg instanceof UserClickedGridFilter) {
    let filter = msg[0];
    let new_model = new Model(
      model.theme,
      model.view,
      filter,
      model.search_query,
      model.active_nationality,
      model.active_category,
      model.selected_dancer,
      model.selected_pass_move,
      model.selected_pass_target,
      model.timeline_start,
      model.timeline_end,
      model.dancers,
      model.moves,
      model.events,
      model.connections,
      model.channels,
      model.is_loading,
      model.api_error,
      model.use_static_data,
    );
    return [new_model, none()];
  } else if (msg instanceof UserTypedSearch) {
    let query = msg[0];
    let new_model = new Model(
      model.theme,
      model.view,
      model.grid_filter,
      query,
      model.active_nationality,
      model.active_category,
      model.selected_dancer,
      model.selected_pass_move,
      model.selected_pass_target,
      model.timeline_start,
      model.timeline_end,
      model.dancers,
      model.moves,
      model.events,
      model.connections,
      model.channels,
      model.is_loading,
      model.api_error,
      model.use_static_data,
    );
    return [new_model, none()];
  } else if (msg instanceof UserClickedNationality) {
    let nationality = msg[0];
    let _block;
    let $ = (model.active_nationality === nationality) && (nationality !== "");
    if ($) {
      _block = "";
    } else {
      _block = nationality;
    }
    let new_nationality = _block;
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        new_nationality,
        model.active_category,
        model.selected_dancer,
        model.selected_pass_move,
        model.selected_pass_target,
        model.timeline_start,
        model.timeline_end,
        model.dancers,
        model.moves,
        model.events,
        model.connections,
        model.channels,
        model.is_loading,
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof UserClickedCategory) {
    let category = msg[0];
    let _block;
    let $ = (model.active_category === category) && (category !== "");
    if ($) {
      _block = "";
    } else {
      _block = category;
    }
    let new_category = _block;
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        new_category,
        model.selected_dancer,
        model.selected_pass_move,
        model.selected_pass_target,
        model.timeline_start,
        model.timeline_end,
        model.dancers,
        model.moves,
        model.events,
        model.connections,
        model.channels,
        model.is_loading,
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof UserClickedDancer) {
    let dancer = msg[0];
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        new Some(dancer),
        "",
        "",
        model.timeline_start,
        model.timeline_end,
        model.dancers,
        model.moves,
        model.events,
        model.connections,
        model.channels,
        model.is_loading,
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof UserClosedModal) {
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        new None(),
        "",
        "",
        model.timeline_start,
        model.timeline_end,
        model.dancers,
        model.moves,
        model.events,
        model.connections,
        model.channels,
        model.is_loading,
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof UserSelectedPassMove) {
    let move_name = msg[0];
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        model.selected_dancer,
        move_name,
        model.selected_pass_target,
        model.timeline_start,
        model.timeline_end,
        model.dancers,
        model.moves,
        model.events,
        model.connections,
        model.channels,
        model.is_loading,
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof UserSelectedPassTarget) {
    let target_handle = msg[0];
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        model.selected_dancer,
        model.selected_pass_move,
        target_handle,
        model.timeline_start,
        model.timeline_end,
        model.dancers,
        model.moves,
        model.events,
        model.connections,
        model.channels,
        model.is_loading,
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof UserChangedTimelineStart) {
    let year = msg[0];
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        model.selected_dancer,
        model.selected_pass_move,
        model.selected_pass_target,
        year,
        model.timeline_end,
        model.dancers,
        model.moves,
        model.events,
        model.connections,
        model.channels,
        model.is_loading,
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof UserChangedTimelineEnd) {
    let year = msg[0];
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        model.selected_dancer,
        model.selected_pass_move,
        model.selected_pass_target,
        model.timeline_start,
        year,
        model.dancers,
        model.moves,
        model.events,
        model.connections,
        model.channels,
        model.is_loading,
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof UserPassedMove) {
    let move_name = msg[0];
    let target_handle = msg[1];
    let $ = ((get_selected_dancer_handle(model) === "unknown") || (move_name === "")) || (target_handle === "");
    if ($) {
      return [model, none()];
    } else {
      let new_connection = new $types.Connection(
        get_selected_dancer_handle(model),
        target_handle,
        move_name,
        "Simulated Transmission",
        2026,
        new Teaches(),
        5,
      );
      let new_connections = listPrepend(new_connection, model.connections);
      return [
        new Model(
          model.theme,
          model.view,
          model.grid_filter,
          model.search_query,
          model.active_nationality,
          model.active_category,
          model.selected_dancer,
          "",
          "",
          model.timeline_start,
          model.timeline_end,
          model.dancers,
          model.moves,
          model.events,
          new_connections,
          model.channels,
          model.is_loading,
          model.api_error,
          model.use_static_data,
        ),
        none(),
      ];
    }
  } else if (msg instanceof ApiDancersLoaded) {
    let dancers = msg[0];
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        model.selected_dancer,
        model.selected_pass_move,
        model.selected_pass_target,
        model.timeline_start,
        model.timeline_end,
        dancers,
        model.moves,
        model.events,
        model.connections,
        model.channels,
        is_still_loading(model, "dancers"),
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof ApiMovesLoaded) {
    let moves = msg[0];
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        model.selected_dancer,
        model.selected_pass_move,
        model.selected_pass_target,
        model.timeline_start,
        model.timeline_end,
        model.dancers,
        moves,
        model.events,
        model.connections,
        model.channels,
        is_still_loading(model, "moves"),
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof ApiEventsLoaded) {
    let events = msg[0];
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        model.selected_dancer,
        model.selected_pass_move,
        model.selected_pass_target,
        model.timeline_start,
        model.timeline_end,
        model.dancers,
        model.moves,
        events,
        model.connections,
        model.channels,
        is_still_loading(model, "events"),
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof ApiConnectionsLoaded) {
    let connections = msg[0];
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        model.selected_dancer,
        model.selected_pass_move,
        model.selected_pass_target,
        model.timeline_start,
        model.timeline_end,
        model.dancers,
        model.moves,
        model.events,
        connections,
        model.channels,
        is_still_loading(model, "connections"),
        model.api_error,
        model.use_static_data,
      ),
      none(),
    ];
  } else if (msg instanceof ApiLoadFailed) {
    let error = msg[0];
    let $ = model.use_static_data;
    if ($) {
      return [model, none()];
    } else {
      return [
        new Model(
          model.theme,
          model.view,
          model.grid_filter,
          model.search_query,
          model.active_nationality,
          model.active_category,
          model.selected_dancer,
          model.selected_pass_move,
          model.selected_pass_target,
          model.timeline_start,
          model.timeline_end,
          $data.dancers(),
          $data.moves(),
          $data.events(),
          $data.connections(),
          model.channels,
          false,
          new Some(error),
          true,
        ),
        none(),
      ];
    }
  } else if (msg instanceof UseStaticData) {
    return [
      new Model(
        model.theme,
        model.view,
        model.grid_filter,
        model.search_query,
        model.active_nationality,
        model.active_category,
        model.selected_dancer,
        model.selected_pass_move,
        model.selected_pass_target,
        model.timeline_start,
        model.timeline_end,
        $data.dancers(),
        $data.moves(),
        $data.events(),
        $data.connections(),
        model.channels,
        false,
        model.api_error,
        true,
      ),
      none(),
    ];
  } else {
    return [model, none()];
  }
}

function render_pass_move_game(model, dancer) {
  let other_dancers = $list.filter(
    model.dancers,
    (d) => { return d.handle !== dancer.handle; },
  );
  let is_ready = (model.selected_pass_move !== "") && (model.selected_pass_target !== "");
  return $html.div(
    toList([class$("game-panel")]),
    toList([
      $html.div(
        toList([class$("game-grid")]),
        toList([
          $html.select(
            toList([
              class$("select-input"),
              id("pass-move-name"),
              value(model.selected_pass_move),
              on_input((var0) => { return new UserSelectedPassMove(var0); }),
            ]),
            listPrepend(
              $html.option(toList([value("")]), "Select move"),
              $list.map(
                model.moves,
                (m) => { return $html.option(toList([value(m.name)]), m.name); },
              ),
            ),
          ),
          $html.div(toList([class$("game-divider")]), toList([text("→")])),
          $html.select(
            toList([
              class$("select-input"),
              id("pass-target-handle"),
              value(model.selected_pass_target),
              on_input((var0) => { return new UserSelectedPassTarget(var0); }),
            ]),
            listPrepend(
              $html.option(toList([value("")]), "Target dancer"),
              $list.map(
                other_dancers,
                (d) => {
                  return $html.option(toList([value(d.handle)]), d.handle);
                },
              ),
            ),
          ),
        ]),
      ),
      $html.button(
        toList([
          class$("btn btn-primary btn-block"),
          on_click(
            new UserPassedMove(
              model.selected_pass_move,
              model.selected_pass_target,
            ),
          ),
          $attribute.attribute(
            "aria-disabled",
            (() => {
              if (is_ready) {
                return "false";
              } else {
                return "true";
              }
            })(),
          ),
          (() => {
            if (is_ready) {
              return $attribute.attribute("data-ready", "true");
            } else {
              return $attribute.attribute("data-ready", "false");
            }
          })(),
        ]),
        toList([
          text(
            (() => {
              if (is_ready) {
                return "Simulate Cultural Transmission";
              } else {
                return "Select a move and target";
              }
            })(),
          ),
        ]),
      ),
      $html.p(
        toList([class$("text-muted")]),
        toList([
          text("This creates a hypothetical connection edge in the graph."),
        ]),
      ),
    ]),
  );
}

function render_modal_section(title, content) {
  return $html.div(
    toList([class$("modal-section")]),
    toList([
      $html.div(toList([class$("modal-section-title")]), toList([text(title)])),
      content,
    ]),
  );
}

function connection_type_to_string(ct) {
  if (ct instanceof LearnedFrom) {
    return "learned from";
  } else if (ct instanceof InspiredBy) {
    return "inspired by";
  } else if (ct instanceof Battled) {
    return "battled";
  } else if (ct instanceof Teaches) {
    return "teaches";
  } else {
    return "invented";
  }
}

function render_connection_list(connections, is_incoming) {
  let $ = $list.is_empty(connections);
  if ($) {
    return $html.p(
      toList([class$("text-muted")]),
      toList([text("No recorded connections yet.")]),
    );
  } else {
    return $html.div(
      toList([class$("connection-list")]),
      $list.map(
        connections,
        (c) => {
          let _block;
          if (is_incoming) {
            _block = c.from_handle;
          } else {
            _block = c.to_handle;
          }
          let source = _block;
          let _block$1;
          if (is_incoming) {
            _block$1 = "→";
          } else {
            _block$1 = "←";
          }
          let arrow = _block$1;
          return $html.div(
            toList([class$("connection-item")]),
            toList([
              $html.span(
                toList([class$("connection-source")]),
                toList([text(source)]),
              ),
              $html.span(
                toList([class$("connection-arrow")]),
                toList([text(arrow)]),
              ),
              $html.span(
                toList([class$("connection-target")]),
                toList([text(c.move_name)]),
              ),
              $html.span(
                toList([class$("connection-meta")]),
                toList([
                  text(
                    (((($int.to_string(c.year) + " · ") + connection_type_to_string(
                      c.connection_type,
                    )) + " · ") + $int.to_string(c.strength)) + "/10",
                  ),
                ]),
              ),
            ]),
          );
        },
      ),
    );
  }
}

function render_detail_stat(label, value) {
  return $html.div(
    toList([class$("detail-stat")]),
    toList([
      $html.span(toList([class$("detail-stat-label")]), toList([text(label)])),
      $html.div(toList([class$("detail-stat-value")]), toList([text(value)])),
    ]),
  );
}

function get_dancer_connections(model, handle) {
  let incoming = $list.filter(
    model.connections,
    (c) => { return c.to_handle === handle; },
  );
  let outgoing = $list.filter(
    model.connections,
    (c) => { return c.from_handle === handle; },
  );
  return [incoming, outgoing];
}

function render_dancer_modal(model, dancer) {
  let connections = get_dancer_connections(model, dancer.handle);
  return $html.div(
    toList([class$("modal-overlay"), on_click(new UserClosedModal())]),
    toList([
      $html.div(
        toList([class$("modal")]),
        toList([
          $html.button(
            toList([class$("modal-close"), on_click(new UserClosedModal())]),
            toList([text("×")]),
          ),
          $html.div(
            toList([class$("modal-header")]),
            toList([
              $html.div(
                toList([class$("modal-title")]),
                toList([text(dancer.handle)]),
              ),
              $html.div(
                toList([class$("modal-subtitle")]),
                toList([
                  text(
                    (((dancer.nationality + " · ") + $int.to_string(
                      dancer.era_start,
                    )) + "–") + (() => {
                      let $ = dancer.era_end;
                      if ($ === 0) {
                        return "present";
                      } else {
                        return $int.to_string(dancer.era_end);
                      }
                    })(),
                  ),
                  (() => {
                    let $ = dancer.is_legend;
                    if ($) {
                      return $html.span(
                        toList([
                          $attribute.style(
                            "color",
                            "var(--color-accent-primary)",
                          ),
                        ]),
                        toList([text(" · Legend")]),
                      );
                    } else {
                      return $element.none();
                    }
                  })(),
                ]),
              ),
            ]),
          ),
          $html.div(
            toList([class$("modal-body")]),
            toList([
              $html.div(
                toList([class$("detail-strip")]),
                toList([
                  render_detail_stat("Crew", dancer.crew),
                  render_detail_stat(
                    "Received",
                    $int.to_string($list.length(connections[0])),
                  ),
                  render_detail_stat(
                    "Passed",
                    $int.to_string($list.length(connections[1])),
                  ),
                  render_detail_stat(
                    "Status",
                    (() => {
                      let $ = dancer.is_legend;
                      if ($) {
                        return "Legend";
                      } else {
                        return "Active";
                      }
                    })(),
                  ),
                ]),
              ),
              render_modal_section(
                "Bio",
                $html.p(toList([]), toList([text(dancer.bio)])),
              ),
              render_modal_section(
                "Crew Affiliations",
                $html.p(toList([]), toList([text(dancer.crew)])),
              ),
              render_modal_section(
                "Move Lineage — Learned From",
                render_connection_list(connections[0], true),
              ),
              render_modal_section(
                "Move Lineage — Passed To",
                render_connection_list(connections[1], false),
              ),
              render_modal_section(
                "Game Theory — Pass a Move",
                render_pass_move_game(model, dancer),
              ),
            ]),
          ),
        ]),
      ),
    ]),
  );
}

function render_status_bar(model) {
  let _block;
  let $1 = model.is_loading;
  if ($1) {
    _block = ["status-dot status-loading", "Loading from Rails API..."];
  } else {
    let $2 = model.use_static_data;
    if ($2) {
      _block = ["status-dot status-static", "Static fallback"];
    } else {
      _block = ["status-dot status-online", "Rails API connected"];
    }
  }
  let $ = _block;
  let dot_class;
  let label;
  dot_class = $[0];
  label = $[1];
  return $html.div(
    toList([class$("status-bar")]),
    toList([
      $html.div(toList([class$(dot_class)]), toList([])),
      $html.span(toList([]), toList([text(label)])),
    ]),
  );
}

function render_channel_block(channel) {
  return $html.div(
    toList([class$("block")]),
    toList([
      $html.div(
        toList([class$("block-image")]),
        toList([
          $html.div(
            toList([class$("block-image-chrome")]),
            toList([
              $html.span(
                toList([class$("block-image-label")]),
                toList([text("Channel")]),
              ),
              $html.div(
                toList([class$("block-image-value")]),
                toList([
                  text($int.to_string($list.length(channel.items)) + " items"),
                ]),
              ),
            ]),
          ),
        ]),
      ),
      $html.div(
        toList([class$("block-content")]),
        toList([
          $html.div(
            toList([class$("block-title")]),
            toList([text(channel.name)]),
          ),
          $html.div(
            toList([class$("block-description")]),
            toList([text(channel.description)]),
          ),
          $html.div(
            toList([class$("block-tags")]),
            toList([
              $html.span(
                toList([class$("tag")]),
                toList([
                  text($int.to_string($list.length(channel.items)) + " items"),
                ]),
              ),
            ]),
          ),
        ]),
      ),
    ]),
  );
}

function render_section_heading(title, copy) {
  return $html.div(
    toList([class$("section-heading")]),
    toList([
      $html.h2(toList([class$("section-title")]), toList([text(title)])),
      $html.p(toList([class$("section-copy")]), toList([text(copy)])),
    ]),
  );
}

function render_metric_card(label, value) {
  return $html.div(
    toList([class$("metric-card")]),
    toList([
      $html.span(toList([class$("metric-label")]), toList([text(label)])),
      $html.div(toList([class$("metric-value")]), toList([text(value)])),
    ]),
  );
}

function render_intro_panel(eyebrow, title, copy, metrics) {
  return $html.section(
    toList([class$("intro-panel")]),
    toList([
      $html.div(
        toList([class$("intro-copy-block")]),
        toList([
          $html.p(toList([class$("intro-eyebrow")]), toList([text(eyebrow)])),
          $html.h1(toList([class$("intro-title")]), toList([text(title)])),
          $html.p(toList([class$("intro-copy")]), toList([text(copy)])),
        ]),
      ),
      $html.div(toList([class$("intro-metrics")]), metrics),
    ]),
  );
}

function render_channel_view(model) {
  return $html.div(
    toList([class$("content-stack")]),
    toList([
      render_intro_panel(
        "Collections",
        "Channels turn the archive into arguments",
        "Each channel behaves like a tiny pitch deck: a curated thesis, a list of supporting references, and a quick reason to care.",
        toList([
          render_metric_card(
            "Channels",
            $int.to_string($list.length(model.channels)),
          ),
          render_metric_card("Moves", $int.to_string($list.length(model.moves))),
          render_metric_card(
            "Dancers",
            $int.to_string($list.length(model.dancers)),
          ),
        ]),
      ),
      render_section_heading(
        "Curated sets",
        "Collections are the most direct way to explain why this database exists and what it can surface.",
      ),
      $html.div(
        toList([class$("block-grid")]),
        $list.map(model.channels, render_channel_block),
      ),
    ]),
  );
}

function render_timeline_view(model) {
  let _block;
  let _pipe = $list.filter(
    model.events,
    (e) => {
      return (e.year >= model.timeline_start) && (e.year <= model.timeline_end);
    },
  );
  _block = $list.sort(_pipe, (a, b) => { return $int.compare(b.year, a.year); });
  let filtered_events = _block;
  return $html.div(
    toList([class$("content-stack")]),
    toList([
      render_intro_panel(
        "Sequence",
        "Scene milestones arranged as a clean timeline",
        "This view makes the database legible as a story: foundational events, recent champions, and a controllable historical range.",
        toList([
          render_metric_card(
            "Window",
            ($int.to_string(model.timeline_start) + "–") + $int.to_string(
              model.timeline_end,
            ),
          ),
          render_metric_card(
            "Visible events",
            $int.to_string($list.length(filtered_events)),
          ),
          render_metric_card(
            "Total events",
            $int.to_string($list.length(model.events)),
          ),
        ]),
      ),
      $html.div(
        toList([class$("timeline-container")]),
        toList([
          $html.div(
            toList([class$("timeline-header")]),
            toList([
              $html.div(
                toList([]),
                toList([
                  $html.div(
                    toList([class$("timeline-title")]),
                    toList([text("Historic Timeline")]),
                  ),
                  $html.p(
                    toList([class$("timeline-copy")]),
                    toList([
                      text(
                        "Move the range to isolate eras, world finals, and key competition milestones.",
                      ),
                    ]),
                  ),
                ]),
              ),
              $html.div(
                toList([class$("timeline-range-display")]),
                toList([
                  text(
                    ($int.to_string(model.timeline_start) + " → ") + $int.to_string(
                      model.timeline_end,
                    ),
                  ),
                ]),
              ),
            ]),
          ),
          $html.div(
            toList([class$("timeline-slider-container")]),
            toList([
              $html.input(
                toList([
                  class$("timeline-slider"),
                  $attribute.attribute("type", "range"),
                  $attribute.attribute("min", "1970"),
                  $attribute.attribute("max", "2025"),
                  $attribute.attribute(
                    "value",
                    $int.to_string(model.timeline_start),
                  ),
                  on_input(
                    (val) => {
                      let $ = $int.parse(val);
                      if ($ instanceof Ok) {
                        let year = $[0];
                        return new UserChangedTimelineStart(year);
                      } else {
                        return new NoOp();
                      }
                    },
                  ),
                ]),
              ),
            ]),
          ),
          $html.div(
            toList([class$("timeline-slider-container")]),
            toList([
              $html.input(
                toList([
                  class$("timeline-slider"),
                  $attribute.attribute("type", "range"),
                  $attribute.attribute("min", "1970"),
                  $attribute.attribute("max", "2025"),
                  $attribute.attribute(
                    "value",
                    $int.to_string(model.timeline_end),
                  ),
                  on_input(
                    (val) => {
                      let $ = $int.parse(val);
                      if ($ instanceof Ok) {
                        let year = $[0];
                        return new UserChangedTimelineEnd(year);
                      } else {
                        return new NoOp();
                      }
                    },
                  ),
                ]),
              ),
            ]),
          ),
          $html.div(
            toList([class$("timeline-events")]),
            $list.map(
              filtered_events,
              (event) => {
                return $html.div(
                  toList([class$("timeline-event")]),
                  toList([
                    $html.div(
                      toList([class$("timeline-event-year")]),
                      toList([text($int.to_string(event.year))]),
                    ),
                    $html.div(
                      toList([]),
                      toList([
                        $html.div(
                          toList([class$("timeline-event-title")]),
                          toList([text(event.name)]),
                        ),
                        $html.div(
                          toList([class$("timeline-event-desc")]),
                          toList([
                            text((event.location + " · ") + event.description),
                            (() => {
                              let $ = event.winner_handle !== "unknown";
                              if ($) {
                                return $html.span(
                                  toList([]),
                                  toList([
                                    text(" · Winner: "),
                                    $html.span(
                                      toList([class$("font-semibold")]),
                                      toList([text(event.winner_handle)]),
                                    ),
                                  ]),
                                );
                              } else {
                                return $element.none();
                              }
                            })(),
                          ]),
                        ),
                      ]),
                    ),
                  ]),
                );
              },
            ),
          ),
        ]),
      ),
    ]),
  );
}

function grid_filter_label(filter) {
  if (filter instanceof AllEntities) {
    return "All entities";
  } else if (filter instanceof DancersOnly) {
    return "Dancers only";
  } else if (filter instanceof MovesOnly) {
    return "Moves only";
  } else {
    return "Events only";
  }
}

function render_empty_state(message) {
  return $html.div(
    toList([class$("empty-state")]),
    toList([
      $html.div(toList([class$("empty-state-icon")]), toList([text("—")])),
      $html.p(toList([]), toList([text(message)])),
    ]),
  );
}

function event_type_to_string(et) {
  if (et instanceof BcOne) {
    return "BC One";
  } else if (et instanceof Boty) {
    return "BOTY";
  } else if (et instanceof Ibe) {
    return "IBE";
  } else if (et instanceof FreestyleSession) {
    return "Freestyle Session";
  } else {
    return "Jam";
  }
}

function render_event_block(event) {
  let _block;
  let $ = event.winner_handle !== "unknown";
  if ($) {
    _block = $html.span(
      toList([class$("tag tag-accent")]),
      toList([text("Winner: " + event.winner_handle)]),
    );
  } else {
    _block = $element.none();
  }
  let winner_tag = _block;
  return $html.div(
    toList([class$("block")]),
    toList([
      $html.div(
        toList([class$("block-image")]),
        toList([
          $html.div(
            toList([class$("block-image-chrome")]),
            toList([
              $html.span(
                toList([class$("block-image-label")]),
                toList([text("Event")]),
              ),
              $html.div(
                toList([class$("block-image-value")]),
                toList([text($int.to_string(event.year))]),
              ),
            ]),
          ),
        ]),
      ),
      $html.div(
        toList([class$("block-content")]),
        toList([
          $html.div(toList([class$("block-title")]), toList([text(event.name)])),
          $html.div(
            toList([class$("block-meta")]),
            toList([
              $html.span(toList([]), toList([text($int.to_string(event.year))])),
              $html.span(
                toList([class$("block-meta-separator")]),
                toList([text("·")]),
              ),
              $html.span(toList([]), toList([text(event.location)])),
            ]),
          ),
          $html.div(
            toList([class$("block-description")]),
            toList([text(event.description)]),
          ),
          $html.div(
            toList([class$("block-tags")]),
            toList([
              $html.span(
                toList([class$("tag")]),
                toList([text(event_type_to_string(event.event_type))]),
              ),
              winner_tag,
            ]),
          ),
        ]),
      ),
    ]),
  );
}

function move_category_to_string(cat) {
  if (cat instanceof Power) {
    return "power";
  } else if (cat instanceof Style) {
    return "style";
  } else if (cat instanceof Toprock) {
    return "toprock";
  } else if (cat instanceof Footwork) {
    return "footwork";
  } else if (cat instanceof Freeze) {
    return "freeze";
  } else {
    return "transition";
  }
}

function render_move_block(move) {
  return $html.div(
    toList([class$("block")]),
    toList([
      $html.div(
        toList([class$("block-image")]),
        toList([
          $html.div(
            toList([class$("block-image-chrome")]),
            toList([
              $html.span(
                toList([class$("block-image-label")]),
                toList([text("Move")]),
              ),
              $html.div(
                toList([class$("block-image-value")]),
                toList([text(move_category_to_string(move.category))]),
              ),
            ]),
          ),
        ]),
      ),
      $html.div(
        toList([class$("block-content")]),
        toList([
          $html.div(toList([class$("block-title")]), toList([text(move.name)])),
          $html.div(
            toList([class$("block-meta")]),
            toList([
              $html.span(
                toList([]),
                toList([text(move_category_to_string(move.category))]),
              ),
              $html.span(
                toList([class$("block-meta-separator")]),
                toList([text("·")]),
              ),
              $html.span(
                toList([]),
                toList([
                  text(("Diff. " + $int.to_string(move.difficulty)) + "/10"),
                ]),
              ),
              $html.span(
                toList([class$("block-meta-separator")]),
                toList([text("·")]),
              ),
              $html.span(
                toList([]),
                toList([text($int.to_string(move.year_invented))]),
              ),
            ]),
          ),
          $html.div(
            toList([class$("block-description")]),
            toList([text(move.description)]),
          ),
          $html.div(
            toList([class$("block-tags")]),
            toList([
              $html.span(
                toList([class$("tag")]),
                toList([text(move_category_to_string(move.category))]),
              ),
            ]),
          ),
        ]),
      ),
    ]),
  );
}

function render_dancer_block(dancer) {
  let _block;
  let $ = dancer.era_end;
  if ($ === 0) {
    _block = $int.to_string(dancer.era_start) + "–present";
  } else {
    _block = ($int.to_string(dancer.era_start) + "–") + $int.to_string(
      dancer.era_end,
    );
  }
  let era_text = _block;
  let _block$1;
  let $1 = dancer.is_legend;
  if ($1) {
    _block$1 = $html.span(
      toList([class$("tag tag-accent")]),
      toList([text("Legend")]),
    );
  } else {
    _block$1 = $html.span(toList([class$("tag")]), toList([text("Active")]));
  }
  let tag = _block$1;
  return $html.div(
    toList([class$("block"), on_click(new UserClickedDancer(dancer))]),
    toList([
      $html.div(
        toList([class$("block-image")]),
        toList([
          $html.div(
            toList([class$("block-image-chrome")]),
            toList([
              $html.span(
                toList([class$("block-image-label")]),
                toList([text("Dancer")]),
              ),
              $html.div(
                toList([class$("block-image-value")]),
                toList([text(dancer.handle)]),
              ),
            ]),
          ),
        ]),
      ),
      $html.div(
        toList([class$("block-content")]),
        toList([
          $html.div(
            toList([class$("block-title")]),
            toList([text(dancer.handle)]),
          ),
          $html.div(
            toList([class$("block-meta")]),
            toList([
              $html.span(toList([]), toList([text(dancer.nationality)])),
              $html.span(
                toList([class$("block-meta-separator")]),
                toList([text("·")]),
              ),
              $html.span(toList([]), toList([text(era_text)])),
            ]),
          ),
          $html.div(
            toList([class$("block-description")]),
            toList([text(dancer.bio)]),
          ),
          $html.div(
            toList([class$("block-tags")]),
            toList([
              tag,
              $html.span(
                toList([class$("tag")]),
                toList([text(dancer.nationality)]),
              ),
            ]),
          ),
        ]),
      ),
    ]),
  );
}

function filter_events(model) {
  let _pipe = model.events;
  return $list.filter(
    _pipe,
    (e) => {
      let $ = model.search_query !== "";
      if ($) {
        let q = $string.lowercase(model.search_query);
        return ($string.contains($string.lowercase(e.name), q) || $string.contains(
          $string.lowercase(e.location),
          q,
        )) || $string.contains($string.lowercase(e.description), q);
      } else {
        return true;
      }
    },
  );
}

function filter_moves(model) {
  let _pipe = model.moves;
  let _pipe$1 = $list.filter(
    _pipe,
    (m) => {
      let $ = model.active_category !== "";
      if ($) {
        return move_category_to_string(m.category) === model.active_category;
      } else {
        return true;
      }
    },
  );
  return $list.filter(
    _pipe$1,
    (m) => {
      let $ = model.search_query !== "";
      if ($) {
        let q = $string.lowercase(model.search_query);
        return ($string.contains($string.lowercase(m.name), q) || $string.contains(
          $string.lowercase(move_category_to_string(m.category)),
          q,
        )) || $string.contains($string.lowercase(m.description), q);
      } else {
        return true;
      }
    },
  );
}

function filter_dancers(model) {
  let _pipe = model.dancers;
  let _pipe$1 = $list.filter(
    _pipe,
    (d) => {
      let $ = model.active_nationality !== "";
      if ($) {
        return d.nationality === model.active_nationality;
      } else {
        return true;
      }
    },
  );
  return $list.filter(
    _pipe$1,
    (d) => {
      let $ = model.search_query !== "";
      if ($) {
        let q = $string.lowercase(model.search_query);
        return (($string.contains($string.lowercase(d.handle), q) || $string.contains(
          $string.lowercase(d.nationality),
          q,
        )) || $string.contains($string.lowercase(d.crew), q)) || $string.contains(
          $string.lowercase(d.bio),
          q,
        );
      } else {
        return true;
      }
    },
  );
}

function render_grid_view(model) {
  let filtered_dancers = filter_dancers(model);
  let filtered_moves = filter_moves(model);
  let filtered_events = filter_events(model);
  let _block;
  let $ = model.grid_filter;
  if ($ instanceof AllEntities) {
    _block = $list.flatten(
      toList([
        $list.map(filtered_dancers, render_dancer_block),
        $list.map(filtered_moves, render_move_block),
        $list.map(filtered_events, render_event_block),
      ]),
    );
  } else if ($ instanceof DancersOnly) {
    _block = $list.map(filtered_dancers, render_dancer_block);
  } else if ($ instanceof MovesOnly) {
    _block = $list.map(filtered_moves, render_move_block);
  } else {
    _block = $list.map(filtered_events, render_event_block);
  }
  let blocks = _block;
  let $1 = $list.is_empty(blocks);
  if ($1) {
    return $html.div(
      toList([class$("content-stack")]),
      toList([
        render_intro_panel(
          "Pitch",
          "A minimal atlas for breaking culture",
          "Use one screen to explain the product: people, moves, events, and the connective tissue between them.",
          toList([
            render_metric_card(
              "Dancers",
              $int.to_string($list.length(model.dancers)),
            ),
            render_metric_card(
              "Moves",
              $int.to_string($list.length(model.moves)),
            ),
            render_metric_card(
              "Events",
              $int.to_string($list.length(model.events)),
            ),
            render_metric_card(
              "Channels",
              $int.to_string($list.length(model.channels)),
            ),
          ]),
        ),
        render_section_heading(
          "Archive",
          "No items matched the current filters. The structure is intact; the query is just too narrow.",
        ),
        render_empty_state("No items found matching your criteria."),
      ]),
    );
  } else {
    return $html.div(
      toList([class$("content-stack")]),
      toList([
        render_intro_panel(
          "Pitch",
          "A minimal atlas for breaking culture",
          "A calm, editorial overview of dancers, moves, events, and channels designed to explain the database at a glance.",
          toList([
            render_metric_card(
              "Dancers",
              $int.to_string($list.length(model.dancers)),
            ),
            render_metric_card(
              "Moves",
              $int.to_string($list.length(model.moves)),
            ),
            render_metric_card(
              "Events",
              $int.to_string($list.length(model.events)),
            ),
            render_metric_card("Visible", $int.to_string($list.length(blocks))),
          ]),
        ),
        render_section_heading(
          "Archive",
          grid_filter_label(model.grid_filter) + " surfaced through search, nationality, and move filters.",
        ),
        $html.div(toList([class$("block-grid")]), blocks),
      ]),
    );
  }
}

function render_loading_state() {
  return $html.div(
    toList([class$("loading-state")]),
    toList([
      $html.div(toList([class$("loading-spinner")]), toList([])),
      $html.p(toList([]), toList([text("Loading from Rails API...")])),
      $html.p(
        toList([class$("text-muted")]),
        toList([text("Ensure Rails is running on port 3001")]),
      ),
    ]),
  );
}

function render_content(model) {
  let $ = model.is_loading;
  if ($) {
    return render_loading_state();
  } else {
    let $1 = model.view;
    if ($1 instanceof GridView) {
      return render_grid_view(model);
    } else if ($1 instanceof TimelineView) {
      return render_timeline_view(model);
    } else {
      return render_channel_view(model);
    }
  }
}

function render_sidebar_section(title, items) {
  return $html.div(
    toList([class$("sidebar-section")]),
    toList([
      $html.div(toList([class$("sidebar-title")]), toList([text(title)])),
      $html.div(toList([class$("filter-list")]), items),
    ]),
  );
}

function render_stat_chip(label, count) {
  return $html.div(
    toList([class$("filter-chip")]),
    toList([
      text(label),
      $html.span(
        toList([class$("filter-count")]),
        toList([text($int.to_string(count))]),
      ),
    ]),
  );
}

function render_filter_chip(label, is_active, msg) {
  let _block;
  if (is_active) {
    _block = "filter-chip active";
  } else {
    _block = "filter-chip";
  }
  let chip_class = _block;
  return $html.div(
    toList([class$(chip_class), on_click(msg)]),
    toList([text(label)]),
  );
}

function get_move_categories(moves) {
  let _pipe = moves;
  let _pipe$1 = $list.group(
    _pipe,
    (m) => { return move_category_to_string(m.category); },
  );
  let _pipe$2 = $dict.to_list(_pipe$1);
  let _pipe$3 = $list.map(
    _pipe$2,
    (pair) => { return [pair[0], $list.length(pair[1])]; },
  );
  return $list.sort(_pipe$3, (a, b) => { return $int.compare(b[1], a[1]); });
}

function get_nationalities(dancers) {
  let _pipe = dancers;
  let _pipe$1 = $list.group(_pipe, (d) => { return d.nationality; });
  let _pipe$2 = $dict.to_list(_pipe$1);
  let _pipe$3 = $list.map(
    _pipe$2,
    (pair) => { return [pair[0], $list.length(pair[1])]; },
  );
  return $list.sort(_pipe$3, (a, b) => { return $int.compare(b[1], a[1]); });
}

function render_sidebar(model) {
  let nationalities = get_nationalities(model.dancers);
  let categories = get_move_categories(model.moves);
  return $html.aside(
    toList([class$("sidebar")]),
    toList([
      render_sidebar_section(
        "View",
        toList([
          render_filter_chip(
            "All",
            model.grid_filter instanceof AllEntities,
            new UserClickedGridFilter(new AllEntities()),
          ),
          render_filter_chip(
            "Dancers",
            model.grid_filter instanceof DancersOnly,
            new UserClickedGridFilter(new DancersOnly()),
          ),
          render_filter_chip(
            "Moves",
            model.grid_filter instanceof MovesOnly,
            new UserClickedGridFilter(new MovesOnly()),
          ),
          render_filter_chip(
            "Events",
            model.grid_filter instanceof EventsOnly,
            new UserClickedGridFilter(new EventsOnly()),
          ),
        ]),
      ),
      render_sidebar_section(
        "Nationality",
        $list.map(
          nationalities,
          (n) => {
            let is_active = model.active_nationality === n[0];
            return render_filter_chip(
              ((n[0] + " (") + $int.to_string(n[1])) + ")",
              is_active,
              new UserClickedNationality(n[0]),
            );
          },
        ),
      ),
      render_sidebar_section(
        "Move Category",
        $list.map(
          categories,
          (c) => {
            let is_active = model.active_category === c[0];
            return render_filter_chip(
              ((c[0] + " (") + $int.to_string(c[1])) + ")",
              is_active,
              new UserClickedCategory(c[0]),
            );
          },
        ),
      ),
      render_sidebar_section(
        "Statistics",
        toList([
          render_stat_chip("Dancers", $list.length(model.dancers)),
          render_stat_chip("Moves", $list.length(model.moves)),
          render_stat_chip("Events", $list.length(model.events)),
          render_stat_chip("Connections", $list.length(model.connections)),
        ]),
      ),
      (() => {
        let $ = model.api_error;
        if ($ instanceof Some) {
          return render_sidebar_section(
            "API",
            toList([
              $html.div(
                toList([class$("api-fallback-notice")]),
                toList([
                  $html.p(toList([]), toList([text("Rails API unavailable.")])),
                  $html.button(
                    toList([
                      class$("btn btn-secondary btn-sm"),
                      on_click(new UseStaticData()),
                    ]),
                    toList([text("Use static data")]),
                  ),
                ]),
              ),
            ]),
          );
        } else {
          return $element.none();
        }
      })(),
    ]),
  );
}

function render_theme_button(label, theme, current) {
  let _block;
  let $ = isEqual(theme, current);
  if ($) {
    _block = "btn btn-secondary active";
  } else {
    _block = "btn btn-secondary";
  }
  let btn_class = _block;
  return $html.button(
    toList([class$(btn_class), on_click(new UserClickedTheme(theme))]),
    toList([text(label)]),
  );
}

function render_view_button(label, view, current) {
  let _block;
  let $ = isEqual(view, current);
  if ($) {
    _block = "btn btn-secondary active";
  } else {
    _block = "btn btn-secondary";
  }
  let btn_class = _block;
  return $html.button(
    toList([class$(btn_class), on_click(new UserClickedView(view))]),
    toList([text(label)]),
  );
}

function render_header(model) {
  return $html.header(
    toList([class$("app-header")]),
    toList([
      $html.div(
        toList([class$("logo-lockup")]),
        toList([
          $html.div(
            toList([class$("logo")]),
            toList([
              text("BREAKING"),
              $html.span(toList([]), toList([text("DB")])),
            ]),
          ),
          $html.p(
            toList([class$("logo-caption")]),
            toList([
              text("Reference manual for movement, lineage, and scene memory"),
            ]),
          ),
        ]),
      ),
      $html.div(
        toList([class$("search-bar")]),
        toList([
          $html.input(
            toList([
              class$("search-input"),
              type_("text"),
              placeholder("Search dancers, moves, events, nationalities..."),
              value(model.search_query),
              on_input((var0) => { return new UserTypedSearch(var0); }),
            ]),
          ),
        ]),
      ),
      $html.nav(
        toList([class$("header-actions")]),
        toList([
          render_view_button("Grid", new GridView(), model.view),
          render_view_button("Timeline", new TimelineView(), model.view),
          render_view_button("Channels", new ChannelView(), model.view),
        ]),
      ),
      $html.div(
        toList([
          class$("theme-toggle"),
          $attribute.attribute("aria-label", "Color theme"),
        ]),
        toList([
          render_theme_button("Light", new LightTheme(), model.theme),
          render_theme_button("Dark", new DarkTheme(), model.theme),
        ]),
      ),
    ]),
  );
}

function theme_class(theme) {
  if (theme instanceof LightTheme) {
    return "theme-light";
  } else {
    return "theme-dark";
  }
}

export function view(model) {
  return $html.div(
    toList([class$("app-shell " + theme_class(model.theme))]),
    toList([
      render_header(model),
      $html.div(
        toList([class$("main-layout")]),
        toList([
          render_sidebar(model),
          $html.main(
            toList([class$("content-area")]),
            toList([
              $html.div(
                toList([class$("content-max-width")]),
                toList([render_content(model)]),
              ),
            ]),
          ),
        ]),
      ),
      render_status_bar(model),
      (() => {
        let $ = model.selected_dancer;
        if ($ instanceof Some) {
          let dancer = $[0];
          return render_dancer_modal(model, dancer);
        } else {
          return $element.none();
        }
      })(),
    ]),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      1023,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 36063,
        end: 36112,
        pattern_start: 36074,
        pattern_end: 36079
      }
    )
  }
  return $;
}
