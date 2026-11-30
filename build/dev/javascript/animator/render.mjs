//# sourceMappingURL=render.mjs.map
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { ColorLine, Cycle, Line, Spin } from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end, spin, hue, cycle) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
    this.spin = spin;
    this.hue = hue;
    this.cycle = cycle;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end, spin, hue, cycle) =>
  new RenderPath(points, thickness, color, start, end, spin, hue, cycle);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;
export const RenderPath$RenderPath$spin = (value) => value.spin;
export const RenderPath$RenderPath$5 = (value) => value.spin;
export const RenderPath$RenderPath$hue = (value) => value.hue;
export const RenderPath$RenderPath$6 = (value) => value.hue;
export const RenderPath$RenderPath$cycle = (value) => value.cycle;
export const RenderPath$RenderPath$7 = (value) => value.cycle;

function flatten(loop$s, loop$spin, loop$hue, loop$cycle) {
  while (true) {
    let s = loop$s;
    let spin = loop$spin;
    let hue = loop$hue;
    let cycle = loop$cycle;
    if (s instanceof Line) {
      let a = s.start;
      let b = s.end;
      return [
        listPrepend(a, listPrepend(b, $List$Empty$const)),
        spin,
        hue,
        cycle,
      ];
    } else if (s instanceof ColorLine) {
      let a = s.start;
      let b = s.end;
      let h = s.hue;
      return [listPrepend(a, listPrepend(b, $List$Empty$const)), spin, h, cycle];
    } else if (s instanceof Spin) {
      let inner = s.shape;
      let speed = s.speed;
      loop$s = inner;
      loop$spin = spin + speed;
      loop$hue = hue;
      loop$cycle = cycle;
    } else {
      let inner = s.shape;
      loop$s = inner;
      loop$spin = spin;
      loop$hue = hue;
      loop$cycle = true;
    }
  }
}

export function render_path(path, color) {
  let $ = flatten(path.shape, 0.0, -1.0, false);
  let points = $[0];
  let spin = $[1];
  let hue = $[2];
  let cycle = $[3];
  return new RenderPath(
    points,
    path.thickness,
    color,
    path.start,
    path.end,
    spin,
    hue,
    cycle,
  );
}
