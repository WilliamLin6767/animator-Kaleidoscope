//# sourceMappingURL=builtins.mjs.map
import * as $dict from "../gleam_stdlib/gleam/dict.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $errors from "./errors.mjs";
import { TypeError } from "./errors.mjs";
import * as $evaluator from "./evaluator.mjs";
import { Builtin, VBool, VData, VFunc, VInt, VList, apply } from "./evaluator.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  remainderInt,
  divideInt,
} from "./gleam.mjs";
import * as $kaleidoscope from "./kaleidoscope.mjs";
import * as $limits from "./limits.mjs";
import * as $mutable_dict from "./mutable_dict.mjs";

function expects(name, what) {
  return new Error(new TypeError((name + " expects ") + what));
}

function rainbow_value(loop$v) {
  while (true) {
    let v = loop$v;
    if (v instanceof VData) {
      let $ = v.fields;
      if ($ instanceof $Empty) {
        return v;
      } else {
        let $1 = $.tail;
        if ($1 instanceof $Empty) {
          let $2 = v.tag;
          if ($2 === "Cycle") {
            let inner = $.head;
            loop$v = inner;
          } else if ($2 === "Path") {
            let shape = $.head;
            let rest = $1;
            return new VData("Path", listPrepend(rainbow_value(shape), rest));
          } else {
            return v;
          }
        } else {
          let $2 = $1.tail;
          if ($2 instanceof $Empty) {
            let $3 = v.tag;
            if ($3 === "Line") {
              let a = $.head;
              let b = $1.head;
              if (a instanceof VData) {
                let $4 = a.fields;
                if ($4 instanceof $Empty) {
                  return v;
                } else {
                  let $5 = $4.tail;
                  if ($5 instanceof $Empty) {
                    return v;
                  } else if ($5.tail instanceof $Empty && b instanceof VData) {
                    let $6 = b.fields;
                    if ($6 instanceof $Empty) {
                      return v;
                    } else {
                      let $7 = $6.tail;
                      if ($7 instanceof $Empty) {
                        return v;
                      } else if ($7.tail instanceof $Empty) {
                        let $8 = $4.head;
                        if ($8 instanceof VInt) {
                          let $9 = $5.head;
                          if ($9 instanceof VInt) {
                            let $10 = $6.head;
                            if ($10 instanceof VInt) {
                              let $11 = $7.head;
                              if (
                                $11 instanceof VInt &&
                                a.tag === "Point" &&
                                b.tag === "Point"
                              ) {
                                let ax = $8[0];
                                let ay = $9[0];
                                let bx = $10[0];
                                let by = $11[0];
                                let hue = $kaleidoscope.hue(
                                  $int.to_float(ax),
                                  $int.to_float(ay),
                                  $int.to_float(bx),
                                  $int.to_float(by),
                                );
                                return new VData(
                                  "Cycle",
                                  listPrepend(
                                    new VData(
                                      "ColorLine",
                                      listPrepend(
                                        a,
                                        listPrepend(
                                          b,
                                          listPrepend(
                                            new VInt($kaleidoscope.round(hue)),
                                            $List$Empty$const,
                                          ),
                                        ),
                                      ),
                                    ),
                                    $List$Empty$const,
                                  ),
                                );
                              } else {
                                return v;
                              }
                            } else {
                              return v;
                            }
                          } else {
                            return v;
                          }
                        } else {
                          return v;
                        }
                      } else {
                        return v;
                      }
                    }
                  } else {
                    return v;
                  }
                }
              } else {
                return v;
              }
            } else if ($3 === "Spin") {
              let inner = $.head;
              let speed = $1.head;
              return new VData(
                "Spin",
                listPrepend(
                  rainbow_value(inner),
                  listPrepend(speed, $List$Empty$const),
                ),
              );
            } else if ($3 === "Path") {
              let shape = $.head;
              let rest = $1;
              return new VData("Path", listPrepend(rainbow_value(shape), rest));
            } else {
              return v;
            }
          } else if ($2.tail instanceof $Empty) {
            let $3 = v.tag;
            if ($3 === "ColorLine") {
              let a = $.head;
              let b = $1.head;
              if (a instanceof VData) {
                let $4 = a.fields;
                if ($4 instanceof $Empty) {
                  return v;
                } else {
                  let $5 = $4.tail;
                  if ($5 instanceof $Empty) {
                    return v;
                  } else if ($5.tail instanceof $Empty && b instanceof VData) {
                    let $6 = b.fields;
                    if ($6 instanceof $Empty) {
                      return v;
                    } else {
                      let $7 = $6.tail;
                      if ($7 instanceof $Empty) {
                        return v;
                      } else if ($7.tail instanceof $Empty) {
                        let $8 = $4.head;
                        if ($8 instanceof VInt) {
                          let $9 = $5.head;
                          if ($9 instanceof VInt) {
                            let $10 = $6.head;
                            if ($10 instanceof VInt) {
                              let $11 = $7.head;
                              if (
                                $11 instanceof VInt &&
                                a.tag === "Point" &&
                                b.tag === "Point"
                              ) {
                                let ax = $8[0];
                                let ay = $9[0];
                                let bx = $10[0];
                                let by = $11[0];
                                let hue = $kaleidoscope.hue(
                                  $int.to_float(ax),
                                  $int.to_float(ay),
                                  $int.to_float(bx),
                                  $int.to_float(by),
                                );
                                return new VData(
                                  "Cycle",
                                  listPrepend(
                                    new VData(
                                      "ColorLine",
                                      listPrepend(
                                        a,
                                        listPrepend(
                                          b,
                                          listPrepend(
                                            new VInt($kaleidoscope.round(hue)),
                                            $List$Empty$const,
                                          ),
                                        ),
                                      ),
                                    ),
                                    $List$Empty$const,
                                  ),
                                );
                              } else {
                                return v;
                              }
                            } else {
                              return v;
                            }
                          } else {
                            return v;
                          }
                        } else {
                          return v;
                        }
                      } else {
                        return v;
                      }
                    }
                  } else {
                    return v;
                  }
                }
              } else {
                return v;
              }
            } else if ($3 === "Path") {
              let shape = $.head;
              let rest = $1;
              return new VData("Path", listPrepend(rainbow_value(shape), rest));
            } else {
              return v;
            }
          } else if (v.tag === "Path") {
            let shape = $.head;
            let rest = $1;
            return new VData("Path", listPrepend(rainbow_value(shape), rest));
          } else {
            return v;
          }
        }
      }
    } else {
      return v;
    }
  }
}

