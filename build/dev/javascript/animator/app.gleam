//// Animator -- an application for program-generated drawings.

import builtins
import drawing
import editor
import errors
import examples
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import library_store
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
pub const public_url = "https://omar22syed.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code =
  "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    output: String,
    shape_slider: Int,
    speed: Float,
    drawings: List(#(String, String)),
    selected: String,
    new_name: String,
  )
}

pub type Msg {
  SetCode(String)

  // Layout controls
  ToggleCode
  SetShape(String)
  SetSpeed(String)
  ResetAnimation
  SelectDrawing(String)
  SetNewName(String)
  CreateDrawing
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let saved = library_store.load()

  let drawings = case saved {
    [] -> examples.all
    _ -> saved
  }

  let wanted = library_store.load_selected()

  let #(selected, source) = case list.key_find(drawings, wanted) {
    Ok(code) -> #(wanted, code)
    Error(_) ->
      case drawings {
        [#(name, code), ..] -> #(name, code)
        [] -> #("untitled", default_code)
      }
  }

  #(
    Model(
      source: source,
      code_open: True,
      output: "",
      shape_slider: 10,
      speed: 1.0,
      drawings: drawings,
      selected: selected,
      new_name: "",
    ),
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
    ]),
  )
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

fn draw_paths(paths: List(Path), speed: Float) -> Effect(Msg) {
  effect.from(fn(_dispatch) {
    let rendered =
      list.map(paths, fn(path) { render.render_path(path, "#2563eb") })
    render.set_drawing(rendered)
    render.reset_clock()
    render.set_speed(speed)
  })
}

fn set_animation_speed(speed: Float) -> Effect(Msg) {
  effect.from(fn(_dispatch) { render.set_speed(speed) })
}

fn restart_animation() -> Effect(Msg) {
  effect.from(fn(_dispatch) { render.reset_clock() })
}

fn evaluate_code(model: Model, source: String) -> #(Model, Effect(Msg)) {
  case run_source(model.shape_slider, source) {
    Ok(paths) -> #(
      Model(..model, source: source, output: ""),
      draw_paths(paths, model.speed),
    )
    Error(msg) -> #(
      Model(..model, source: source, output: msg),
      effect.from(fn(_dispatch) {
        render.set_drawing([])
        render.reset_clock()
      }),
    )
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

fn save_drawings(drawings: List(#(String, String))) -> Effect(Msg) {
  effect.from(fn(_dispatch) { library_store.save(drawings) })
}

fn save_selected(name: String) -> Effect(Msg) {
  effect.from(fn(_dispatch) { library_store.save_selected(name) })
}

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    SetCode(text) -> {
      let drawings =
        list.map(model.drawings, fn(entry) {
          let #(name, code) = entry
          case name == model.selected {
            True -> #(name, text)
            False -> #(name, code)
          }
        })

      let updated = Model(..model, drawings: drawings)
      let #(next, draw_effect) = evaluate_code(updated, text)

      #(
        next,
        effect.batch([
          draw_effect,
          save_drawings(drawings),
        ]),
      )
    }

    SetShape(value) ->
      case int.parse(value) {
        Ok(n) -> {
          let updated = Model(..model, shape_slider: n)
          evaluate_code(updated, model.source)
        }
        Error(_) -> #(model, effect.none())
      }

    SetSpeed(value) ->
      case float.parse(value) {
        Ok(speed) -> #(Model(..model, speed: speed), set_animation_speed(speed))
        Error(_) ->
          case int.parse(value) {
            Ok(n) -> {
              let speed = int.to_float(n)
              #(Model(..model, speed: speed), set_animation_speed(speed))
            }
            Error(_) -> #(model, effect.none())
          }
      }
    ResetAnimation -> #(model, restart_animation())

    SelectDrawing(name) ->
      case list.key_find(model.drawings, name) {
        Error(_) -> #(model, effect.none())
        Ok(code) -> {
          let updated = Model(..model, selected: name)
          let #(next, draw_effect) = evaluate_code(updated, code)

          #(
            next,
            effect.batch([
              save_drawings(model.drawings),
              save_selected(name),
              editor.mount(code, SetCode),
              draw_effect,
            ]),
          )
        }
      }

    SetNewName(name) -> #(Model(..model, new_name: name), effect.none())

    CreateDrawing -> {
      let name = string.trim(model.new_name)

      case name {
        "" -> #(model, effect.none())
        _ ->
          case list.key_find(model.drawings, name) {
            Ok(_) -> #(
              Model(..model, output: "Drawing name already exists"),
              effect.none(),
            )

            Error(_) -> {
              let drawings =
                list.append(model.drawings, [#(name, default_code)])

              let updated =
                Model(..model, drawings: drawings, selected: name, new_name: "")

              let #(next, draw_effect) = evaluate_code(updated, default_code)

              #(
                next,
                effect.batch([
                  save_drawings(drawings),
                  save_selected(name),
                  editor.mount(default_code, SetCode),
                  draw_effect,
                ]),
              )
            }
          }
      }
    }
  }
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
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
    view_controls(model),
    element.element(
      "canvas",
      [
        attr.id("animation-canvas"),
        attr.attribute("width", "800"),
        attr.attribute("height", "600"),
      ],
      [],
    ),
    html.pre([attr.class("output")], [
      html.text(model.output),
    ]),
  ])
}

fn view_library(model: Model) -> Element(Msg) {
  html.div([attr.class("drawing-library")], [
    html.label([], [
      html.text("Drawing Library"),
    ]),

    html.select(
      [
        attr.attribute("data-test-id", "drawing-select"),
        attr.value(model.selected),
        event.on_change(SelectDrawing),
      ],
      list.map(model.drawings, fn(entry) {
        let #(name, _) = entry

        html.option(
          [
            attr.value(name),
            attr.selected(name == model.selected),
          ],
          name,
        )
      }),
    ),

    html.input([
      attr.type_("text"),
      attr.value(model.new_name),
      attr.placeholder("New drawing name"),
      event.on_input(SetNewName),
    ]),

    html.button([event.on_click(CreateDrawing)], [html.text("New Drawing")]),
  ])
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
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

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("controls")], [
    html.div([], [
      html.label([], [
        html.text("Shape size: "),
        html.text(int.to_string(model.shape_slider)),
      ]),
      html.input([
        attr.type_("range"),
        attr.attribute("data-test-id", "shape-slider"),
        attr.attribute("min", "0"),
        attr.attribute("max", "100"),
        attr.attribute("step", "1"),
        attr.value(int.to_string(model.shape_slider)),
        event.on_input(SetShape),
      ]),
    ]),
    html.div([], [
      html.label([], [
        html.text("Animation speed: "),
        html.text(float.to_string(model.speed)),
      ]),
      html.input([
        attr.type_("range"),
        attr.attribute("data-test-id", "speed-slider"),
        attr.attribute("min", "-3"),
        attr.attribute("max", "3"),
        attr.attribute("step", "0.1"),
        attr.value(float.to_string(model.speed)),
        event.on_input(SetSpeed),
      ]),
    ]),

    html.button([event.on_click(ResetAnimation)], [
      html.text("Restart Animation"),
    ]),
  ])
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
