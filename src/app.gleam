//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import errors
import examples
import gleam/dynamic/decode
import gleam/float
import gleam/int
import gleam/json
import gleam/list
import gleam/result
import kaleidoscope
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path, type Point, Line, Path, Point}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://williamlin6767.github.io/animator-Kaleidoscope/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

// The localStorage keys under which the drawing library and the name of the
// drawing being edited are saved.
const library_key = "animator-drawings"

const current_key = "animator-current"

// The colour every path is stroked in.
const path_color = "#e8d8b0"

// Draw mode's strokes: how thick they are, the fewest and most wedges, and how
// far (in canvas units) the pointer must move to add a point to a stroke.
const stroke_thickness = 4.0

const min_wedges = 2

const max_wedges = 12

const min_stroke_step = 4.0

const default_code =
  "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // The error from the latest code, or "" when it drew successfully.
    output: String,
    // The value passed to draw, in [0, 100].
    shape_slider: Int,
    // The animation speed, as a multiple of normal speed.
    speed: Float,
    // The saved drawings (name and source), and the name of the one being edited.
    drawings: List(#(String, String)),
    current: String,
    // Kaleidoscope draw mode: whether it's on, how many wedges each stroke is
    // mirrored into, the finished strokes, the points of the stroke being drawn
    // (most recent first), and whether the pointer is down drawing it.
    draw_mode: Bool,
    wedges: Int,
    strokes: List(List(Point)),
    stroke: List(Point),
    stroking: Bool,
  )
}

pub type Msg {
  SetCode(String)

  // Layout controls
  ToggleCode

  // Animation controls
  SetShapeSlider(String)
  SetSpeed(String)
  Replay

  // The drawing library
  SelectDrawing(String)
  NewDrawing
  CreateDrawing(String)

  // Kaleidoscope draw mode
  ToggleDrawMode
  SetWedges(String)
  ClearStrokes
  // The pointer on the canvas, in canvas units: pressed, moved, and released.
  StrokeStart(Float, Float)
  StrokeMove(Float, Float)
  StrokeEnd
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let drawings = load_drawings()
  let current = case data.storage_get(current_key) {
    Ok(name) ->
      case list.key_find(drawings, name) {
        Ok(_) -> name
        Error(_) -> first_name(drawings)
      }
    Error(_) -> first_name(drawings)
  }
  let source = list.key_find(drawings, current) |> result.unwrap(default_code)
  #(
    Model(
      source: "",
      code_open: True,
      output: "",
      shape_slider: 0,
      speed: 1.0,
      drawings: drawings,
      current: current,
      draw_mode: False,
      wedges: 6,
      strokes: [],
      stroke: [],
      stroking: False,
    ),
    // Effects that happen automatically at the start go here.
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
    ]),
  )
}

