import * as $dynamic from "../gleam_stdlib/gleam/dynamic.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import { fetch_json as do_fetch_json } from "./fetch_ffi.mjs";

/**
 * Fetch JSON from a URL and dispatch a message on completion
 */
export function fetch_json(url, on_success, on_error) {
  return $effect.from(
    (dispatch) => {
      return do_fetch_json(
        url,
        (data) => { return dispatch(on_success(data)); },
        (err) => { return dispatch(on_error(err)); },
      );
    },
  );
}
