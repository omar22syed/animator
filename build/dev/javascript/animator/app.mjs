//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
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
} from "./gleam.mjs";
import * as $library_store from "./library_store.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, shape_slider, speed, drawings, selected, new_name) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.drawings = drawings;
    this.selected = selected;
    this.new_name = new_name;
  }
}
export const Model$Model = (source, code_open, output, shape_slider, speed, drawings, selected, new_name) =>
  new Model(source,
  code_open,
  output,
  shape_slider,
  speed,
  drawings,
  selected,
  new_name);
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
export const Model$Model$selected = (value) => value.selected;
export const Model$Model$6 = (value) => value.selected;
export const Model$Model$new_name = (value) => value.new_name;
export const Model$Model$7 = (value) => value.new_name;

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

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class ResetAnimation extends $CustomType {}
export const Msg$ResetAnimation$const = new ResetAnimation();
export const Msg$ResetAnimation = () => Msg$ResetAnimation$const;
export const Msg$isResetAnimation = (value) => value instanceof ResetAnimation;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class SetNewName extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetNewName = ($0) => new SetNewName($0);
export const Msg$isSetNewName = (value) => value instanceof SetNewName;
export const Msg$SetNewName$0 = (value) => value[0];

export class CreateDrawing extends $CustomType {}
export const Msg$CreateDrawing$const = new CreateDrawing();
export const Msg$CreateDrawing = () => Msg$CreateDrawing$const;
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://omar22syed.github.io/animator/";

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

export function init(_) {
  let saved = $library_store.load();
  let _block;
  if (saved instanceof $Empty) {
    _block = $examples.all;
  } else {
    _block = saved;
  }
  let drawings = _block;
  let wanted = $library_store.load_selected();
  let _block$1;
  let $1 = $list.key_find(drawings, wanted);
  if ($1 instanceof Ok) {
    let code = $1[0];
    _block$1 = [wanted, code];
  } else {
    if (drawings instanceof $Empty) {
      _block$1 = ["untitled", default_code];
    } else {
      let name = drawings.head[0];
      let code = drawings.head[1];
      _block$1 = [name, code];
    }
  }
  let $ = _block$1;
  let selected = $[0];
  let source = $[1];
  return [
    new Model(source, true, "", 10, 1.0, drawings, selected, ""),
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

function draw_paths(paths, speed) {
  return $effect.from(
    (_) => {
      let rendered = $list.map(
        paths,
        (path) => { return $render.render_path(path, "#2563eb"); },
      );
      $render.set_drawing(rendered);
      $render.reset_clock();
      return $render.set_speed(speed);
    },
  );
}

function set_animation_speed(speed) {
  return $effect.from((_) => { return $render.set_speed(speed); });
}

function restart_animation() {
  return $effect.from((_) => { return $render.reset_clock(); });
}

function evaluate_code(model, source) {
  let $ = run_source(model.shape_slider, source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        source,
        model.code_open,
        "",
        model.shape_slider,
        model.speed,
        model.drawings,
        model.selected,
        model.new_name,
      ),
      draw_paths(paths, model.speed),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        source,
        model.code_open,
        msg,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.selected,
        model.new_name,
      ),
      $effect.from(
        (_) => {
          $render.set_drawing($List$Empty$const);
          return $render.reset_clock();
        },
      ),
    ];
  }
}

function save_drawings(drawings) {
  return $effect.from((_) => { return $library_store.save(drawings); });
}

