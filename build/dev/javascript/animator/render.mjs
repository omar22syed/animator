//# sourceMappingURL=render.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Circle, ColorLine, Curve, Line, Point } from "./shape.mjs";
import { sin, cos } from "./trig_ffi.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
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

const pi = 3.141592653589793;

const circle_segments = 64;

const curve_segments = 32;

function count_down(loop$i, loop$acc) {
  while (true) {
    let i = loop$i;
    let acc = loop$acc;
    let $ = i < 0;
    if ($) {
      return acc;
    } else {
      loop$i = i - 1;
      loop$acc = listPrepend(i, acc);
    }
  }
}

function steps(n) {
  return count_down(n, $List$Empty$const);
}

function circle_points(center, radius) {
  return $list.map(
    steps(circle_segments),
    (i) => {
      let angle = (divideFloat(
        ((2.0 * pi) * $int.to_float(i)),
        $int.to_float(circle_segments)
      )) - (pi / 2.0);
      return new Point(
        center.x + (radius * cos(angle)),
        center.y + (radius * sin(angle)),
      );
    },
  );
}

function curve_points(a, k, b) {
  return $list.map(
    steps(curve_segments),
    (i) => {
      let t = divideFloat($int.to_float(i), $int.to_float(curve_segments));
      let s = 1.0 - t;
      let wa = s * s;
      let wk = (2.0 * s) * t;
      let wb = t * t;
      return new Point(
        ((wa * a.x) + (wk * k.x)) + (wb * b.x),
        ((wa * a.y) + (wk * k.y)) + (wb * b.y),
      );
    },
  );
}

/**
 * The polyline for a path, drawn in its shape's own color, or in color for a
 * plain Line (which has none).
 */
export function render_path(path, color) {
  let stroke = $shape.shape_color(path.shape, color);
  let _block;
  let $ = path.shape;
  if ($ instanceof Line) {
    let a = $.start;
    let b = $.end;
    _block = listPrepend(a, listPrepend(b, $List$Empty$const));
  } else if ($ instanceof ColorLine) {
    let a = $.start;
    let b = $.end;
    _block = listPrepend(a, listPrepend(b, $List$Empty$const));
  } else if ($ instanceof Curve) {
    let a = $.start;
    let k = $.control;
    let b = $.end;
    _block = curve_points(a, k, b);
  } else {
    let center = $.center;
    let radius = $.radius;
    _block = circle_points(center, radius);
  }
  let points = _block;
  return new RenderPath(points, path.thickness, stroke, path.start, path.end);
}
