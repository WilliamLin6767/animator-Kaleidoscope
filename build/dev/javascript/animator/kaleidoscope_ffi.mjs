// Trigonometry for kaleidoscope.gleam, which gleam_stdlib doesn't provide.

export function sin(x) {
  return Math.sin(x);
}

export function cos(x) {
  return Math.cos(x);
}

export function atan2(y, x) {
  return Math.atan2(y, x);
}
