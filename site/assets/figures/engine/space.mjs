// The space of the figures: x goes down to the right, y down to the left, z up. Nothing here touches the page.
export const COS = Math.sqrt(3) / 2;
export const round = value => Math.round(value * 10) / 10;

/** The projection on the drawing: the origin of the space falls on [ox, oy], one unit measures k. */
export const plane =
  ([ox, oy], k = 1) =>
  ([x, y, z = 0]) => [ox + (x - y) * COS * k, oy + ((x + y) / 2 - z) * k];

/** The line of a path through some points of the drawing. */
export const line = points => points.map(([x, y], i) => `${i ? 'L' : 'M'}${round(x)} ${round(y)}`).join('');

/** The point at a share of the length of a broken line. */
export function along(points, share) {
  const lengths = points.slice(1).map((point, i) => Math.hypot(...point.map((v, k) => v - points[i][k])));
  let left = Math.max(0, Math.min(1, share)) * lengths.reduce((sum, length) => sum + length, 0);
  for (const [i, length] of lengths.entries()) {
    if (left <= length && length)
      return points[i].map((v, k) => v + ((points[i + 1][k] - v) * left) / length);
    left -= length;
  }
  return points.at(-1);
}

/** The points of a circle, or of an arc between two shares of a turn, in one of the three planes. */
export const circle = ([x, y, z], r, { across = 'xy', from = 0, to = 1, parts = 48 } = {}) =>
  Array.from({ length: parts + 1 }, (_, i) => {
    const angle = 2 * Math.PI * (from + ((to - from) * i) / parts);
    const [u, v] = [r * Math.cos(angle), r * Math.sin(angle)];
    return { xy: [x + u, y + v, z], xz: [x + u, y, z + v], yz: [x, y + u, z + v] }[across];
  });

/** The points of an arc that joins two points of a horizontal plane, bent to the left by a part of their distance. */
export const bow = ([x0, y0, z = 0], [x1, y1], bend, parts = 24) =>
  Array.from({ length: parts + 1 }, (_, i) => {
    const t = i / parts;
    const side = 4 * bend * t * (1 - t);
    return [x0 + (x1 - x0) * t + (y1 - y0) * side, y0 + (y1 - y0) * t - (x1 - x0) * side, z];
  });

/** A movement that starts and stops gently. */
export const smooth = t => t * t * (3 - 2 * t);
