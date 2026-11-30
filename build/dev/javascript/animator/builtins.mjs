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
import * as $limits from "./limits.mjs";
import * as $mutable_dict from "./mutable_dict.mjs";
import { sin, cos } from "./trig_ffi.mjs";

const pi = 3.141592653589793;

function expects(name, what) {
  return new Error(new TypeError((name + " expects ") + what));
}

function transform_point(name, p, point) {
  if (p instanceof VData) {
    let $ = p.fields;
    if ($ instanceof $Empty) {
      return expects(name, "Points with int coordinates");
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return expects(name, "Points with int coordinates");
      } else if ($1.tail instanceof $Empty) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let $3 = $1.head;
          if ($3 instanceof VInt && p.tag === "Point") {
            let x = $2[0];
            let y = $3[0];
            let $4 = point(x, y);
            let nx = $4[0];
            let ny = $4[1];
            return new Ok(
              new VData(
                "Point",
                listPrepend(
                  new VInt(nx),
                  listPrepend(new VInt(ny), $List$Empty$const),
                ),
              ),
            );
          } else {
            return expects(name, "Points with int coordinates");
          }
        } else {
          return expects(name, "Points with int coordinates");
        }
      } else {
        return expects(name, "Points with int coordinates");
      }
    }
  } else {
    return expects(name, "Points with int coordinates");
  }
}

function transform_shape(name, shape, point, radius) {
  if (shape instanceof VData) {
    let $ = shape.fields;
    if ($ instanceof $Empty) {
      let tag = shape.tag;
      let fields = $;
      return $result.map(
        $list.try_map(
          fields,
          (field) => {
            if (field instanceof VData && field.tag === "Point") {
              return transform_point(name, field, point);
            } else {
              let other = field;
              return new Ok(other);
            }
          },
        ),
        (transformed) => { return new VData(tag, transformed); },
      );
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        let tag = shape.tag;
        let fields = $;
        return $result.map(
          $list.try_map(
            fields,
            (field) => {
              if (field instanceof VData && field.tag === "Point") {
                return transform_point(name, field, point);
              } else {
                let other = field;
                return new Ok(other);
              }
            },
          ),
          (transformed) => { return new VData(tag, transformed); },
        );
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          let tag = shape.tag;
          let fields = $;
          return $result.map(
            $list.try_map(
              fields,
              (field) => {
                if (field instanceof VData && field.tag === "Point") {
                  return transform_point(name, field, point);
                } else {
                  let other = field;
                  return new Ok(other);
                }
              },
            ),
            (transformed) => { return new VData(tag, transformed); },
          );
        } else if ($2.tail instanceof $Empty) {
          let $3 = $1.head;
          if ($3 instanceof VInt) {
            let $4 = shape.tag;
            if ($4 === "Circle") {
              let center = $.head;
              let color = $2.head;
              let r = $3[0];
              return $result.map(
                transform_point(name, center, point),
                (c) => {
                  return new VData(
                    "Circle",
                    listPrepend(
                      c,
                      listPrepend(
                        new VInt(radius(r)),
                        listPrepend(color, $List$Empty$const),
                      ),
                    ),
                  );
                },
              );
            } else {
              let tag = $4;
              let fields = $;
              return $result.map(
                $list.try_map(
                  fields,
                  (field) => {
                    if (field instanceof VData && field.tag === "Point") {
                      return transform_point(name, field, point);
                    } else {
                      let other = field;
                      return new Ok(other);
                    }
                  },
                ),
                (transformed) => { return new VData(tag, transformed); },
              );
            }
          } else {
            let tag = shape.tag;
            let fields = $;
            return $result.map(
              $list.try_map(
                fields,
                (field) => {
                  if (field instanceof VData && field.tag === "Point") {
                    return transform_point(name, field, point);
                  } else {
                    let other = field;
                    return new Ok(other);
                  }
                },
              ),
              (transformed) => { return new VData(tag, transformed); },
            );
          }
        } else {
          let tag = shape.tag;
          let fields = $;
          return $result.map(
            $list.try_map(
              fields,
              (field) => {
                if (field instanceof VData && field.tag === "Point") {
                  return transform_point(name, field, point);
                } else {
                  let other = field;
                  return new Ok(other);
                }
              },
            ),
            (transformed) => { return new VData(tag, transformed); },
          );
        }
      }
    }
  } else {
    return expects(name, "Paths whose shapes are records");
  }
}

