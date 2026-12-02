//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src\\app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, drawings, active_name, shape_slider, speed, line_color) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.drawings = drawings;
    this.active_name = active_name;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.line_color = line_color;
  }
}
export const Model$Model = (source, code_open, output, drawings, active_name, shape_slider, speed, line_color) =>
  new Model(source,
  code_open,
  output,
  drawings,
  active_name,
  shape_slider,
  speed,
  line_color);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$3 = (value) => value.drawings;
export const Model$Model$active_name = (value) => value.active_name;
export const Model$Model$4 = (value) => value.active_name;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$5 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$6 = (value) => value.speed;
export const Model$Model$line_color = (value) => value.line_color;
export const Model$Model$7 = (value) => value.line_color;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SetPalette extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetPalette = ($0) => new SetPalette($0);
export const Msg$isSetPalette = (value) => value instanceof SetPalette;
export const Msg$SetPalette$0 = (value) => value[0];

export class DownloadPng extends $CustomType {}
export const Msg$DownloadPng$const = new DownloadPng();
export const Msg$DownloadPng = () => Msg$DownloadPng$const;
export const Msg$isDownloadPng = (value) => value instanceof DownloadPng;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class SetPlayback extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetPlayback = ($0) => new SetPlayback($0);
export const Msg$isSetPlayback = (value) => value instanceof SetPlayback;
export const Msg$SetPlayback$0 = (value) => value[0];

export class ResetClock extends $CustomType {}
export const Msg$ResetClock$const = new ResetClock();
export const Msg$ResetClock = () => Msg$ResetClock$const;
export const Msg$isResetClock = (value) => value instanceof ResetClock;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const default_line_color = "#89ddff";

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const new_drawing_option = "__new_drawing__";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function render_paths(paths, line_color) {
  return $list.map(
    paths,
    (path) => { return $render.render_path(path, line_color); },
  );
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function evaluate(shape_slider, source, line_color) {
  let $ = run_source(shape_slider, source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return ["", render_paths(paths, line_color)];
  } else {
    let message = $[0];
    return [message, $List$Empty$const];
  }
}

function source_for(drawings, name) {
  let $ = $data.find(drawings, name);
  if ($ instanceof Ok) {
    let drawing = $[0];
    return drawing.source;
  } else {
    return default_code;
  }
}

export function init(_) {
  let $ = $data.load($examples.all);
  let drawings = $[0];
  let active_name = $[1];
  let source = source_for(drawings, active_name);
  let $1 = evaluate(10, source, default_line_color);
  let output = $1[0];
  let paths = $1[1];
  let model = new Model(
    source,
    true,
    output,
    drawings,
    active_name,
    10,
    1.0,
    default_line_color,
  );
  return [
    model,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from(
            (_) => {
              $data.save(drawings, active_name);
              $render.set_speed(1.0);
              return $render.set_drawing(paths);
            },
          ),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function save_effect(drawings, name) {
  return $effect.from((_) => { return $data.save(drawings, name); });
}

function draw_effect(paths) {
  return $effect.from((_) => { return $render.set_drawing(paths); });
}

function replace_source(drawings, active_name, source) {
  return $list.map(
    drawings,
    (drawing) => {
      let $ = drawing.name === active_name;
      if ($) {
        return new $data.Drawing(drawing.name, source);
      } else {
        return drawing;
      }
    },
  );
}

function switch_drawing(model, name, source) {
  let $ = evaluate(model.shape_slider, source, model.line_color);
  let output = $[0];
  let paths = $[1];
  let drawings = replace_source(model.drawings, model.active_name, model.source);
  let next = new Model(
    source,
    model.code_open,
    output,
    drawings,
    name,
    model.shape_slider,
    model.speed,
    model.line_color,
  );
  return [
    next,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          draw_effect(paths),
          listPrepend(save_effect(drawings, name), $List$Empty$const),
        ),
      ),
    ),
  ];
}

