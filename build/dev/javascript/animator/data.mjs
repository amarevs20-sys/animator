//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Drawing extends $CustomType {
  constructor(name, source) {
    super();
    this.name = name;
    this.source = source;
  }
}
export const Drawing$Drawing = (name, source) => new Drawing(name, source);
export const Drawing$isDrawing = (value) => value instanceof Drawing;
export const Drawing$Drawing$name = (value) => value.name;
export const Drawing$Drawing$0 = (value) => value.name;
export const Drawing$Drawing$source = (value) => value.source;
export const Drawing$Drawing$1 = (value) => value.source;

const library_key = "animator-drawing-library";

function use_defaults(defaults) {
  let drawings = $list.map(
    defaults,
    (example) => { return new Drawing(example[0], example[1]); },
  );
  if (drawings instanceof $Empty) {
    return [$List$Empty$const, ""];
  } else {
    let first = drawings.head;
    return [drawings, first.name];
  }
}

export function find(loop$drawings, loop$name) {
  while (true) {
    let drawings = loop$drawings;
    let name = loop$name;
    if (drawings instanceof $Empty) {
      return new Error(undefined);
    } else {
      let drawing = drawings.head;
      let rest = drawings.tail;
      let $ = drawing.name === name;
      if ($) {
        return new Ok(drawing);
      } else {
        loop$drawings = rest;
        loop$name = name;
      }
    }
  }
}

function drawing_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success(new Drawing(name, source)); },
      );
    },
  );
}

function library_decoder() {
  return $decode.field(
    "drawings",
    $decode.list(drawing_decoder()),
    (drawings) => {
      return $decode.field(
        "selected",
        $decode.string,
        (selected) => { return $decode.success([drawings, selected]); },
      );
    },
  );
}

/**
 * Restore the saved library, or the provided examples if none can be read.
 */
export function load(defaults) {
  let $ = storage_get(library_key);
  if ($ instanceof Ok) {
    let saved = $[0];
    let $1 = $json.parse(saved, library_decoder());
    if ($1 instanceof Ok) {
      let drawings = $1[0][0];
      let selected = $1[0][1];
      let $2 = find(drawings, selected);
      if ($2 instanceof Ok) {
        return [drawings, selected];
      } else {
        return use_defaults(defaults);
      }
    } else {
      return use_defaults(defaults);
    }
  } else {
    return use_defaults(defaults);
  }
}

/**
 * Persist every drawing and the name of the one currently open.
 */
export function save(drawings, selected) {
  let encoded = $json.object(
    listPrepend(
      [
        "drawings",
        $json.array(
          drawings,
          (drawing) => {
            return $json.object(
              listPrepend(
                ["name", $json.string(drawing.name)],
                listPrepend(
                  ["source", $json.string(drawing.source)],
                  $List$Empty$const,
                ),
              ),
            );
          },
        ),
      ],
      listPrepend(["selected", $json.string(selected)], $List$Empty$const),
    ),
  );
  return storage_set(library_key, $json.to_string(encoded));
}
