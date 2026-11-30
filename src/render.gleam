//// Convert each shape into a list of points called a RenderPath.

import shape.{type Path, type Point, type Shape, ColorLine, Cycle, Line, Spin}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
    // How fast the path turns around the center (1.0 is 30 degrees per second);
    // 0.0 when it doesn't spin.
    spin: Float,
    // The path's own hue in degrees, or -1.0 to use color instead.
    hue: Float,
    // Whether the hue shifts around the color wheel over time.
    cycle: Bool,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

pub fn render_path(path: Path, color: String) -> RenderPath {
  let #(points, spin, hue, cycle) = flatten(path.shape, 0.0, -1.0, False)
  RenderPath(
    points,
    path.thickness,
    color,
    path.start,
    path.end,
    spin,
    hue,
    cycle,
  )
}

// A shape's points, with the spin, hue, and cycling of the wrappers around it.
fn flatten(
  s: Shape,
  spin: Float,
  hue: Float,
  cycle: Bool,
) -> #(List(Point), Float, Float, Bool) {
  case s {
    Line(a, b) -> #([a, b], spin, hue, cycle)
    ColorLine(a, b, h) -> #([a, b], spin, h, cycle)
    Spin(inner, speed) -> flatten(inner, spin +. speed, hue, cycle)
    Cycle(inner) -> flatten(inner, spin, hue, True)
  }
}
