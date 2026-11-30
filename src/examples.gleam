//// The drawings that a browser with no saved library starts with: each one's
//// name and source.

pub const all = [
  #(
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]
    False -> []
  }
}
",
  ),
  #(
    "square_spiral",
    "fn draw(shape_slider: Int) -> List(Path) {
  let turns = 20 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 24
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      [
        Path(Line(p, q), i * 3, i * 3 + 3, 3),
        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)
      ]
    }
  }
}
",
  ),
  #(
    "string_art",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 8 + shape_slider / 10
  list.flatten([
    quadrant(1, 1, n, 0),
    quadrant(-1, 1, n, n + 1),
    quadrant(-1, -1, n, { n + 1 } * 2),
    quadrant(1, -1, n, { n + 1 } * 3),
  ])
}

fn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  strings(0, sx, sy, n, base)
}

fn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let a = Point(sx * 420 * i / n, 0)
      let b = Point(0, sy * 420 * { n - i } / n)
      let t = { base + i } * 2
      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]
    }
  }
}
",
  ),
  #(
    "tree",
    "fn draw(shape_slider: Int) -> List(Path) {
  let depth = 4 + shape_slider / 20
  branch(Point(0, 420), Point(0, -220), 0, depth)
}

fn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {
  case level == depth {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)
      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)
      [
        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),
        ..list.append(
          branch(q, left, level + 1, depth),
          branch(q, right, level + 1, depth),
        )
      ]
    }
  }
}
",
  ),
  #(
    "snowflake",
    "fn draw(shape_slider: Int) -> List(Path) {
  let size = 100 + shape_slider
  rainbow(spin(1, mirror(6, reflect(branch(size)))))
}

fn branch(size: Int) -> List(Path) {
  [Path(Line(Point(0, 0), Point(0, 0 - size * 2)), 0, 20, 4), ..spikes(1, 4, size)]
}

fn spikes(i: Int, n: Int, size: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let y = 0 - size * 2 * i / { n + 1 }
      let len = size * { n + 1 - i } / n / 2
      [
        Path(Line(Point(0, y), Point(len, y - len)), 10 + i * 4, 18 + i * 4, 3),
        ..spikes(i + 1, n, size)
      ]
    }
  }
}
",
  ),
  #(
    "mandala",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 3 + shape_slider / 10
  rainbow(mirror(12, petals(0, n)))
}

fn petals(i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let r = 60 + i * 300 / n
      [
        Path(Line(Point(r, 0), Point(r + 40, 30)), i * 5, i * 5 + 10, 3),
        Path(Line(Point(r + 40, 30), Point(r + 80, 0)), i * 5 + 5, i * 5 + 15, 3),
        ..petals(i + 1, n)
      ]
    }
  }
}
",
  ),
  #(
    "pinwheel",
    "fn draw(shape_slider: Int) -> List(Path) {
  let blades = 4 + shape_slider / 20
  let outer =
    spin(2, mirror(blades, [
      Path(ColorLine(Point(0, 0), Point(120, 280), 30), 0, 15, 6),
      Path(ColorLine(Point(120, 280), Point(0, 300), 50), 15, 25, 6),
    ]))
  let inner =
    rainbow(spin(0 - 1, mirror(blades * 2, reflect([
      Path(Line(Point(0, 80), Point(60, 180)), 25, 40, 2),
    ]))))
  list.append(outer, inner)
}
",
  ),
]
