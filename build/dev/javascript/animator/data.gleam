//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import gleam/dynamic/decode
import gleam/json
import gleam/list

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

// ── Drawing library ──────────────────────────────────────────────────────────

pub type Drawing {
  Drawing(name: String, source: String)
}

const library_key = "animator-drawing-library"

/// Restore the saved library, or the provided examples if none can be read.
pub fn load(defaults: List(#(String, String))) -> #(List(Drawing), String) {
  case storage_get(library_key) {
    Ok(saved) ->
      case json.parse(saved, library_decoder()) {
        Ok(#(drawings, selected)) ->
          case find(drawings, selected) {
            Ok(_) -> #(drawings, selected)
            Error(_) -> use_defaults(defaults)
          }
        Error(_) -> use_defaults(defaults)
      }
    Error(_) -> use_defaults(defaults)
  }
}

/// Persist every drawing and the name of the one currently open.
pub fn save(drawings: List(Drawing), selected: String) -> Nil {
  let encoded =
    json.object([
      #(
        "drawings",
        json.array(drawings, fn(drawing) {
          json.object([
            #("name", json.string(drawing.name)),
            #("source", json.string(drawing.source)),
          ])
        }),
      ),
      #("selected", json.string(selected)),
    ])
  storage_set(library_key, json.to_string(encoded))
}

pub fn find(drawings: List(Drawing), name: String) -> Result(Drawing, Nil) {
  case drawings {
    [] -> Error(Nil)
    [drawing, ..rest] ->
      case drawing.name == name {
        True -> Ok(drawing)
        False -> find(rest, name)
      }
  }
}

fn use_defaults(defaults: List(#(String, String))) -> #(List(Drawing), String) {
  let drawings =
    list.map(defaults, fn(example) {
      Drawing(name: example.0, source: example.1)
    })
  case drawings {
    [first, ..] -> #(drawings, first.name)
    [] -> #([], "")
  }
}

fn library_decoder() -> decode.Decoder(#(List(Drawing), String)) {
  use drawings <- decode.field("drawings", decode.list(drawing_decoder()))
  use selected <- decode.field("selected", decode.string)
  decode.success(#(drawings, selected))
}

fn drawing_decoder() -> decode.Decoder(Drawing) {
  use name <- decode.field("name", decode.string)
  use source <- decode.field("source", decode.string)
  decode.success(Drawing(name:, source:))
}