function transform_paths(name, paths, point, radius) {
  if (paths instanceof VList) {
    let ps = paths[0];
    $limits.charge($list.length(ps));
    let _pipe = $list.try_map(
      ps,
      (p) => {
        if (p instanceof VData) {
          let $ = p.fields;
          if ($ instanceof $Empty) {
            return expects(name, "a list of Paths");
          } else {
            let $1 = $.tail;
            if ($1 instanceof $Empty) {
              return expects(name, "a list of Paths");
            } else {
              let $2 = $1.tail;
              if ($2 instanceof $Empty) {
                return expects(name, "a list of Paths");
              } else {
                let $3 = $2.tail;
                if ($3 instanceof $Empty) {
                  return expects(name, "a list of Paths");
                } else if ($3.tail instanceof $Empty && p.tag === "Path") {
                  let shape = $.head;
                  let start = $1.head;
                  let end = $2.head;
                  let thickness = $3.head;
                  return $result.map(
                    transform_shape(name, shape, point, radius),
                    (s) => {
                      return new VData(
                        "Path",
                        listPrepend(
                          s,
                          listPrepend(
                            start,
                            listPrepend(
                              end,
                              listPrepend(thickness, $List$Empty$const),
                            ),
                          ),
                        ),
                      );
                    },
                  );
                } else {
                  return expects(name, "a list of Paths");
                }
              }
            }
          }
        } else {
          return expects(name, "a list of Paths");
        }
      },
    );
    return $result.map(_pipe, (var0) => { return new VList(var0); });
  } else {
    return expects(name, "a list of Paths");
  }
}

function builtin(name, num_args, run) {
  return [name, new VFunc(new Builtin(name, num_args, run))];
}

function builtin_hsl(args) {
  if (args instanceof $Empty) {
    return expects("hsl", "three ints (hue, saturation, lightness)");
  } else {
    let $ = args.tail;
    if ($ instanceof $Empty) {
      return expects("hsl", "three ints (hue, saturation, lightness)");
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return expects("hsl", "three ints (hue, saturation, lightness)");
      } else if ($1.tail instanceof $Empty) {
        let $2 = args.head;
        if ($2 instanceof VInt) {
          let $3 = $.head;
          if ($3 instanceof VInt) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let h = $2[0];
              let s = $3[0];
              let l = $4[0];
              let hue = $int.to_float(((h % 360) + 360) % 360) / 60.0;
              let sat = $int.to_float($int.clamp(s, 0, 100)) / 100.0;
              let light = $int.to_float($int.clamp(l, 0, 100)) / 100.0;
              let chroma = (1.0 - $float.absolute_value((2.0 * light) - 1.0)) * sat;
              let sector = $float.truncate(hue);
              let hue_mod_2 = hue - (2.0 * $int.to_float(
                globalThis.Math.trunc(sector / 2),
              ));
              let x = chroma * (1.0 - $float.absolute_value(hue_mod_2 - 1.0));
              let _block;
              if (sector === 0) {
                _block = [chroma, x, 0.0];
              } else if (sector === 1) {
                _block = [x, chroma, 0.0];
              } else if (sector === 2) {
                _block = [0.0, chroma, x];
              } else if (sector === 3) {
                _block = [0.0, x, chroma];
              } else if (sector === 4) {
                _block = [x, 0.0, chroma];
              } else {
                _block = [chroma, 0.0, x];
              }
              let $5 = _block;
              let r = $5[0];
              let g = $5[1];
              let b = $5[2];
              let m = light - (chroma / 2.0);
              let channel = (v) => {
                return new VInt($float.round((v + m) * 255.0));
              };
              return new Ok(
                new VData(
                  "Color",
                  listPrepend(
                    channel(r),
                    listPrepend(
                      channel(g),
                      listPrepend(channel(b), $List$Empty$const),
                    ),
                  ),
                ),
              );
            } else {
              return expects("hsl", "three ints (hue, saturation, lightness)");
            }
          } else {
            return expects("hsl", "three ints (hue, saturation, lightness)");
          }
        } else {
          return expects("hsl", "three ints (hue, saturation, lightness)");
        }
      } else {
        return expects("hsl", "three ints (hue, saturation, lightness)");
      }
    }
  }
}

