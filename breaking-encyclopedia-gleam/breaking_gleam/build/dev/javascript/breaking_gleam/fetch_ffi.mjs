/**
 * Breaking Encyclopedia — Fetch FFI for Gleam → Rails API bridge
 * Wraps browser fetch() for use in Gleam/Lustre effects
 */

export function fetch_json(url, on_success, on_error) {
  fetch(url)
    .then(function(response) {
      if (!response.ok) {
        throw new Error("HTTP " + response.status + ": " + response.statusText);
      }
      return response.json();
    })
    .then(function(data) {
      on_success(data);
    })
    .catch(function(err) {
      on_error(err.toString());
    });
}
