//# sourceMappingURL=shape.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Color extends $CustomType {
  constructor(r, g, b) {
    super();
    this.r = r;
    this.g = g;
    this.b = b;
  }
}
export const Color$Color = (r, g, b) => new Color(r, g, b);
export const Color$isColor = (value) => value instanceof Color;
export const Color$Color$r = (value) => value.r;
export const Color$Color$0 = (value) => value.r;
export const Color$Color$g = (value) => value.g;
export const Color$Color$1 = (value) => value.g;
export const Color$Color$b = (value) => value.b;
export const Color$Color$2 = (value) => value.b;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class ColorLine extends $CustomType {
  constructor(start, end, color) {
    super();
    this.start = start;
    this.end = end;
    this.color = color;
  }
}
export const Shape$ColorLine = (start, end, color) =>
  new ColorLine(start, end, color);
export const Shape$isColorLine = (value) => value instanceof ColorLine;
export const Shape$ColorLine$start = (value) => value.start;
export const Shape$ColorLine$0 = (value) => value.start;
export const Shape$ColorLine$end = (value) => value.end;
export const Shape$ColorLine$1 = (value) => value.end;
export const Shape$ColorLine$color = (value) => value.color;
export const Shape$ColorLine$2 = (value) => value.color;

export class Curve extends $CustomType {
  constructor(start, control, end, color) {
    super();
    this.start = start;
    this.control = control;
    this.end = end;
    this.color = color;
  }
}
export const Shape$Curve = (start, control, end, color) =>
  new Curve(start, control, end, color);
export const Shape$isCurve = (value) => value instanceof Curve;
export const Shape$Curve$start = (value) => value.start;
export const Shape$Curve$0 = (value) => value.start;
export const Shape$Curve$control = (value) => value.control;
export const Shape$Curve$1 = (value) => value.control;
export const Shape$Curve$end = (value) => value.end;
export const Shape$Curve$2 = (value) => value.end;
export const Shape$Curve$color = (value) => value.color;
export const Shape$Curve$3 = (value) => value.color;

export class Circle extends $CustomType {
  constructor(center, radius, color) {
    super();
    this.center = center;
    this.radius = radius;
    this.color = color;
  }
}
export const Shape$Circle = (center, radius, color) =>
  new Circle(center, radius, color);
export const Shape$isCircle = (value) => value instanceof Circle;
export const Shape$Circle$center = (value) => value.center;
export const Shape$Circle$0 = (value) => value.center;
export const Shape$Circle$radius = (value) => value.radius;
export const Shape$Circle$1 = (value) => value.radius;
export const Shape$Circle$color = (value) => value.color;
export const Shape$Circle$2 = (value) => value.color;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;

/**
 * The CSS color string for a color, e.g. "rgb(255, 0, 128)".
 */
export function color_to_css(color) {
  let channel = (c) => { return $int.to_string($int.clamp(c, 0, 255)); };
  return ((((("rgb(" + channel(color.r)) + ", ") + channel(color.g)) + ", ") + channel(
    color.b,
  )) + ")";
}

/**
 * The color a shape is drawn in, or default for a plain Line.
 */
export function shape_color(shape, default$) {
  if (shape instanceof Line) {
    return default$;
  } else if (shape instanceof ColorLine) {
    let color = shape.color;
    return color_to_css(color);
  } else if (shape instanceof Curve) {
    let color = shape.color;
    return color_to_css(color);
  } else {
    let color = shape.color;
    return color_to_css(color);
  }
}