function extension_builtins() {
  return listPrepend(
    builtin("hsl", 3, builtin_hsl),
    listPrepend(
      builtin(
        "translate",
        3,
        (args) => {
          if (args instanceof $Empty) {
            return expects("translate", "a list of Paths and two ints");
          } else {
            let $ = args.tail;
            if ($ instanceof $Empty) {
              return expects("translate", "a list of Paths and two ints");
            } else {
              let $1 = $.tail;
              if ($1 instanceof $Empty) {
                return expects("translate", "a list of Paths and two ints");
              } else if ($1.tail instanceof $Empty) {
                let $2 = $.head;
                if ($2 instanceof VInt) {
                  let $3 = $1.head;
                  if ($3 instanceof VInt) {
                    let paths = args.head;
                    let dx = $2[0];
                    let dy = $3[0];
                    return transform_paths(
                      "translate",
                      paths,
                      (x, y) => { return [x + dx, y + dy]; },
                      (r) => { return r; },
                    );
                  } else {
                    return expects("translate", "a list of Paths and two ints");
                  }
                } else {
                  return expects("translate", "a list of Paths and two ints");
                }
              } else {
                return expects("translate", "a list of Paths and two ints");
              }
            }
          }
        },
      ),
      listPrepend(
        builtin(
          "rotate",
          3,
          (args) => {
            if (args instanceof $Empty) {
              return expects(
                "rotate",
                "a list of Paths, an int angle in degrees, and a Point",
              );
            } else {
              let $ = args.tail;
              if ($ instanceof $Empty) {
                return expects(
                  "rotate",
                  "a list of Paths, an int angle in degrees, and a Point",
                );
              } else {
                let $1 = $.tail;
                if ($1 instanceof $Empty) {
                  return expects(
                    "rotate",
                    "a list of Paths, an int angle in degrees, and a Point",
                  );
                } else if ($1.tail instanceof $Empty) {
                  let $2 = $.head;
                  if ($2 instanceof VInt) {
                    let $3 = $1.head;
                    if ($3 instanceof VData) {
                      let $4 = $3.fields;
                      if ($4 instanceof $Empty) {
                        return expects(
                          "rotate",
                          "a list of Paths, an int angle in degrees, and a Point",
                        );
                      } else {
                        let $5 = $4.tail;
                        if ($5 instanceof $Empty) {
                          return expects(
                            "rotate",
                            "a list of Paths, an int angle in degrees, and a Point",
                          );
                        } else if ($5.tail instanceof $Empty) {
                          let $6 = $4.head;
                          if ($6 instanceof VInt) {
                            let $7 = $5.head;
                            if ($7 instanceof VInt && $3.tag === "Point") {
                              let paths = args.head;
                              let degrees = $2[0];
                              let cx = $6[0];
                              let cy = $7[0];
                              let theta = (($int.to_float(degrees) * pi)) / 180.0;
                              let c = cos(theta);
                              let s = sin(theta);
                              return transform_paths(
                                "rotate",
                                paths,
                                (x, y) => {
                                  let dx = $int.to_float(x - cx);
                                  let dy = $int.to_float(y - cy);
                                  return [
                                    cx + $float.round((dx * c) - (dy * s)),
                                    cy + $float.round((dx * s) + (dy * c)),
                                  ];
                                },
                                (r) => { return r; },
                              );
                            } else {
                              return expects(
                                "rotate",
                                "a list of Paths, an int angle in degrees, and a Point",
                              );
                            }
                          } else {
                            return expects(
                              "rotate",
                              "a list of Paths, an int angle in degrees, and a Point",
                            );
                          }
                        } else {
                          return expects(
                            "rotate",
                            "a list of Paths, an int angle in degrees, and a Point",
                          );
                        }
                      }
                    } else {
                      return expects(
                        "rotate",
                        "a list of Paths, an int angle in degrees, and a Point",
                      );
                    }
                  } else {
                    return expects(
                      "rotate",
                      "a list of Paths, an int angle in degrees, and a Point",
                    );
                  }
                } else {
                  return expects(
                    "rotate",
                    "a list of Paths, an int angle in degrees, and a Point",
                  );
                }
              }
            }
          },
        ),
        listPrepend(
          builtin(
            "scale",
            3,
            (args) => {
              if (args instanceof $Empty) {
                return expects(
                  "scale",
                  "a list of Paths, an int percent, and a Point",
                );
              } else {
                let $ = args.tail;
                if ($ instanceof $Empty) {
                  return expects(
                    "scale",
                    "a list of Paths, an int percent, and a Point",
                  );
                } else {
                  let $1 = $.tail;
                  if ($1 instanceof $Empty) {
                    return expects(
                      "scale",
                      "a list of Paths, an int percent, and a Point",
                    );
                  } else if ($1.tail instanceof $Empty) {
                    let $2 = $.head;
                    if ($2 instanceof VInt) {
                      let $3 = $1.head;
                      if ($3 instanceof VData) {
                        let $4 = $3.fields;
                        if ($4 instanceof $Empty) {
                          return expects(
                            "scale",
                            "a list of Paths, an int percent, and a Point",
                          );
                        } else {
                          let $5 = $4.tail;
                          if ($5 instanceof $Empty) {
                            return expects(
                              "scale",
                              "a list of Paths, an int percent, and a Point",
                            );
                          } else if ($5.tail instanceof $Empty) {
                            let $6 = $4.head;
                            if ($6 instanceof VInt) {
                              let $7 = $5.head;
                              if ($7 instanceof VInt && $3.tag === "Point") {
                                let paths = args.head;
                                let percent = $2[0];
                                let cx = $6[0];
                                let cy = $7[0];
                                return transform_paths(
                                  "scale",
                                  paths,
                                  (x, y) => {
                                    return [
                                      cx + (globalThis.Math.trunc(
                                        ((x - cx) * percent) / 100
                                      )),
                                      cy + (globalThis.Math.trunc(
                                        ((y - cy) * percent) / 100
                                      )),
                                    ];
                                  },
                                  (r) => {
                                    return $int.absolute_value(
                                      globalThis.Math.trunc((r * percent) / 100),
                                    );
                                  },
                                );
                              } else {
                                return expects(
                                  "scale",
                                  "a list of Paths, an int percent, and a Point",
                                );
                              }
                            } else {
                              return expects(
                                "scale",
                                "a list of Paths, an int percent, and a Point",
                              );
                            }
                          } else {
                            return expects(
                              "scale",
                              "a list of Paths, an int percent, and a Point",
                            );
                          }
                        }
                      } else {
                        return expects(
                          "scale",
                          "a list of Paths, an int percent, and a Point",
                        );
                      }
                    } else {
                      return expects(
                        "scale",
                        "a list of Paths, an int percent, and a Point",
                      );
                    }
                  } else {
                    return expects(
                      "scale",
                      "a list of Paths, an int percent, and a Point",
                    );
                  }
                }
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
                                          extension_builtins(),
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
