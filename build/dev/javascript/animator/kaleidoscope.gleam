//// The Kaleidoscope extension's geometry: rotating, reflecting, and coloring
//// points around the canvas center (0, 0). The built-ins mirror, reflect, spin,
//// and rainbow (builtins.gleam) use it on the language's values, and the app's
//// draw mode uses it on Paths directly, so both follow the same rules.

import gleam/float
import gleam/int
import gleam/list
import shape.{
  type Path, type Point, type Shape, ColorLine, Cycle, Line, Path, Point, Spin,
}

const pi = 3.141592653589793

@external(javascript, "./kaleidoscope_ffi.mjs", "sin")
fn sin(x: Float) -> Float

@external(javascript, "./kaleidoscope_ffi.mjs", "cos")
fn cos(x: Float) -> Float

@external(javascript, "./kaleidoscope_ffi.mjs", "atan2")
fn atan2(y: Float, x: Float) -> Float

// ── Points ────────────────────────────────────────────────────────────────────

/// (x, y) rotated by degrees around the center:
/// x' = x cos t - y sin t, y' = x sin t + y cos t.
pub fn rotate(x: Float, y: Float, degrees: Float) -> #(Float, Float) {
  let t = degrees *. pi /. 180.0
  #(x *. cos(t) -. y *. sin(t), x *. sin(t) +. y *. cos(t))
}

/// (x, y) reflected across the vertical line through the center.
pub fn reflect_point(x: Float, y: Float) -> #(Float, Float) {
  #(0.0 -. x, y)
}

/// The hue (in [0, 360)) of a line from a to b: the angle of its midpoint around
/// the center, so that copies of a shape in different wedges get different hues.
pub fn hue(ax: Float, ay: Float, bx: Float, by: Float) -> Float {
  let degrees = atan2({ ay +. by } /. 2.0, { ax +. bx } /. 2.0) *. 180.0 /. pi
  case degrees <. 0.0 {
    True -> degrees +. 360.0
    False -> degrees
  }
}

/// The integers in [from, to).
pub fn range(from: Int, to: Int) -> List(Int) {
  case from >= to {
    True -> []
    False -> [from, ..range(from + 1, to)]
  }
}

/// The rotation, in degrees, of copy i of n.
pub fn wedge_angle(i: Int, n: Int) -> Float {
  360.0 *. int.to_float(i) /. int.to_float(n)
}

// ── Paths (used by draw mode) ─────────────────────────────────────────────────

/// n copies of paths, each rotated by 360/n degrees more than the last.
pub fn mirror(n: Int, paths: List(Path)) -> List(Path) {
  range(0, n)
  |> list.flat_map(fn(i) {
    let degrees = wedge_angle(i, n)
    list.map(paths, map_path(_, fn(p) { to_point(rotate(p.x, p.y, degrees)) }))
  })
}

/// The paths followed by their reflections across the vertical center line.
pub fn reflect(paths: List(Path)) -> List(Path) {
  list.append(
    paths,
    list.map(paths, fn(path) { Path(..path, shape: reflect_shape(path.shape)) }),
  )
}

/// Each path colored by its angle around the center, with its hue cycling.
pub fn rainbow(paths: List(Path)) -> List(Path) {
  list.map(paths, fn(path) { Path(..path, shape: rainbow_shape(path.shape)) })
}

fn map_path(path: Path, f: fn(Point) -> Point) -> Path {
  Path(..path, shape: map_shape(path.shape, f))
}

fn map_shape(s: Shape, f: fn(Point) -> Point) -> Shape {
  case s {
    Line(a, b) -> Line(f(a), f(b))
    ColorLine(a, b, h) -> ColorLine(f(a), f(b), h)
    Spin(inner, speed) -> Spin(map_shape(inner, f), speed)
    Cycle(inner) -> Cycle(map_shape(inner, f))
  }
}

// A reflected spinning shape spins the other way, keeping the symmetry.
fn reflect_shape(s: Shape) -> Shape {
  case s {
    Spin(inner, speed) -> Spin(reflect_shape(inner), 0.0 -. speed)
    _ -> map_shape(s, fn(p) { to_point(reflect_point(p.x, p.y)) })
  }
}

fn rainbow_shape(s: Shape) -> Shape {
  case s {
    Line(a, b) | ColorLine(a, b, _) ->
      Cycle(ColorLine(a, b, hue(a.x, a.y, b.x, b.y)))
    Spin(inner, speed) -> Spin(rainbow_shape(inner), speed)
    Cycle(inner) -> rainbow_shape(inner)
  }
}

fn to_point(xy: #(Float, Float)) -> Point {
  Point(xy.0, xy.1)
}

/// Round a coordinate to the language's integers.
pub fn round(x: Float) -> Int {
  float.round(x)
}