function create_drawing(model) {
  let name = $data.prompt_drawing_name();
  let $ = name === "";
  if ($) {
    return [model, $effect.none()];
  } else {
    let $1 = $data.find(model.drawings, name);
    if ($1 instanceof Ok) {
      let existing = $1[0];
      return switch_drawing(model, existing.name, existing.source);
    } else {
      let drawings = $list.append(
        model.drawings,
        listPrepend(new $data.Drawing(name, default_code), $List$Empty$const),
      );
      let $2 = evaluate(model.shape_slider, default_code, model.line_color);
      let output = $2[0];
      let paths = $2[1];
      let next = new Model(
        default_code,
        model.code_open,
        output,
        drawings,
        name,
        model.shape_slider,
        model.speed,
        model.line_color,
      );
      return [
        next,
        $effect.batch(
          listPrepend(
            $editor.mount(default_code, (var0) => { return new SetCode(var0); }),
            listPrepend(
              draw_effect(paths),
              listPrepend(save_effect(drawings, name), $List$Empty$const),
            ),
          ),
        ),
      ];
    }
  }
}

function select_drawing(model, name) {
  let $ = name === new_drawing_option;
  if ($) {
    return create_drawing(model);
  } else {
    let $1 = $data.find(model.drawings, name);
    if ($1 instanceof Ok) {
      let drawing = $1[0];
      return switch_drawing(model, drawing.name, drawing.source);
    } else {
      return [model, $effect.none()];
    }
  }
}

function parse_speed(value) {
  let $ = $float.parse(value);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $int.parse(value);
    return $result.map(_pipe, $int.to_float);
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let source = msg[0];
    let $ = evaluate(model.shape_slider, source, model.line_color);
    let output = $[0];
    let paths = $[1];
    let drawings = replace_source(model.drawings, model.active_name, source);
    let next = new Model(
      source,
      model.code_open,
      output,
      drawings,
      model.active_name,
      model.shape_slider,
      model.speed,
      model.line_color,
    );
    return [
      next,
      $effect.batch(
        listPrepend(
          draw_effect(paths),
          listPrepend(
            save_effect(drawings, model.active_name),
            $List$Empty$const,
          ),
        ),
      ),
    ];
  } else if (msg instanceof SetShape) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let shape_slider = $[0];
      let $1 = evaluate(shape_slider, model.source, model.line_color);
      let output = $1[0];
      let paths = $1[1];
      return [
        new Model(
          model.source,
          model.code_open,
          output,
          model.drawings,
          model.active_name,
          shape_slider,
          model.speed,
          model.line_color,
        ),
        draw_effect(paths),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let $ = parse_speed(value);
    if ($ instanceof Ok) {
      let speed = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.drawings,
          model.active_name,
          model.shape_slider,
          speed,
          model.line_color,
        ),
        $effect.from((_) => { return $render.set_speed(speed); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetPalette) {
    let line_color = msg[0];
    let $ = evaluate(model.shape_slider, model.source, line_color);
    let output = $[0];
    let paths = $[1];
    return [
      new Model(
        model.source,
        model.code_open,
        output,
        model.drawings,
        model.active_name,
        model.shape_slider,
        model.speed,
        line_color,
      ),
      draw_effect(paths),
    ];
  } else if (msg instanceof DownloadPng) {
    return [model, $effect.from((_) => { return $render.download_png(); })];
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    return select_drawing(model, name);
  } else if (msg instanceof SetPlayback) {
    let speed = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.drawings,
        model.active_name,
        model.shape_slider,
        speed,
        model.line_color,
      ),
      $effect.from((_) => { return $render.set_speed(speed); }),
    ];
  } else if (msg instanceof ResetClock) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.output,
        model.drawings,
        model.active_name,
        model.shape_slider,
        model.speed,
        model.line_color,
      ),
      $effect.none(),
    ];
  }
}