function save_selected(name) {
  return $effect.from((_) => { return $library_store.save_selected(name); });
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let drawings = $list.map(
      model.drawings,
      (entry) => {
        let name = entry[0];
        let code = entry[1];
        let $ = name === model.selected;
        if ($) {
          return [name, text];
        } else {
          return [name, code];
        }
      },
    );
    let updated = new Model(
      model.source,
      model.code_open,
      model.output,
      model.shape_slider,
      model.speed,
      drawings,
      model.selected,
      model.new_name,
    );
    let $ = evaluate_code(updated, text);
    let next = $[0];
    let draw_effect = $[1];
    return [
      next,
      $effect.batch(
        listPrepend(
          draw_effect,
          listPrepend(save_drawings(drawings), $List$Empty$const),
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
        model.selected,
        model.new_name,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetShape) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let n = $[0];
      let updated = new Model(
        model.source,
        model.code_open,
        model.output,
        n,
        model.speed,
        model.drawings,
        model.selected,
        model.new_name,
      );
      return evaluate_code(updated, model.source);
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let $ = $float.parse(value);
    if ($ instanceof Ok) {
      let speed = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          speed,
          model.drawings,
          model.selected,
          model.new_name,
        ),
        set_animation_speed(speed),
      ];
    } else {
      let $1 = $int.parse(value);
      if ($1 instanceof Ok) {
        let n = $1[0];
        let speed = $int.to_float(n);
        return [
          new Model(
            model.source,
            model.code_open,
            model.output,
            model.shape_slider,
            speed,
            model.drawings,
            model.selected,
            model.new_name,
          ),
          set_animation_speed(speed),
        ];
      } else {
        return [model, $effect.none()];
      }
    }
  } else if (msg instanceof ResetAnimation) {
    return [model, restart_animation()];
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    let $ = $list.key_find(model.drawings, name);
    if ($ instanceof Ok) {
      let code = $[0];
      let updated = new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawings,
        name,
        model.new_name,
      );
      let $1 = evaluate_code(updated, code);
      let next = $1[0];
      let draw_effect = $1[1];
      return [
        next,
        $effect.batch(
          listPrepend(
            save_drawings(model.drawings),
            listPrepend(
              save_selected(name),
              listPrepend(
                $editor.mount(code, (var0) => { return new SetCode(var0); }),
                listPrepend(draw_effect, $List$Empty$const),
              ),
            ),
          ),
        ),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetNewName) {
    let name = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.selected,
        name,
      ),
      $effect.none(),
    ];
  } else {
    let name = $string.trim(model.new_name);
    if (name === "") {
      return [model, $effect.none()];
    } else {
      let $ = $list.key_find(model.drawings, name);
      if ($ instanceof Ok) {
        return [
          new Model(
            model.source,
            model.code_open,
            "Drawing name already exists",
            model.shape_slider,
            model.speed,
            model.drawings,
            model.selected,
            model.new_name,
          ),
          $effect.none(),
        ];
      } else {
        let drawings = $list.append(
          model.drawings,
          listPrepend([name, default_code], $List$Empty$const),
        );
        let updated = new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          drawings,
          name,
          "",
        );
        let $1 = evaluate_code(updated, default_code);
        let next = $1[0];
        let draw_effect = $1[1];
        return [
          next,
          $effect.batch(
            listPrepend(
              save_drawings(drawings),
              listPrepend(
                save_selected(name),
                listPrepend(
                  $editor.mount(
                    default_code,
                    (var0) => { return new SetCode(var0); },
                  ),
                  listPrepend(draw_effect, $List$Empty$const),
                ),
              ),
            ),
          ),
        ];
      }
    }
  }
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $html.div(
        $List$Empty$const,
        listPrepend(
          $html.label(
            $List$Empty$const,
            listPrepend(
              $html.text("Shape size: "),
              listPrepend(
                $html.text($int.to_string(model.shape_slider)),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.input(
              listPrepend(
                $attr.type_("range"),
                listPrepend(
                  $attr.attribute("data-test-id", "shape-slider"),
                  listPrepend(
                    $attr.attribute("min", "0"),
                    listPrepend(
                      $attr.attribute("max", "100"),
                      listPrepend(
                        $attr.attribute("step", "1"),
                        listPrepend(
                          $attr.value($int.to_string(model.shape_slider)),
                          listPrepend(
                            $event.on_input(
                              (var0) => { return new SetShape(var0); },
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
        $html.div(
          $List$Empty$const,
          listPrepend(
            $html.label(
              $List$Empty$const,
              listPrepend(
                $html.text("Animation speed: "),
                listPrepend(
                  $html.text($float.to_string(model.speed)),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.attribute("data-test-id", "speed-slider"),
                    listPrepend(
                      $attr.attribute("min", "-3"),
                      listPrepend(
                        $attr.attribute("max", "3"),
                        listPrepend(
                          $attr.attribute("step", "0.1"),
                          listPrepend(
                            $attr.value($float.to_string(model.speed)),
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
              $event.on_click(Msg$ResetAnimation$const),
              $List$Empty$const,
            ),
            listPrepend($html.text("Restart Animation"), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_library(model) {
  return $html.div(
    listPrepend($attr.class$("drawing-library"), $List$Empty$const),
    listPrepend(
      $html.label(
        $List$Empty$const,
        listPrepend($html.text("Drawing Library"), $List$Empty$const),
      ),
      listPrepend(
        $html.select(
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $attr.value(model.selected),
              listPrepend(
                $event.on_change((var0) => { return new SelectDrawing(var0); }),
                $List$Empty$const,
              ),
            ),
          ),
          $list.map(
            model.drawings,
            (entry) => {
              let name = entry[0];
              return $html.option(
                listPrepend(
                  $attr.value(name),
                  listPrepend(
                    $attr.selected(name === model.selected),
                    $List$Empty$const,
                  ),
                ),
                name,
              );
            },
          ),
        ),
        listPrepend(
          $html.input(
            listPrepend(
              $attr.type_("text"),
              listPrepend(
                $attr.value(model.new_name),
                listPrepend(
                  $attr.placeholder("New drawing name"),
                  listPrepend(
                    $event.on_input((var0) => { return new SetNewName(var0); }),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $event.on_click(Msg$CreateDrawing$const),
                $List$Empty$const,
              ),
              listPrepend($html.text("New Drawing"), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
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

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_library(model),
        listPrepend(
          view_controls(model),
          listPrepend(
            $element.element(
              "canvas",
              listPrepend(
                $attr.id("animation-canvas"),
                listPrepend(
                  $attr.attribute("width", "800"),
                  listPrepend(
                    $attr.attribute("height", "600"),
                    $List$Empty$const,
                  ),
                ),
              ),
              $List$Empty$const,
            ),
            listPrepend(
              $html.pre(
                listPrepend($attr.class$("output"), $List$Empty$const),
                listPrepend($html.text(model.output), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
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
      409,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 11732,
        end: 11781,
        pattern_start: 11743,
        pattern_end: 11748
      }
    )
  }
  return undefined;
}
