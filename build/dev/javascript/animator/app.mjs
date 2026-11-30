//# sourceMappingURL=app.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  divideFloat,
} from "./gleam.mjs";
import * as $kaleidoscope from "./kaleidoscope.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";
import { Line, Path, Point } from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, shape_slider, speed, drawings, current, draw_mode, wedges, strokes, stroke, stroking) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.drawings = drawings;
    this.current = current;
    this.draw_mode = draw_mode;
    this.wedges = wedges;
    this.strokes = strokes;
    this.stroke = stroke;
    this.stroking = stroking;
  }
}
export const Model$Model = (source, code_open, output, shape_slider, speed, drawings, current, draw_mode, wedges, strokes, stroke, stroking) =>
  new Model(source,
  code_open,
  output,
  shape_slider,
  speed,
  drawings,
  current,
  draw_mode,
  wedges,
  strokes,
  stroke,
  stroking);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$5 = (value) => value.drawings;
export const Model$Model$current = (value) => value.current;
export const Model$Model$6 = (value) => value.current;
export const Model$Model$draw_mode = (value) => value.draw_mode;
export const Model$Model$7 = (value) => value.draw_mode;
export const Model$Model$wedges = (value) => value.wedges;
export const Model$Model$8 = (value) => value.wedges;
export const Model$Model$strokes = (value) => value.strokes;
export const Model$Model$9 = (value) => value.strokes;
export const Model$Model$stroke = (value) => value.stroke;
export const Model$Model$10 = (value) => value.stroke;
export const Model$Model$stroking = (value) => value.stroking;
export const Model$Model$11 = (value) => value.stroking;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class Replay extends $CustomType {}
export const Msg$Replay$const = new Replay();
export const Msg$Replay = () => Msg$Replay$const;
export const Msg$isReplay = (value) => value instanceof Replay;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawing extends $CustomType {}
export const Msg$NewDrawing$const = new NewDrawing();
export const Msg$NewDrawing = () => Msg$NewDrawing$const;
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;

export class CreateDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CreateDrawing = ($0) => new CreateDrawing($0);
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;
export const Msg$CreateDrawing$0 = (value) => value[0];

export class ToggleDrawMode extends $CustomType {}
export const Msg$ToggleDrawMode$const = new ToggleDrawMode();
export const Msg$ToggleDrawMode = () => Msg$ToggleDrawMode$const;
export const Msg$isToggleDrawMode = (value) => value instanceof ToggleDrawMode;

export class SetWedges extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetWedges = ($0) => new SetWedges($0);
export const Msg$isSetWedges = (value) => value instanceof SetWedges;
export const Msg$SetWedges$0 = (value) => value[0];

export class ClearStrokes extends $CustomType {}
export const Msg$ClearStrokes$const = new ClearStrokes();
export const Msg$ClearStrokes = () => Msg$ClearStrokes$const;
export const Msg$isClearStrokes = (value) => value instanceof ClearStrokes;

export class StrokeStart extends $CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
export const Msg$StrokeStart = ($0, $1) => new StrokeStart($0, $1);
export const Msg$isStrokeStart = (value) => value instanceof StrokeStart;
export const Msg$StrokeStart$0 = (value) => value[0];
export const Msg$StrokeStart$1 = (value) => value[1];

export class StrokeMove extends $CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
export const Msg$StrokeMove = ($0, $1) => new StrokeMove($0, $1);
export const Msg$isStrokeMove = (value) => value instanceof StrokeMove;
export const Msg$StrokeMove$0 = (value) => value[0];
export const Msg$StrokeMove$1 = (value) => value[1];

export class StrokeEnd extends $CustomType {}
export const Msg$StrokeEnd$const = new StrokeEnd();
export const Msg$StrokeEnd = () => Msg$StrokeEnd$const;
export const Msg$isStrokeEnd = (value) => value instanceof StrokeEnd;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const current_key = "animator-current";

const library_key = "animator-drawings";

const path_color = "#e8d8b0";

const stroke_thickness = 4.0;

const min_stroke_step = 4.0;

const max_wedges = 12;

const min_wedges = 2;

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://williamlin6767.github.io/animator-Kaleidoscope/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function first_name(drawings) {
  if (drawings instanceof $Empty) {
    return "";
  } else {
    let name = drawings.head[0];
    return name;
  }
}