function palette_options() {
  return listPrepend(
    ["Sky", "#89ddff"],
    listPrepend(
      ["Coral", "#ff6b6b"],
      listPrepend(
        ["Gold", "#ffd166"],
        listPrepend(
          ["Mint", "#06d6a0"],
          listPrepend(["Violet", "#c77dff"], $List$Empty$const),
        ),
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("control-panel"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.class$("slider-control"), $List$Empty$const),
        listPrepend(
          $html.text("Shape: " + $int.to_string(model.shape_slider)),
          listPrepend(
            $html.input(
              listPrepend(
                $attr.type_("range"),
                listPrepend(
                  $attr.min("0"),
                  listPrepend(
                    $attr.max("100"),
                    listPrepend(
                      $attr.step("1"),
                      listPrepend(
                        $attr.value($int.to_string(model.shape_slider)),
                        listPrepend(
                          $attr.attribute("data-test-id", "shape-slider"),
                          listPrepend(
                            $event.on_input(
                              (var0) => { return new SetShape(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("slider-control"), $List$Empty$const),
          listPrepend(
            $html.text("Speed: " + $float.to_string(model.speed)),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.min("-2"),
                    listPrepend(
                      $attr.max("2"),
                      listPrepend(
                        $attr.step("0.1"),
                        listPrepend(
                          $attr.value($float.to_string(model.speed)),
                          listPrepend(
                            $attr.attribute("data-test-id", "speed-slider"),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetSpeed(var0); },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("playback-controls"), $List$Empty$const),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $event.on_click(new SetPlayback(1.0)),
                    $List$Empty$const,
                  ),
                ),
                listPrepend($html.text("Play"), $List$Empty$const),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$("icon-btn"),
                    listPrepend(
                      $event.on_click(new SetPlayback(0.0)),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend($html.text("Pause"), $List$Empty$const),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.class$("icon-btn"),
                      listPrepend(
                        $event.on_click(Msg$ResetClock$const),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend($html.text("Reset"), $List$Empty$const),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend(
            $html.label(
              listPrepend($attr.class$("control-label"), $List$Empty$const),
              listPrepend(
                $html.text("Line color"),
                listPrepend(
                  $html.select(
                    listPrepend(
                      $attr.class$("palette-select"),
                      listPrepend(
                        $event.on_change(
                          (var0) => { return new SetPalette(var0); },
                        ),
                        $List$Empty$const,
                      ),
                    ),
                    $list.map(
                      palette_options(),
                      (option) => {
                        let name = option[0];
                        let color = option[1];
                        return $html.option(
                          listPrepend(
                            $attr.value(color),
                            listPrepend(
                              $attr.selected(color === model.line_color),
                              $List$Empty$const,
                            ),
                          ),
                          name,
                        );
                      },
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $event.on_click(Msg$DownloadPng$const),
                    $List$Empty$const,
                  ),
                ),
                listPrepend($html.text("Download PNG"), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

function view_library(model) {
  return $html.div(
    listPrepend($attr.class$("library-bar"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.class$("control-label"), $List$Empty$const),
        listPrepend(
          $html.text("Drawing"),
          listPrepend(
            $html.select(
              listPrepend(
                $attr.class$("drawing-select"),
                listPrepend(
                  $attr.attribute("data-test-id", "drawing-select"),
                  listPrepend(
                    $event.on_change(
                      (var0) => { return new SelectDrawing(var0); },
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              $list.append(
                $list.map(
                  model.drawings,
                  (drawing) => {
                    return $html.option(
                      listPrepend(
                        $attr.value(drawing.name),
                        listPrepend(
                          $attr.selected(drawing.name === model.active_name),
                          $List$Empty$const,
                        ),
                      ),
                      drawing.name,
                    );
                  },
                ),
                listPrepend(
                  $html.option(
                    listPrepend(
                      $attr.value(new_drawing_option),
                      $List$Empty$const,
                    ),
                    "New drawing...",
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      $List$Empty$const,
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_library(model),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("canvas-stage"), $List$Empty$const),
            listPrepend(
              $html.canvas(
                listPrepend(
                  $attr.id("animation-canvas"),
                  listPrepend($attr.class$("canvas"), $List$Empty$const),
                ),
              ),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            view_controls(model),
            listPrepend(
              $html.pre(
                listPrepend($attr.class$("output"), $List$Empty$const),
                listPrepend($html.text(model.output), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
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
      435,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 12441,
        end: 12490,
        pattern_start: 12452,
        pattern_end: 12457
      }
    )
  }
  return undefined;
}
