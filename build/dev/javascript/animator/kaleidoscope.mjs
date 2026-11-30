//# sourceMappingURL=kaleidoscope.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  divideFloat,
} from "./gleam.mjs";
import { sin, cos, atan2 } from "./kaleidoscope_ffi.mjs";
import * as $shape from "./shape.mjs";
import { ColorLine, Cycle, Line, Path, Point, Spin } from "./shape.mjs";

const pi = 3.141592653589793;

/**
 * (x, y) rotated by degrees around the center:
 * x' = x cos t - y sin t, y' = x sin t + y cos t.
 */
export function rotate(x, y, degrees) {
  let t = ((degrees * pi)) / 180.0;
  return [(x * cos(t)) - (y * sin(t)), (x * sin(t)) + (y * cos(t))];
}

/**
 * (x, y) reflected across the vertical line through the center.
 */
export function reflect_point(x, y) {
  return [0.0 - x, y];
}

/**
 * The hue (in [0, 360)) of a line from a to b: the angle of its midpoint around
 * the center, so that copies of a shape in different wedges get different hues.
 */
export function hue(ax, ay, bx, by) {
  let degrees = divideFloat(
    (atan2((ay + by) / 2.0, (ax + bx) / 2.0) * 180.0),
    pi
  );
  let $ = degrees < 0.0;
  if ($) {
    return degrees + 360.0;
  } else {
    return degrees;
  }
}

/**
 * The integers in [from, to).
 */
export function range(from, to) {
  let $ = from >= to;
  if ($) {
    return $List$Empty$const;
  } else {
    return listPrepend(from, range(from + 1, to));
  }
}

/**
 * The rotation, in degrees, of copy i of n.
 */
export function wedge_angle(i, n) {
  return divideFloat((360.0 * $int.to_float(i)), $int.to_float(n));
}

function to_point(xy) {
  return new Point(xy[0], xy[1]);
}

function map_shape(s, f) {
  if (s instanceof Line) {
    let a = s.start;
    let b = s.end;
    return new Line(f(a), f(b));
  } else if (s instanceof ColorLine) {
    let a = s.start;
    let b = s.end;
    let h = s.hue;
    return new ColorLine(f(a), f(b), h);
  } else if (s instanceof Spin) {
    let inner = s.shape;
    let speed = s.speed;
    return new Spin(map_shape(inner, f), speed);
  } else {
    let inner = s.shape;
    return new Cycle(map_shape(inner, f));
  }
}

function map_path(path, f) {
  return new Path(
    map_shape(path.shape, f),
    path.start,
    path.end,
    path.thickness,
  );
}

/**
 * n copies of paths, each rotated by 360/n degrees more than the last.
 */
export function mirror(n, paths) {
  let _pipe = range(0, n);
  return $list.flat_map(
    _pipe,
    (i) => {
      let degrees = wedge_angle(i, n);
      return $list.map(
        paths,
        (_capture) => {
          return map_path(
            _capture,
            (p) => { return to_point(rotate(p.x, p.y, degrees)); },
          );
        },
      );
    },
  );
}

function reflect_shape(s) {
  if (s instanceof Spin) {
    let inner = s.shape;
    let speed = s.speed;
    return new Spin(reflect_shape(inner), 0.0 - speed);
  } else {
    return map_shape(s, (p) => { return to_point(reflect_point(p.x, p.y)); });
  }
}

/**
 * The paths followed by their reflections across the vertical center line.
 */
export function reflect(paths) {
  return $list.append(
    paths,
    $list.map(
      paths,
      (path) => {
        return new Path(
          reflect_shape(path.shape),
          path.start,
          path.end,
          path.thickness,
        );
      },
    ),
  );
}

function rainbow_shape(loop$s) {
  while (true) {
    let s = loop$s;
    if (s instanceof Line) {
      let a = s.start;
      let b = s.end;
      return new Cycle(new ColorLine(a, b, hue(a.x, a.y, b.x, b.y)));
    } else if (s instanceof ColorLine) {
      let a = s.start;
      let b = s.end;
      return new Cycle(new ColorLine(a, b, hue(a.x, a.y, b.x, b.y)));
    } else if (s instanceof Spin) {
      let inner = s.shape;
      let speed = s.speed;
      return new Spin(rainbow_shape(inner), speed);
    } else {
      let inner = s.shape;
      loop$s = inner;
    }
  }
}

/**
 * Each path colored by its angle around the center, with its hue cycling.
 */
export function rainbow(paths) {
  return $list.map(
    paths,
    (path) => {
      return new Path(
        rainbow_shape(path.shape),
        path.start,
        path.end,
        path.thickness,
      );
    },
  );
}

/**
 * Round a coordinate to the language's integers.
 */
export function round(x) {
  return $float.round(x);
}
