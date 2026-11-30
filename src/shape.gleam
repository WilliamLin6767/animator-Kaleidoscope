//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

pub type Shape {
  Line(start: Point, end: Point)
  // A line drawn in a fixed color: hue is a position on the color wheel, in
  // degrees (0 is red, 120 is green, 240 is blue).
  ColorLine(start: Point, end: Point, hue: Float)
  // A shape that rotates around the center while the animation plays: speed 1
  // turns 30 degrees per second, and a negative speed turns the other way.
  Spin(shape: Shape, speed: Float)
  // A shape whose hue shifts around the color wheel while the animation plays.
  Cycle(shape: Shape)
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}