fn first_name(drawings: List(#(String, String))) -> String {
  case drawings {
    [#(name, _), ..] -> name
    [] -> ""
  }
}

// The saved library, or the example drawings when nothing (valid) is saved. Any
// example missing from a saved library is added at the end, so that examples
// added to the app reach browsers that saved a library before they existed.
fn load_drawings() -> List(#(String, String)) {
  let saved = load_saved_drawings()
  list.append(
    saved,
    list.filter(examples.all, fn(example) {
      result.is_error(list.key_find(saved, example.0))
    }),
  )
}

fn load_saved_drawings() -> List(#(String, String)) {
  let decoder = {
    use name <- decode.field("name", decode.string)
    use source <- decode.field("source", decode.string)
    decode.success(#(name, source))
  }
  case data.storage_get(library_key) {
    Ok(text) ->
      case json.parse(text, decode.list(decoder)) {
        Ok([_, ..] as drawings) -> drawings
        _ -> examples.all
      }
    Error(_) -> examples.all
  }
}

fn save_drawings(
  drawings: List(#(String, String)),
  current: String,
) -> Effect(Msg) {
  effect.from(fn(_dispatch) {
    let text =
      json.array(drawings, fn(d) {
        json.object([
          #("name", json.string(d.0)),
          #("source", json.string(d.1)),
        ])
      })
      |> json.to_string
    data.storage_set(library_key, text)
    data.storage_set(current_key, current)
  })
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

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, save the code, evaluate it, and animate
    // the result or report the error.
    SetCode(text) -> {
      let drawings = case model.current {
        "" -> model.drawings
        name -> list.key_set(model.drawings, name, text)
      }
      let model = Model(..model, source: text, drawings: drawings)
      let #(model, draw) = redraw(model)
      #(model, effect.batch([draw, save_drawings(drawings, model.current)]))
    }

    SetShapeSlider(value) ->
      case int.parse(value) {
        Ok(n) -> redraw(Model(..model, shape_slider: n))
        Error(_) -> #(model, effect.none())
      }

    SetSpeed(value) ->
      case parse_number(value) {
        Ok(rate) -> #(
          Model(..model, speed: rate),
          effect.from(fn(_) { render.set_speed(rate) }),
        )
        Error(_) -> #(model, effect.none())
      }

    Replay -> #(model, effect.from(fn(_) { render.reset_clock() }))

    SelectDrawing(name) -> open_drawing(model, name)

    NewDrawing -> #(
      model,
      effect.from(fn(dispatch) {
        dispatch(CreateDrawing(data.prompt_drawing_name()))
      }),
    )

    CreateDrawing(name) ->
      case name {
        // Cancelled or left blank.
        "" -> #(model, effect.none())
        _ ->
          case list.key_find(model.drawings, name) {
            // A drawing with that name already exists: open it.
            Ok(_) -> open_drawing(model, name)
            Error(_) -> {
              let drawings =
                list.append(model.drawings, [#(name, default_code)])
              open_drawing(Model(..model, drawings: drawings), name)
            }
          }
      }

    ToggleDrawMode ->
      case model.draw_mode {
        True -> {
          let model =
            Model(..model, draw_mode: False, stroke: [], stroking: False)
          let #(model, draw) = redraw(model)
          #(
            model,
            effect.batch([draw, effect.from(fn(_) { render.reset_clock() })]),
          )
        }
        False -> {
          let model = Model(..model, draw_mode: True)
          #(model, show_strokes(model))
        }
      }

    SetWedges(value) ->
      case int.parse(value) {
        Ok(n) -> {
          let model =
            Model(..model, wedges: int.clamp(n, min_wedges, max_wedges))
          #(model, show_strokes(model))
        }
        Error(_) -> #(model, effect.none())
      }

    ClearStrokes -> {
      let model = Model(..model, strokes: [], stroke: [], stroking: False)
      #(model, show_strokes(model))
    }

    StrokeStart(x, y) -> {
      let model = Model(..model, stroke: [Point(x, y)], stroking: True)
      #(model, show_strokes(model))
    }

    StrokeMove(x, y) ->
      case model.stroking, model.stroke {
        True, [last, ..] -> {
          let dx = x -. last.x
          let dy = y -. last.y
          case dx *. dx +. dy *. dy >=. min_stroke_step *. min_stroke_step {
            True -> {
              let model = Model(..model, stroke: [Point(x, y), ..model.stroke])
              #(model, show_strokes(model))
            }
            False -> #(model, effect.none())
          }
        }
        _, _ -> #(model, effect.none())
      }

    StrokeEnd ->
      case model.stroke {
        [] -> #(Model(..model, stroking: False), effect.none())
        stroke -> #(
          Model(
            ..model,
            strokes: [stroke, ..model.strokes],
            stroke: [],
            stroking: False,
          ),
          effect.none(),
        )
      }
  }
}

// Send draw mode's strokes to the canvas: each one reflected across the center
// line, mirrored into model.wedges wedges, and colored with cycling rainbow hues,
// by the same rules as the reflect, mirror, and rainbow built-ins.
fn show_strokes(model: Model) -> Effect(Msg) {
  let paths =
    [model.stroke, ..model.strokes]
    |> list.flat_map(stroke_paths)
    |> kaleidoscope.reflect
    |> kaleidoscope.mirror(model.wedges, _)
    |> kaleidoscope.rainbow
    |> list.map(render.render_path(_, path_color))
  effect.from(fn(_) { render.set_drawing(paths) })
}

// A stroke as paths that appear at once: one per segment, or a dot for a click.
fn stroke_paths(stroke: List(Point)) -> List(Path) {
  case stroke {
    [] -> []
    [p] -> [Path(Line(p, p), 0.0, 0.0, stroke_thickness)]
    _ ->
      list.window_by_2(stroke)
      |> list.map(fn(pair) {
        Path(Line(pair.0, pair.1), 0.0, 0.0, stroke_thickness)
      })
  }
}

// Show the named drawing in the editor and animate it from the start.
fn open_drawing(model: Model, name: String) -> #(Model, Effect(Msg)) {
  case list.key_find(model.drawings, name) {
    Error(_) -> #(model, effect.none())
    Ok(source) -> {
      let model = Model(..model, current: name, source: source)
      let #(model, draw) = redraw(model)
      #(
        model,
        effect.batch([
          editor.mount(source, SetCode),
          draw,
          effect.from(fn(_) { render.reset_clock() }),
          save_drawings(model.drawings, name),
        ]),
      )
    }
  }
}

// Evaluate the current code at the current shape slider value, sending the
// drawing to the canvas on success and recording the error otherwise. In draw
// mode the canvas shows the strokes instead, so the code's drawing waits until
// draw mode is turned off.
fn redraw(model: Model) -> #(Model, Effect(Msg)) {
  case run_source(model.shape_slider, model.source), model.draw_mode {
    Ok(_), True -> #(Model(..model, output: ""), effect.none())
    Ok(paths), False -> {
      let render_paths = list.map(paths, render.render_path(_, path_color))
      #(
        Model(..model, output: ""),
        effect.from(fn(_) { render.set_drawing(render_paths) }),
      )
    }
    Error(msg), _ -> #(Model(..model, output: msg), effect.none())
  }
}