function builtin(name, num_args, run) {
  return [name, new VFunc(new Builtin(name, num_args, run))];
}

function spin_value(v, speed) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new VData(
        "Spin",
        listPrepend(v, listPrepend(new VInt(speed), $List$Empty$const)),
      );
    } else if (v.tag === "Path") {
      let shape = $.head;
      let rest = $.tail;
      return new VData(
        "Path",
        listPrepend(
          new VData(
            "Spin",
            listPrepend(shape, listPrepend(new VInt(speed), $List$Empty$const)),
          ),
          rest,
        ),
      );
    } else {
      return new VData(
        "Spin",
        listPrepend(v, listPrepend(new VInt(speed), $List$Empty$const)),
      );
    }
  } else {
    return v;
  }
}

function map_points(v, f) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      let tag = v.tag;
      let fields = $;
      return new VData(
        tag,
        $list.map(fields, (_capture) => { return map_points(_capture, f); }),
      );
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        let tag = v.tag;
        let fields = $;
        return new VData(
          tag,
          $list.map(fields, (_capture) => { return map_points(_capture, f); }),
        );
      } else if ($1.tail instanceof $Empty) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let $3 = $1.head;
          if ($3 instanceof VInt) {
            let $4 = v.tag;
            if ($4 === "Point") {
              let x = $2[0];
              let y = $3[0];
              let $5 = f($int.to_float(x), $int.to_float(y));
              let x2 = $5[0];
              let y2 = $5[1];
              return new VData(
                "Point",
                listPrepend(
                  new VInt($kaleidoscope.round(x2)),
                  listPrepend(
                    new VInt($kaleidoscope.round(y2)),
                    $List$Empty$const,
                  ),
                ),
              );
            } else {
              let tag = $4;
              let fields = $;
              return new VData(
                tag,
                $list.map(
                  fields,
                  (_capture) => { return map_points(_capture, f); },
                ),
              );
            }
          } else {
            let tag = v.tag;
            let fields = $;
            return new VData(
              tag,
              $list.map(
                fields,
                (_capture) => { return map_points(_capture, f); },
              ),
            );
          }
        } else {
          let tag = v.tag;
          let fields = $;
          return new VData(
            tag,
            $list.map(fields, (_capture) => { return map_points(_capture, f); }),
          );
        }
      } else {
        let tag = v.tag;
        let fields = $;
        return new VData(
          tag,
          $list.map(fields, (_capture) => { return map_points(_capture, f); }),
        );
      }
    }
  } else {
    return v;
  }
}

