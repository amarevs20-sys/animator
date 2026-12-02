//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import errors
import examples
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = ""

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code =
  "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

const new_drawing_option = "__new_drawing__"

const default_line_color = "#89ddff"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    source: String,
    code_open: Bool,
    output: String,
    drawings: List(data.Drawing),
    active_name: String,
    shape_slider: Int,
    speed: Float,
    line_color: String,
  )
}

pub type Msg {
  SetCode(String)
  SetShape(String)
  SetSpeed(String)
  SetPalette(String)
  DownloadPng
  SelectDrawing(String)
  SetPlayback(Float)
  ResetClock
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let #(drawings, active_name) = data.load(examples.all)
  let source = source_for(drawings, active_name)
  let #(output, paths) = evaluate(10, source, default_line_color)
  let model =
    Model(
      source:,
      code_open: True,
      output:,
      drawings:,
      active_name:,
      shape_slider: 10,
      speed: 1.0,
      line_color: default_line_color,
    )
  #(
    model,
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(_) {
        data.save(drawings, active_name)
        render.set_speed(1.0)
        render.set_drawing(paths)
      }),
    ]),
  )
}

fn evaluate(
  shape_slider: Int,
  source: String,
  line_color: String,
) -> #(String, List(render.RenderPath)) {
  case run_source(shape_slider, source) {
    Ok(paths) -> #("", render_paths(paths, line_color))
    Error(message) -> #(message, [])
  }
}

// Parse and evaluate a draw function at the given shape-slider value.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(message) -> Error(message)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      |> result.map_error(errors.error_message)
  }
}

fn render_paths(
  paths: List(Path),
  line_color: String,
) -> List(render.RenderPath) {
  list.map(paths, fn(path) { render.render_path(path, line_color) })
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    SetCode(source) -> {
      let #(output, paths) =
        evaluate(model.shape_slider, source, model.line_color)
      let drawings = replace_source(model.drawings, model.active_name, source)
      let next = Model(..model, source:, output:, drawings:)
      #(
        next,
        effect.batch([
          draw_effect(paths),
          save_effect(drawings, model.active_name),
        ]),
      )
    }

    SetShape(value) ->
      case int.parse(value) {
        Ok(shape_slider) -> {
          let #(output, paths) =
            evaluate(shape_slider, model.source, model.line_color)
          #(Model(..model, shape_slider:, output:), draw_effect(paths))
        }
        Error(_) -> #(model, effect.none())
      }

    SetSpeed(value) ->
      case parse_speed(value) {
        Ok(speed) -> #(
          Model(..model, speed:),
          effect.from(fn(_) { render.set_speed(speed) }),
        )
        Error(_) -> #(model, effect.none())
      }

    SetPalette(line_color) -> {
      let #(output, paths) =
        evaluate(model.shape_slider, model.source, line_color)
      #(Model(..model, line_color:, output:), draw_effect(paths))
    }

    DownloadPng -> #(model, effect.from(fn(_) { render.download_png() }))

    SetPlayback(speed) -> #(
      Model(..model, speed:),
      effect.from(fn(_) { render.set_speed(speed) }),
    )

    ResetClock -> #(model, effect.from(fn(_) { render.reset_clock() }))

    SelectDrawing(name) -> select_drawing(model, name)
  }
}

fn parse_speed(value: String) -> Result(Float, Nil) {
  case float.parse(value) {
    Ok(speed) -> Ok(speed)
    Error(_) -> int.parse(value) |> result.map(int.to_float)
  }
}

fn select_drawing(model: Model, name: String) -> #(Model, Effect(Msg)) {
  case name == new_drawing_option {
    True -> create_drawing(model)
    False ->
      case data.find(model.drawings, name) {
        Ok(drawing) -> switch_drawing(model, drawing.name, drawing.source)
        Error(_) -> #(model, effect.none())
      }
  }
}

fn create_drawing(model: Model) -> #(Model, Effect(Msg)) {
  let name = data.prompt_drawing_name()
  case name == "" {
    True -> #(model, effect.none())
    False ->
      case data.find(model.drawings, name) {
        Ok(existing) -> switch_drawing(model, existing.name, existing.source)
        Error(_) -> {
          let drawings =
            list.append(model.drawings, [
              data.Drawing(name: name, source: default_code),
            ])
          let #(output, paths) =
            evaluate(model.shape_slider, default_code, model.line_color)
          let next =
            Model(
              ..model,
              source: default_code,
              output:,
              drawings:,
              active_name: name,
            )
          #(
            next,
            effect.batch([
              editor.mount(default_code, SetCode),
              draw_effect(paths),
              save_effect(drawings, name),
            ]),
          )
        }
      }
  }
}