// A slider's value, which may be written as an integer or a float.
fn parse_number(value: String) -> Result(Float, Nil) {
  case float.parse(value) {
    Ok(x) -> Ok(x)
    Error(_) -> int.parse(value) |> result.map(int.to_float)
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
  html.div([attr.class("anim-col")], [
    view_controls(model),
    html.div([attr.class("canvas-area")], [
      view_reveal_code(model),
      view_canvas(model),
      case model.output, model.draw_mode {
        "", _ | _, True -> element.none()
        msg, False -> html.pre([attr.class("output error")], [html.text(msg)])
      },
    ]),
  ])
}

// The canvas the animation is drawn on. In draw mode, it also takes strokes.
fn view_canvas(model: Model) -> Element(Msg) {
  case model.draw_mode {
    False -> html.canvas([attr.id("animation-canvas"), attr.class("canvas")])
    True ->
      html.canvas([
        attr.id("animation-canvas"),
        attr.class("canvas draw-mode"),
        event.on("pointerdown", pointer_decoder(StrokeStart)),
        case model.stroking {
          True -> event.on("pointermove", pointer_decoder(StrokeMove))
          False -> attr.none()
        },
        event.on("pointerup", decode.success(StrokeEnd)),
        event.on("pointerleave", decode.success(StrokeEnd)),
      ])
  }
}

// A pointer event's position in canvas units: the canvas is 1000 units across,
// with (0, 0) at its center.
fn pointer_decoder(to_msg: fn(Float, Float) -> Msg) -> decode.Decoder(Msg) {
  use x <- decode.field("offsetX", decode.float)
  use y <- decode.field("offsetY", decode.float)
  use width <- decode.subfield(["target", "clientWidth"], decode.float)
  use height <- decode.subfield(["target", "clientHeight"], decode.float)
  decode.success(to_msg(
    x /. width *. 1000.0 -. 500.0,
    y /. height *. 1000.0 -. 500.0,
  ))
}

// Draw mode's controls: the number of wedges and a button that clears the strokes.
fn view_draw_controls(model: Model) -> Element(Msg) {
  case model.draw_mode {
    False -> element.none()
    True ->
      html.span([attr.class("controls-group")], [
        html.label([attr.class("control")], [
          html.text("wedges " <> int.to_string(model.wedges)),
          html.input([
            attr.type_("range"),
            attr.min(int.to_string(min_wedges)),
            attr.max(int.to_string(max_wedges)),
            attr.step("1"),
            attr.value(int.to_string(model.wedges)),
            event.on_input(SetWedges),
          ]),
        ]),
        html.button(
          [
            attr.class("icon-btn"),
            attr.attribute("title", "Clear the strokes"),
            event.on_click(ClearStrokes),
          ],
          [html.text("Clear")],
        ),
      ])
  }
}

// The bar above the canvas: the drawing library, the sliders, and replay.
fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("controls")], [
    html.select(
      [
        attr.class("control-select"),
        attr.attribute("data-test-id", "drawing-select"),
        event.on_change(SelectDrawing),
      ],
      list.map(model.drawings, fn(d) {
        html.option([attr.value(d.0), attr.selected(d.0 == model.current)], d.0)
      }),
    ),
    html.button(
      [
        attr.class("icon-btn"),
        attr.attribute("title", "New drawing"),
        event.on_click(NewDrawing),
      ],
      [html.text("+")],
    ),
    html.label([attr.class("control")], [
      html.text("shape " <> int.to_string(model.shape_slider)),
      html.input([
        attr.type_("range"),
        attr.min("0"),
        attr.max("100"),
        attr.step("1"),
        attr.value(int.to_string(model.shape_slider)),
        attr.attribute("data-test-id", "shape-slider"),
        event.on_input(SetShapeSlider),
      ]),
    ]),
    html.label([attr.class("control")], [
      html.text("speed " <> float.to_string(model.speed) <> "×"),
      html.input([
        attr.type_("range"),
        attr.min("-2"),
        attr.max("4"),
        attr.step("0.25"),
        attr.value(float.to_string(model.speed)),
        attr.attribute("data-test-id", "speed-slider"),
        event.on_input(SetSpeed),
      ]),
    ]),
    html.button(
      [
        attr.class("icon-btn"),
        attr.attribute("title", "Replay"),
        event.on_click(Replay),
      ],
      [html.text("↺")],
    ),
    html.button(
      [
        attr.class(case model.draw_mode {
          True -> "icon-btn active"
          False -> "icon-btn"
        }),
        attr.attribute("title", "Kaleidoscope draw mode"),
        event.on_click(ToggleDrawMode),
      ],
      [html.text("✎ Draw")],
    ),
    view_draw_controls(model),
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

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
