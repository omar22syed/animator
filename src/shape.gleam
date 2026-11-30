//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

import gleam/int

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

/// A color, with each of r, g, and b from 0 to 255.
pub type Color {
  Color(r: Int, g: Int, b: Int)
}

pub type Shape {
  Line(start: Point, end: Point)
  // Extension: a straight line in a chosen color.
  ColorLine(start: Point, end: Point, color: Color)
  // Extension: a quadratic Bezier curve from start to end, pulled toward control.
  Curve(start: Point, control: Point, end: Point, color: Color)
  // Extension: a circle outline around center.
  Circle(center: Point, radius: Float, color: Color)
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}

/// The CSS color string for a color, e.g. "rgb(255, 0, 128)".
pub fn color_to_css(color: Color) -> String {
  let channel = fn(c) { int.to_string(int.clamp(c, 0, 255)) }
  "rgb("
  <> channel(color.r)
  <> ", "
  <> channel(color.g)
  <> ", "
  <> channel(color.b)
  <> ")"
}

/// The color a shape is drawn in, or default for a plain Line.
pub fn shape_color(shape: Shape, default: String) -> String {
  case shape {
    Line(..) -> default
    ColorLine(color: color, ..) -> color_to_css(color)
    Curve(color: color, ..) -> color_to_css(color)
    Circle(color: color, ..) -> color_to_css(color)
  }
}