function reflect_value(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      let $1 = v.tag;
      if ($1 === "Point") {
        return map_points(v, $kaleidoscope.reflect_point);
      } else {
        let tag = $1;
        let fields = $;
        return new VData(tag, $list.map(fields, reflect_value));
      }
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        let $2 = v.tag;
        if ($2 === "Point") {
          return map_points(v, $kaleidoscope.reflect_point);
        } else {
          let tag = $2;
          let fields = $;
          return new VData(tag, $list.map(fields, reflect_value));
        }
      } else if ($1.tail instanceof $Empty) {
        let $2 = $1.head;
        if ($2 instanceof VInt) {
          let $3 = v.tag;
          if ($3 === "Spin") {
            let inner = $.head;
            let speed = $2[0];
            return new VData(
              "Spin",
              listPrepend(
                reflect_value(inner),
                listPrepend(new VInt(0 - speed), $List$Empty$const),
              ),
            );
          } else if ($3 === "Point") {
            return map_points(v, $kaleidoscope.reflect_point);
          } else {
            let tag = $3;
            let fields = $;
            return new VData(tag, $list.map(fields, reflect_value));
          }
        } else {
          let $3 = v.tag;
          if ($3 === "Point") {
            return map_points(v, $kaleidoscope.reflect_point);
          } else {
            let tag = $3;
            let fields = $;
            return new VData(tag, $list.map(fields, reflect_value));
          }
        }
      } else {
        let $2 = v.tag;
        if ($2 === "Point") {
          return map_points(v, $kaleidoscope.reflect_point);
        } else {
          let tag = $2;
          let fields = $;
          return new VData(tag, $list.map(fields, reflect_value));
        }
      }
    }
  } else {
    return v;
  }
}