fn switch_drawing(
  model: Model,
  name: String,
  source: String,
) -> #(Model, Effect(Msg)) {
  let #(output, paths) = evaluate(model.shape_slider, source, model.line_color)
  let drawings = replace_source(model.drawings, model.active_name, model.source)
  let next = Model(..model, source:, output:, drawings:, active_name: name)
  #(
    next,
    effect.batch([
      editor.mount(source, SetCode),
      draw_effect(paths),
      save_effect(drawings, name),
    ]),
  )
}

fn replace_source(
  drawings: List(data.Drawing),
  active_name: String,
  source: String,
) -> List(data.Drawing) {
  list.map(drawings, fn(drawing) {
    case drawing.name == active_name {
      True -> data.Drawing(..drawing, source:)
      False -> drawing
    }
  })
}

fn source_for(drawings: List(data.Drawing), name: String) -> String {
  case data.find(drawings, name) {
    Ok(drawing) -> drawing.source
    Error(_) -> default_code
  }
}

fn draw_effect(paths: List(render.RenderPath)) -> Effect(Msg) {
  effect.from(fn(_) { render.set_drawing(paths) })
}

fn save_effect(drawings: List(data.Drawing), name: String) -> Effect(Msg) {
  effect.from(fn(_) { data.save(drawings, name) })
}

// ── View ───────────────────────────────────────────────────────────────────────

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    view_library(model),
    html.div([attr.class("canvas-stage")], [
      html.canvas([
        attr.id("animation-canvas"),
        attr.class("canvas"),
      ]),
    ]),
    view_controls(model),
    html.pre([attr.class("output")], [html.text(model.output)]),
  ])
}

fn view_library(model: Model) -> Element(Msg) {
  html.div([attr.class("library-bar")], [
    html.label([attr.class("control-label")], [
      html.text("Drawing"),
      html.select(
        [
          attr.class("drawing-select"),
          attr.attribute("data-test-id", "drawing-select"),
          event.on_change(SelectDrawing),
        ],
        list.append(
          list.map(model.drawings, fn(drawing) {
            html.option(
              [
                attr.value(drawing.name),
                attr.selected(drawing.name == model.active_name),
              ],
              drawing.name,
            )
          }),
          [
            html.option([attr.value(new_drawing_option)], "New drawing..."),
          ],
        ),
      ),
    ]),
  ])
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("control-panel")], [
    html.label([attr.class("slider-control")], [
      html.text("Shape: " <> int.to_string(model.shape_slider)),
      html.input([
        attr.type_("range"),
        attr.min("0"),
        attr.max("100"),
        attr.step("1"),
        attr.value(int.to_string(model.shape_slider)),
        attr.attribute("data-test-id", "shape-slider"),
        event.on_input(SetShape),
      ]),
    ]),
    html.label([attr.class("slider-control")], [
      html.text("Speed: " <> float.to_string(model.speed)),
      html.input([
        attr.type_("range"),
        attr.min("-2"),
        attr.max("2"),
        attr.step("0.1"),
        attr.value(float.to_string(model.speed)),
        attr.attribute("data-test-id", "speed-slider"),
        event.on_input(SetSpeed),
      ]),
    ]),
    html.div([attr.class("playback-controls")], [
      html.button([attr.class("icon-btn"), event.on_click(SetPlayback(1.0))], [
        html.text("Play"),
      ]),
      html.button([attr.class("icon-btn"), event.on_click(SetPlayback(0.0))], [
        html.text("Pause"),
      ]),
      html.button([attr.class("icon-btn"), event.on_click(ResetClock)], [
        html.text("Reset"),
      ]),
    ]),
    html.label([attr.class("control-label")], [
      html.text("Line color"),
      html.select(
        [
          attr.class("palette-select"),
          event.on_change(SetPalette),
        ],
        list.map(palette_options(), fn(option) {
          let #(name, color) = option
          html.option(
            [
              attr.value(color),
              attr.selected(color == model.line_color),
            ],
            name,
          )
        }),
      ),
    ]),
    html.button([attr.class("icon-btn"), event.on_click(DownloadPng)], [
      html.text("Download PNG"),
    ]),
  ])
}

fn palette_options() -> List(#(String, String)) {
  [
    #("Sky", "#89ddff"),
    #("Coral", "#ff6b6b"),
    #("Gold", "#ffd166"),
    #("Mint", "#06d6a0"),
    #("Violet", "#c77dff"),
  ]
}

fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
