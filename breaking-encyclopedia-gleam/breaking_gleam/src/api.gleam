// ============================================================================
// API Bridge — Gleam/Lustre HTTP client for Rails backend
// ============================================================================

import gleam/dynamic.{type Dynamic}
import lustre/effect.{type Effect}

/// FFI to JavaScript fetch()
@external(javascript, "./fetch_ffi.mjs", "fetch_json")
fn do_fetch_json(
  url: String,
  on_success: fn(Dynamic) -> Nil,
  on_error: fn(String) -> Nil,
) -> Nil

/// Fetch JSON from a URL and dispatch a message on completion
pub fn fetch_json(
  url: String,
  on_success: fn(Dynamic) -> msg,
  on_error: fn(String) -> msg,
) -> Effect(msg) {
  effect.from(fn(dispatch) {
    do_fetch_json(
      url,
      fn(data) { dispatch(on_success(data)) },
      fn(err) { dispatch(on_error(err)) },
    )
  })
}