function kaleidoscope_builtins() {
  return listPrepend(
    builtin(
      "mirror",
      2,
      (args) => {
        if (args instanceof $Empty) {
          return expects("mirror", "a positive int and a list of paths");
        } else {
          let $ = args.tail;
          if ($ instanceof $Empty) {
            return expects("mirror", "a positive int and a list of paths");
          } else if ($.tail instanceof $Empty) {
            let $1 = args.head;
            if ($1 instanceof VInt) {
              let $2 = $.head;
              if ($2 instanceof VList) {
                let n = $1[0];
                if (n > 0) {
                  let xs = $2[0];
                  $limits.charge(n * $list.length(xs));
                  return new Ok(
                    new VList(
                      $list.flat_map(
                        $kaleidoscope.range(0, n),
                        (i) => {
                          let degrees = $kaleidoscope.wedge_angle(i, n);
                          return $list.map(
                            xs,
                            (_capture) => {
                              return map_points(
                                _capture,
                                (x, y) => {
                                  return $kaleidoscope.rotate(x, y, degrees);
                                },
                              );
                            },
                          );
                        },
                      ),
                    ),
                  );
                } else {
                  return expects("mirror", "a positive int and a list of paths");
                }
              } else {
                return expects("mirror", "a positive int and a list of paths");
              }
            } else {
              return expects("mirror", "a positive int and a list of paths");
            }
          } else {
            return expects("mirror", "a positive int and a list of paths");
          }
        }
      },
    ),
    listPrepend(
      builtin(
        "reflect",
        1,
        (args) => {
          if (args instanceof $Empty) {
            return expects("reflect", "a list of paths");
          } else if (args.tail instanceof $Empty) {
            let $ = args.head;
            if ($ instanceof VList) {
              let xs = $[0];
              $limits.charge($list.length(xs));
              return new Ok(
                new VList($list.append(xs, $list.map(xs, reflect_value))),
              );
            } else {
              return expects("reflect", "a list of paths");
            }
          } else {
            return expects("reflect", "a list of paths");
          }
        },
      ),
      listPrepend(
        builtin(
          "spin",
          2,
          (args) => {
            if (args instanceof $Empty) {
              return expects("spin", "an int and a list of paths");
            } else {
              let $ = args.tail;
              if ($ instanceof $Empty) {
                return expects("spin", "an int and a list of paths");
              } else if ($.tail instanceof $Empty) {
                let $1 = args.head;
                if ($1 instanceof VInt) {
                  let $2 = $.head;
                  if ($2 instanceof VList) {
                    let speed = $1[0];
                    let xs = $2[0];
                    $limits.charge($list.length(xs));
                    return new Ok(
                      new VList(
                        $list.map(
                          xs,
                          (_capture) => { return spin_value(_capture, speed); },
                        ),
                      ),
                    );
                  } else {
                    return expects("spin", "an int and a list of paths");
                  }
                } else {
                  return expects("spin", "an int and a list of paths");
                }
              } else {
                return expects("spin", "an int and a list of paths");
              }
            }
          },
        ),
        listPrepend(
          builtin(
            "rainbow",
            1,
            (args) => {
              if (args instanceof $Empty) {
                return expects("rainbow", "a list of paths");
              } else if (args.tail instanceof $Empty) {
                let $ = args.head;
                if ($ instanceof VList) {
                  let xs = $[0];
                  $limits.charge($list.length(xs));
                  return new Ok(new VList($list.map(xs, rainbow_value)));
                } else {
                  return expects("rainbow", "a list of paths");
                }
              } else {
                return expects("rainbow", "a list of paths");
              }
            },
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function list_builtins() {
  return listPrepend(
    builtin(
      "list.map",
      2,
      (args) => {
        if (args instanceof $Empty) {
          return expects("list.map", "a list and a function");
        } else {
          let $ = args.tail;
          if ($ instanceof $Empty) {
            return expects("list.map", "a list and a function");
          } else if ($.tail instanceof $Empty) {
            let $1 = args.head;
            if ($1 instanceof VList) {
              let f = $.head;
              let xs = $1[0];
              return $result.map(
                $list.try_map(
                  xs,
                  (x) => { return apply(f, listPrepend(x, $List$Empty$const)); },
                ),
                (var0) => { return new VList(var0); },
              );
            } else {
              return expects("list.map", "a list and a function");
            }
          } else {
            return expects("list.map", "a list and a function");
          }
        }
      },
    ),
    listPrepend(
      builtin(
        "list.filter",
        2,
        (args) => {
          if (args instanceof $Empty) {
            return expects("list.filter", "a list and a function");
          } else {
            let $ = args.tail;
            if ($ instanceof $Empty) {
              return expects("list.filter", "a list and a function");
            } else if ($.tail instanceof $Empty) {
              let $1 = args.head;
              if ($1 instanceof VList) {
                let keep = $.head;
                let xs = $1[0];
                return $result.map(
                  $list.try_fold(
                    xs,
                    $List$Empty$const,
                    (acc, x) => {
                      let $2 = apply(keep, listPrepend(x, $List$Empty$const));
                      if ($2 instanceof Ok) {
                        let $3 = $2[0];
                        if ($3 instanceof VBool) {
                          if ($3[0]) {
                            return new Ok(listPrepend(x, acc));
                          } else {
                            return new Ok(acc);
                          }
                        } else {
                          return new Error(
                            new TypeError(
                              "list.filter's function must return True or False",
                            ),
                          );
                        }
                      } else {
                        return $2;
                      }
                    },
                  ),
                  (kept) => { return new VList($list.reverse(kept)); },
                );
              } else {
                return expects("list.filter", "a list and a function");
              }
            } else {
              return expects("list.filter", "a list and a function");
            }
          }
        },
      ),
      listPrepend(
        builtin(
          "list.append",
          2,
          (args) => {
            if (args instanceof $Empty) {
              return expects("list.append", "two lists");
            } else {
              let $ = args.tail;
              if ($ instanceof $Empty) {
                return expects("list.append", "two lists");
              } else if ($.tail instanceof $Empty) {
                let $1 = args.head;
                if ($1 instanceof VList) {
                  let $2 = $.head;
                  if ($2 instanceof VList) {
                    let xs = $1[0];
                    let ys = $2[0];
                    $limits.charge($list.length(xs));
                    return new Ok(new VList($list.append(xs, ys)));
                  } else {
                    return expects("list.append", "two lists");
                  }
                } else {
                  return expects("list.append", "two lists");
                }
              } else {
                return expects("list.append", "two lists");
              }
            }
          },
        ),
        listPrepend(
          builtin(
            "list.length",
            1,
            (args) => {
              if (args instanceof $Empty) {
                return expects("list.length", "a list");
              } else if (args.tail instanceof $Empty) {
                let $ = args.head;
                if ($ instanceof VList) {
                  let xs = $[0];
                  let length = $list.length(xs);
                  $limits.charge(length);
                  return new Ok(new VInt(length));
                } else {
                  return expects("list.length", "a list");
                }
              } else {
                return expects("list.length", "a list");
              }
            },
          ),
          listPrepend(
            builtin(
              "list.flatten",
              1,
              (args) => {
                if (args instanceof $Empty) {
                  return expects("list.flatten", "a list of lists");
                } else if (args.tail instanceof $Empty) {
                  let $ = args.head;
                  if ($ instanceof VList) {
                    let xss = $[0];
                    return $result.try$(
                      $list.try_map(
                        xss,
                        (xs) => {
                          if (xs instanceof VList) {
                            let elements = xs[0];
                            return new Ok(elements);
                          } else {
                            return expects("list.flatten", "a list");
                          }
                        },
                      ),
                      (lists) => {
                        let total = $list.fold(
                          lists,
                          0,
                          (n, l) => { return n + $list.length(l); },
                        );
                        $limits.charge($list.length(lists) + total);
                        return new Ok(new VList($list.flatten(lists)));
                      },
                    );
                  } else {
                    return expects("list.flatten", "a list of lists");
                  }
                } else {
                  return expects("list.flatten", "a list of lists");
                }
              },
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

function constructors() {
  return $list.map(
    $evaluator.constructors,
    (entry) => {
      let tag = entry[0];
      let fields = entry[1];
      return builtin(
        tag,
        $list.length(fields),
        (args) => { return new Ok(new VData(tag, args)); },
      );
    },
  );
}

function int_cmp(name, op) {
  return builtin(
    name,
    2,
    (args) => {
      if (args instanceof $Empty) {
        return expects(name, "two ints");
      } else {
        let $ = args.tail;
        if ($ instanceof $Empty) {
          return expects(name, "two ints");
        } else if ($.tail instanceof $Empty) {
          let $1 = args.head;
          if ($1 instanceof VInt) {
            let $2 = $.head;
            if ($2 instanceof VInt) {
              let x = $1[0];
              let y = $2[0];
              return new Ok(new VBool(op(x, y)));
            } else {
              return expects(name, "two ints");
            }
          } else {
            return expects(name, "two ints");
          }
        } else {
          return expects(name, "two ints");
        }
      }
    },
  );
}

function int_op(name, op) {
  return builtin(
    name,
    2,
    (args) => {
      if (args instanceof $Empty) {
        return expects(name, "two ints");
      } else {
        let $ = args.tail;
        if ($ instanceof $Empty) {
          return expects(name, "two ints");
        } else if ($.tail instanceof $Empty) {
          let $1 = args.head;
          if ($1 instanceof VInt) {
            let $2 = $.head;
            if ($2 instanceof VInt) {
              let x = $1[0];
              let y = $2[0];
              return new Ok(new VInt(op(x, y)));
            } else {
              return expects(name, "two ints");
            }
          } else {
            return expects(name, "two ints");
          }
        } else {
          return expects(name, "two ints");
        }
      }
    },
  );
}

function bool_op(name, op) {
  return builtin(
    name,
    2,
    (args) => {
      if (args instanceof $Empty) {
        return expects(name, "two Bools");
      } else {
        let $ = args.tail;
        if ($ instanceof $Empty) {
          return expects(name, "two Bools");
        } else if ($.tail instanceof $Empty) {
          let $1 = args.head;
          if ($1 instanceof VBool) {
            let $2 = $.head;
            if ($2 instanceof VBool) {
              let x = $1[0];
              let y = $2[0];
              return new Ok(new VBool(op(x, y)));
            } else {
              return expects(name, "two Bools");
            }
          } else {
            return expects(name, "two Bools");
          }
        } else {
          return expects(name, "two Bools");
        }
      }
    },
  );
}

function value_equal_lists(loop$xs, loop$ys) {
  while (true) {
    let xs = loop$xs;
    let ys = loop$ys;
    if (xs instanceof $Empty) {
      if (ys instanceof $Empty) {
        return new Ok(true);
      } else {
        return new Ok(false);
      }
    } else if (ys instanceof $Empty) {
      return new Ok(false);
    } else {
      let x = xs.head;
      let rx = xs.tail;
      let y = ys.head;
      let ry = ys.tail;
      let $ = value_equal(x, y);
      if ($ instanceof Ok && $[0]) {
        loop$xs = rx;
        loop$ys = ry;
      } else {
        return $;
      }
    }
  }
}

function value_equal(a, b) {
  $limits.charge(1);
  if (a instanceof VBool && b instanceof VBool) {
    let x = a[0];
    let y = b[0];
    return new Ok(x === y);
  } else if (a instanceof VInt && b instanceof VInt) {
    let x = a[0];
    let y = b[0];
    return new Ok(x === y);
  } else if (a instanceof VList && b instanceof VList) {
    let xs = a[0];
    let ys = b[0];
    return value_equal_lists(xs, ys);
  } else if (a instanceof VData && b instanceof VData) {
    let t1 = a.tag;
    let xs = a.fields;
    let t2 = b.tag;
    let ys = b.fields;
    let $ = t1 === t2;
    if ($) {
      return value_equal_lists(xs, ys);
    } else {
      return new Ok(false);
    }
  } else {
    return new Ok(false);
  }
}

function builtin_not_eq(args) {
  if (args instanceof $Empty) {
    return expects("!=", "two values");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("!=", "two values");
    } else if ($.tail instanceof $Empty) {
      let a = args.head;
      let b = $.head;
      return $result.map(
        value_equal(a, b),
        (equal) => { return new VBool(!equal); },
      );
    } else {
      return expects("!=", "two values");
    }
  }
}

function builtin_eq(args) {
  if (args instanceof $Empty) {
    return expects("==", "two values");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("==", "two values");
    } else if ($.tail instanceof $Empty) {
      let a = args.head;
      let b = $.head;
      return $result.map(
        value_equal(a, b),
        (var0) => { return new VBool(var0); },
      );
    } else {
      return expects("==", "two values");
    }
  }
}

function builtin_abs(args) {
  if (args instanceof $Empty) {
    return expects("abs", "one int");
  } else if (args.tail instanceof $Empty) {
    let $ = args.head;
    if ($ instanceof VInt) {
      let n = $[0];
      return new Ok(new VInt($int.absolute_value(n)));
    } else {
      return expects("abs", "one int");
    }
  } else {
    return expects("abs", "one int");
  }
}

function builtin_random(args) {
  if (args instanceof $Empty) {
    return expects("random", "two ints");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("random", "two ints");
    } else if ($.tail instanceof $Empty) {
      let $1 = args.head;
      if ($1 instanceof VInt) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let min = $1[0];
          let max = $2[0];
          let $3 = max <= min;
          if ($3) {
            return new Ok(new VInt(min));
          } else {
            return new Ok(
              new VInt(
                min + $float.truncate(
                  $float.random() * $int.to_float(max - min),
                ),
              ),
            );
          }
        } else {
          return expects("random", "two ints");
        }
      } else {
        return expects("random", "two ints");
      }
    } else {
      return expects("random", "two ints");
    }
  }
}

function builtins() {
  return $dict.from_list(
    listPrepend(
      builtin("random", 2, builtin_random),
      listPrepend(
        builtin("abs", 1, builtin_abs),
        listPrepend(
          builtin("==", 2, builtin_eq),
          listPrepend(
            builtin("!=", 2, builtin_not_eq),
            listPrepend(
              bool_op("&&", (x, y) => { return x && y; }),
              listPrepend(
                bool_op("||", (x, y) => { return x || y; }),
                listPrepend(
                  int_op("+", (x, y) => { return x + y; }),
                  listPrepend(
                    int_op("-", (x, y) => { return x - y; }),
                    listPrepend(
                      int_op("*", (x, y) => { return x * y; }),
                      listPrepend(
                        int_op("/", (x, y) => { return divideInt(x, y); }),
                        listPrepend(
                          int_op("%", (x, y) => { return remainderInt(x, y); }),
                          listPrepend(
                            int_cmp("<", (x, y) => { return x < y; }),
                            listPrepend(
                              int_cmp(">", (x, y) => { return x > y; }),
                              listPrepend(
                                int_cmp("<=", (x, y) => { return x <= y; }),
                                listPrepend(
                                  int_cmp(">=", (x, y) => { return x >= y; }),
                                  $list.flatten(
                                    listPrepend(
                                      constructors(),
                                      listPrepend(
                                        list_builtins(),
                                        listPrepend(
                                          kaleidoscope_builtins(),
                                          $List$Empty$const,
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

/**
 * A new global frame that binds the built-ins, ready for
 * parser.parse_program to add a program's functions.
 */
export function global_frame() {
  let frame = $mutable_dict.new$();
  let bind = (name, value) => {
    return $mutable_dict.insert(frame, name, value);
  };
  $dict.each(builtins(), bind);
  return frame;
}
