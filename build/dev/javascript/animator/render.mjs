//# sourceMappingURL=render.mjs.map
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
  downloadPng as download_png,
} from "./canvas.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Bezier, Circle, ColorLine, Line } from "./shape.mjs";

export { download_png, reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, kind, radius, thickness, color, start, end) {
    super();
    this.points = points;
    this.kind = kind;
    this.radius = radius;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, kind, radius, thickness, color, start, end) =>
  new RenderPath(points, kind, radius, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$kind = (value) => value.kind;
export const RenderPath$RenderPath$1 = (value) => value.kind;
export const RenderPath$RenderPath$radius = (value) => value.radius;
export const RenderPath$RenderPath$2 = (value) => value.radius;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$3 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$4 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$5 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$6 = (value) => value.end;

export function render_path(path, color) {
  let $ = path.shape;
  if ($ instanceof Line) {
    let a = $.start;
    let b = $.end;
    return new RenderPath(
      listPrepend(a, listPrepend(b, $List$Empty$const)),
      "line",
      0.0,
      path.thickness,
      color,
      path.start,
      path.end,
    );
  } else if ($ instanceof ColorLine) {
    let a = $.start;
    let b = $.end;
    let color$1 = $.color;
    return new RenderPath(
      listPrepend(a, listPrepend(b, $List$Empty$const)),
      "line",
      0.0,
      path.thickness,
      color$1,
      path.start,
      path.end,
    );
  } else if ($ instanceof Circle) {
    let center = $.center;
    let radius = $.radius;
    let color$1 = $.color;
    return new RenderPath(
      listPrepend(center, $List$Empty$const),
      "circle",
      radius,
      path.thickness,
      color$1,
      path.start,
      path.end,
    );
  } else {
    let start = $.start;
    let control = $.control;
    let end = $.end;
    let color$1 = $.color;
    return new RenderPath(
      listPrepend(
        start,
        listPrepend(control, listPrepend(end, $List$Empty$const)),
      ),
      "bezier",
      0.0,
      path.thickness,
      color$1,
      path.start,
      path.end,
    );
  }
}
