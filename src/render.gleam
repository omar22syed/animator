//// Convert each shape into a list of points called a RenderPath.

import gleam/int
import gleam/list
import shape.{type Path, type Point, Circle, ColorLine, Curve, Line, Point}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

@external(javascript, "./trig_ffi.mjs", "sin")
fn sin(radians: Float) -> Float

@external(javascript, "./trig_ffi.mjs", "cos")
fn cos(radians: Float) -> Float

const pi = 3.141592653589793

// How many segments approximate a curve or a circle. Enough to look smooth at
// any size the 1000-wide canvas allows, while keeping big drawings fast.
const curve_segments = 32

const circle_segments = 64

/// The polyline for a path, drawn in its shape's own color, or in color for a
/// plain Line (which has none).
pub fn render_path(path: Path, color: String) -> RenderPath {
  let stroke = shape.shape_color(path.shape, color)
  let points = case path.shape {
    Line(a, b) -> [a, b]
    ColorLine(a, b, _) -> [a, b]
    Curve(a, k, b, _) -> curve_points(a, k, b)
    Circle(center, radius, _) -> circle_points(center, radius)
  }
  RenderPath(points, path.thickness, stroke, path.start, path.end)
}

// Points along the quadratic Bezier curve from a to b with control point k:
// B(t) = (1-t)^2 a + 2(1-t)t k + t^2 b, for evenly spaced t from 0 to 1.
fn curve_points(a: Point, k: Point, b: Point) -> List(Point) {
  list.map(steps(curve_segments), fn(i) {
    let t = int.to_float(i) /. int.to_float(curve_segments)
    let s = 1.0 -. t
    let wa = s *. s
    let wk = 2.0 *. s *. t
    let wb = t *. t
    Point(
      wa *. a.x +. wk *. k.x +. wb *. b.x,
      wa *. a.y +. wk *. k.y +. wb *. b.y,
    )
  })
}

// Points around a circle, starting at the top and going clockwise on screen,
// ending back at the top so the outline closes. Revealing this polyline
// sweeps the circle out like a clock hand.
fn circle_points(center: Point, radius: Float) -> List(Point) {
  list.map(steps(circle_segments), fn(i) {
    let angle =
      2.0 *. pi *. int.to_float(i) /. int.to_float(circle_segments) -. pi /. 2.0
    Point(center.x +. radius *. cos(angle), center.y +. radius *. sin(angle))
  })
}

// The integers 0, 1, ..., n.
fn steps(n: Int) -> List(Int) {
  count_down(n, [])
}

fn count_down(i: Int, acc: List(Int)) -> List(Int) {
  case i < 0 {
    True -> acc
    False -> count_down(i - 1, [i, ..acc])
  }
}