function load_saved_drawings() {
  let decoder = $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
  let $ = $data.storage_get(library_key);
  if ($ instanceof Ok) {
    let text = $[0];
    let $1 = $json.parse(text, $decode.list(decoder));
    if ($1 instanceof Ok) {
      let $2 = $1[0];
      if ($2 instanceof $Empty) {
        return $examples.all;
      } else {
        let drawings = $2;
        return drawings;
      }
    } else {
      return $examples.all;
    }
  } else {
    return $examples.all;
  }
}

function load_drawings() {
  let saved = load_saved_drawings();
  return $list.append(
    saved,
    $list.filter(
      $examples.all,
      (example) => {
        return $result.is_error($list.key_find(saved, example[0]));
      },
    ),
  );
}

export function init(_) {
  let drawings = load_drawings();
  let _block;
  let $ = $data.storage_get(current_key);
  if ($ instanceof Ok) {
    let name = $[0];
    let $1 = $list.key_find(drawings, name);
    if ($1 instanceof Ok) {
      _block = name;
    } else {
      _block = first_name(drawings);
    }
  } else {
    _block = first_name(drawings);
  }
  let current = _block;
  let _block$1;
  let _pipe = $list.key_find(drawings, current);
  _block$1 = $result.unwrap(_pipe, default_code);
  let source = _block$1;
  return [
    new Model(
      "",
      true,
      "",
      0,
      1.0,
      drawings,
      current,
      false,
      6,
      $List$Empty$const,
      $List$Empty$const,
      false,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function save_drawings(drawings, current) {
  return $effect.from(
    (_) => {
      let _block;
      let _pipe = $json.array(
        drawings,
        (d) => {
          return $json.object(
            listPrepend(
              ["name", $json.string(d[0])],
              listPrepend(["source", $json.string(d[1])], $List$Empty$const),
            ),
          );
        },
      );
      _block = $json.to_string(_pipe);
      let text = _block;
      $data.storage_set(library_key, text);
      return $data.storage_set(current_key, current);
    },
  );
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function stroke_paths(stroke) {
  if (stroke instanceof $Empty) {
    return stroke;
  } else if (stroke.tail instanceof $Empty) {
    let p = stroke.head;
    return listPrepend(
      new Path(new Line(p, p), 0.0, 0.0, stroke_thickness),
      $List$Empty$const,
    );
  } else {
    let _pipe = $list.window_by_2(stroke);
    return $list.map(
      _pipe,
      (pair) => {
        return new Path(new Line(pair[0], pair[1]), 0.0, 0.0, stroke_thickness);
      },
    );
  }
}

function show_strokes(model) {
  let _block;
  let _pipe = listPrepend(model.stroke, model.strokes);
  let _pipe$1 = $list.flat_map(_pipe, stroke_paths);
  let _pipe$2 = $kaleidoscope.reflect(_pipe$1);
  let _pipe$3 = ((_capture) => {
    return $kaleidoscope.mirror(model.wedges, _capture);
  })(_pipe$2);
  let _pipe$4 = $kaleidoscope.rainbow(_pipe$3);
  _block = $list.map(
    _pipe$4,
    (_capture) => { return $render.render_path(_capture, path_color); },
  );
  let paths = _block;
  return $effect.from((_) => { return $render.set_drawing(paths); });
}

function redraw(model) {
  let $ = run_source(model.shape_slider, model.source);
  let $1 = model.draw_mode;
  if ($ instanceof Ok) {
    if ($1) {
      return [
        new Model(
          model.source,
          model.code_open,
          "",
          model.shape_slider,
          model.speed,
          model.drawings,
          model.current,
          model.draw_mode,
          model.wedges,
          model.strokes,
          model.stroke,
          model.stroking,
        ),
        $effect.none(),
      ];
    } else {
      let paths = $[0];
      let render_paths = $list.map(
        paths,
        (_capture) => { return $render.render_path(_capture, path_color); },
      );
      return [
        new Model(
          model.source,
          model.code_open,
          "",
          model.shape_slider,
          model.speed,
          model.drawings,
          model.current,
          model.draw_mode,
          model.wedges,
          model.strokes,
          model.stroke,
          model.stroking,
        ),
        $effect.from((_) => { return $render.set_drawing(render_paths); }),
      ];
    }
  } else {
    let msg = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        msg,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.current,
        model.draw_mode,
        model.wedges,
        model.strokes,
        model.stroke,
        model.stroking,
      ),
      $effect.none(),
    ];
  }
}

function open_drawing(model, name) {
  let $ = $list.key_find(model.drawings, name);
  if ($ instanceof Ok) {
    let source = $[0];
    let model$1 = new Model(
      source,
      model.code_open,
      model.output,
      model.shape_slider,
      model.speed,
      model.drawings,
      name,
      model.draw_mode,
      model.wedges,
      model.strokes,
      model.stroke,
      model.stroking,
    );
    let $1 = redraw(model$1);
    let model$2 = $1[0];
    let draw = $1[1];
    return [
      model$2,
      $effect.batch(
        listPrepend(
          $editor.mount(source, (var0) => { return new SetCode(var0); }),
          listPrepend(
            draw,
            listPrepend(
              $effect.from((_) => { return $render.reset_clock(); }),
              listPrepend(
                save_drawings(model$2.drawings, name),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ];
  } else {
    return [model, $effect.none()];
  }
}

function parse_number(value) {
  let $ = $float.parse(value);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $int.parse(value);
    return $result.map(_pipe, $int.to_float);
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let _block;
    let $ = model.current;
    if ($ === "") {
      _block = model.drawings;
    } else {
      let name = $;
      _block = $list.key_set(model.drawings, name, text);
    }
    let drawings = _block;
    let model$1 = new Model(
      text,
      model.code_open,
      model.output,
      model.shape_slider,
      model.speed,
      drawings,
      model.current,
      model.draw_mode,
      model.wedges,
      model.strokes,
      model.stroke,
      model.stroking,
    );
    let $1 = redraw(model$1);
    let model$2 = $1[0];
    let draw = $1[1];
    return [
      model$2,
      $effect.batch(
        listPrepend(
          draw,
          listPrepend(
            save_drawings(drawings, model$2.current),
            $List$Empty$const,
          ),
        ),
      ),
    ];
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.current,
        model.draw_mode,
        model.wedges,
        model.strokes,
        model.stroke,
        model.stroking,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetShapeSlider) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let n = $[0];
      return redraw(
        new Model(
          model.source,
          model.code_open,
          model.output,
          n,
          model.speed,
          model.drawings,
          model.current,
          model.draw_mode,
          model.wedges,
          model.strokes,
          model.stroke,
          model.stroking,
        ),
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let $ = parse_number(value);
    if ($ instanceof Ok) {
      let rate = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          rate,
          model.drawings,
          model.current,
          model.draw_mode,
          model.wedges,
          model.strokes,
          model.stroke,
          model.stroking,
        ),
        $effect.from((_) => { return $render.set_speed(rate); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof Replay) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    return open_drawing(model, name);
  } else if (msg instanceof NewDrawing) {
    return [
      model,
      $effect.from(
        (dispatch) => {
          return dispatch(new CreateDrawing($data.prompt_drawing_name()));
        },
      ),
    ];
  } else if (msg instanceof CreateDrawing) {
    let name = msg[0];
    if (name === "") {
      return [model, $effect.none()];
    } else {
      let $ = $list.key_find(model.drawings, name);
      if ($ instanceof Ok) {
        return open_drawing(model, name);
      } else {
        let drawings = $list.append(
          model.drawings,
          listPrepend([name, default_code], $List$Empty$const),
        );
        return open_drawing(
          new Model(
            model.source,
            model.code_open,
            model.output,
            model.shape_slider,
            model.speed,
            drawings,
            model.current,
            model.draw_mode,
            model.wedges,
            model.strokes,
            model.stroke,
            model.stroking,
          ),
          name,
        );
      }
    }
  } else if (msg instanceof ToggleDrawMode) {
    let $ = model.draw_mode;
    if ($) {
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.current,
        false,
        model.wedges,
        model.strokes,
        $List$Empty$const,
        false,
      );
      let $1 = redraw(model$1);
      let model$2 = $1[0];
      let draw = $1[1];
      return [
        model$2,
        $effect.batch(
          listPrepend(
            draw,
            listPrepend(
              $effect.from((_) => { return $render.reset_clock(); }),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    } else {
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.current,
        true,
        model.wedges,
        model.strokes,
        model.stroke,
        model.stroking,
      );
      return [model$1, show_strokes(model$1)];
    }
  } else if (msg instanceof SetWedges) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let n = $[0];
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.current,
        model.draw_mode,
        $int.clamp(n, min_wedges, max_wedges),
        model.strokes,
        model.stroke,
        model.stroking,
      );
      return [model$1, show_strokes(model$1)];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof ClearStrokes) {
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.output,
      model.shape_slider,
      model.speed,
      model.drawings,
      model.current,
      model.draw_mode,
      model.wedges,
      $List$Empty$const,
      $List$Empty$const,
      false,
    );
    return [model$1, show_strokes(model$1)];
  } else if (msg instanceof StrokeStart) {
    let x = msg[0];
    let y = msg[1];
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.output,
      model.shape_slider,
      model.speed,
      model.drawings,
      model.current,
      model.draw_mode,
      model.wedges,
      model.strokes,
      listPrepend(new Point(x, y), $List$Empty$const),
      true,
    );
    return [model$1, show_strokes(model$1)];
  } else if (msg instanceof StrokeMove) {
    let x = msg[0];
    let y = msg[1];
    let $ = model.stroking;
    let $1 = model.stroke;
    if ($) {
      if ($1 instanceof $Empty) {
        return [model, $effect.none()];
      } else {
        let last = $1.head;
        let dx = x - last.x;
        let dy = y - last.y;
        let $2 = ((dx * dx) + (dy * dy)) >= (min_stroke_step * min_stroke_step);
        if ($2) {
          let model$1 = new Model(
            model.source,
            model.code_open,
            model.output,
            model.shape_slider,
            model.speed,
            model.drawings,
            model.current,
            model.draw_mode,
            model.wedges,
            model.strokes,
            listPrepend(new Point(x, y), model.stroke),
            model.stroking,
          );
          return [model$1, show_strokes(model$1)];
        } else {
          return [model, $effect.none()];
        }
      }
    } else {
      return [model, $effect.none()];
    }
  } else {
    let $ = model.stroke;
    if ($ instanceof $Empty) {
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.current,
          model.draw_mode,
          model.wedges,
          model.strokes,
          model.stroke,
          false,
        ),
        $effect.none(),
      ];
    } else {
      let stroke = $;
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.current,
          model.draw_mode,
          model.wedges,
          listPrepend(stroke, model.strokes),
          $List$Empty$const,
          false,
        ),
        $effect.none(),
      ];
    }
  }
}

function pointer_decoder(to_msg) {
  return $decode.field(
    "offsetX",
    $decode.float,
    (x) => {
      return $decode.field(
        "offsetY",
        $decode.float,
        (y) => {
          return $decode.subfield(
            listPrepend("target", listPrepend("clientWidth", $List$Empty$const)),
            $decode.float,
            (width) => {
              return $decode.subfield(
                listPrepend(
                  "target",
                  listPrepend("clientHeight", $List$Empty$const),
                ),
                $decode.float,
                (height) => {
                  return $decode.success(
                    to_msg(
                      ((divideFloat(x, width)) * 1000.0) - 500.0,
                      ((divideFloat(y, height)) * 1000.0) - 500.0,
                    ),
                  );
                },
              );
            },
          );
        },
      );
    },
  );
}

function view_canvas(model) {
  let $ = model.draw_mode;
  if ($) {
    return $html.canvas(
      listPrepend(
        $attr.id("animation-canvas"),
        listPrepend(
          $attr.class$("canvas draw-mode"),
          listPrepend(
            $event.on(
              "pointerdown",
              pointer_decoder(
                (var0, var1) => { return new StrokeStart(var0, var1); },
              ),
            ),
            listPrepend(
              (() => {
                let $1 = model.stroking;
                if ($1) {
                  return $event.on(
                    "pointermove",
                    pointer_decoder(
                      (var0, var1) => { return new StrokeMove(var0, var1); },
                    ),
                  );
                } else {
                  return $attr.none();
                }
              })(),
              listPrepend(
                $event.on("pointerup", $decode.success(Msg$StrokeEnd$const)),
                listPrepend(
                  $event.on(
                    "pointerleave",
                    $decode.success(Msg$StrokeEnd$const),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
      ),
    );
  } else {
    return $html.canvas(
      listPrepend(
        $attr.id("animation-canvas"),
        listPrepend($attr.class$("canvas"), $List$Empty$const),
      ),
    );
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_draw_controls(model) {
  let $ = model.draw_mode;
  if ($) {
    return $html.span(
      listPrepend($attr.class$("controls-group"), $List$Empty$const),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("control"), $List$Empty$const),
          listPrepend(
            $html.text("wedges " + $int.to_string(model.wedges)),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.min($int.to_string(min_wedges)),
                    listPrepend(
                      $attr.max($int.to_string(max_wedges)),
                      listPrepend(
                        $attr.step("1"),
                        listPrepend(
                          $attr.value($int.to_string(model.wedges)),
                          listPrepend(
                            $event.on_input(
                              (var0) => { return new SetWedges(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $attr.attribute("title", "Clear the strokes"),
                listPrepend(
                  $event.on_click(Msg$ClearStrokes$const),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend($html.text("Clear"), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    );
  } else {
    return $element.none();
  }
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $html.select(
        listPrepend(
          $attr.class$("control-select"),
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $event.on_change((var0) => { return new SelectDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
        ),
        $list.map(
          model.drawings,
          (d) => {
            return $html.option(
              listPrepend(
                $attr.value(d[0]),
                listPrepend(
                  $attr.selected(d[0] === model.current),
                  $List$Empty$const,
                ),
              ),
              d[0],
            );
          },
        ),
      ),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("icon-btn"),
            listPrepend(
              $attr.attribute("title", "New drawing"),
              listPrepend(
                $event.on_click(Msg$NewDrawing$const),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend($html.text("+"), $List$Empty$const),
        ),
        listPrepend(
          $html.label(
            listPrepend($attr.class$("control"), $List$Empty$const),
            listPrepend(
              $html.text("shape " + $int.to_string(model.shape_slider)),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.min("0"),
                      listPrepend(
                        $attr.max("100"),
                        listPrepend(
                          $attr.step("1"),
                          listPrepend(
                            $attr.value($int.to_string(model.shape_slider)),
                            listPrepend(
                              $attr.attribute("data-test-id", "shape-slider"),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetShapeSlider(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.label(
              listPrepend($attr.class$("control"), $List$Empty$const),
              listPrepend(
                $html.text(("speed " + $float.to_string(model.speed)) + "×"),
                listPrepend(
                  $html.input(
                    listPrepend(
                      $attr.type_("range"),
                      listPrepend(
                        $attr.min("-2"),
                        listPrepend(
                          $attr.max("4"),
                          listPrepend(
                            $attr.step("0.25"),
                            listPrepend(
                              $attr.value($float.to_string(model.speed)),
                              listPrepend(
                                $attr.attribute("data-test-id", "speed-slider"),
                                listPrepend(
                                  $event.on_input(
                                    (var0) => { return new SetSpeed(var0); },
                                  ),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $attr.attribute("title", "Replay"),
                    listPrepend(
                      $event.on_click(Msg$Replay$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text("↺"), $List$Empty$const),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$(
                      (() => {
                        let $ = model.draw_mode;
                        if ($) {
                          return "icon-btn active";
                        } else {
                          return "icon-btn";
                        }
                      })(),
                    ),
                    listPrepend(
                      $attr.attribute("title", "Kaleidoscope draw mode"),
                      listPrepend(
                        $event.on_click(Msg$ToggleDrawMode$const),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  listPrepend($html.text("✎ Draw"), $List$Empty$const),
                ),
                listPrepend(view_draw_controls(model), $List$Empty$const),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("anim-col"), $List$Empty$const),
    listPrepend(
      view_controls(model),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("canvas-area"), $List$Empty$const),
          listPrepend(
            view_reveal_code(model),
            listPrepend(
              view_canvas(model),
              listPrepend(
                (() => {
                  let $ = model.output;
                  let $1 = model.draw_mode;
                  if ($ === "") {
                    return $element.none();
                  } else if ($1) {
                    return $element.none();
                  } else {
                    let msg = $;
                    return $html.pre(
                      listPrepend(
                        $attr.class$("output error"),
                        $List$Empty$const,
                      ),
                      listPrepend($html.text(msg), $List$Empty$const),
                    );
                  }
                })(),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      604,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 18915,
        end: 18964,
        pattern_start: 18926,
        pattern_end: 18931
      }
    )
  }
  return undefined;
}
