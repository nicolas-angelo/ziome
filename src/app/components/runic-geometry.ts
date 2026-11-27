// Shared SVG units. Derive contact geometry once so the seal remains exact at any size.
export const BRAND_ORBIT_RADIUS = 230;
export const BRAND_RADIUS = 36;
export const BRAND_STROKE = 2.3;
export const TRIANGLE_STROKE = 1.2;
export const RUNE_BRAND_ANGLES = [-45, 75, 195];

// At radial alignment, the triangle's rounded tip meets the medallion's inner-facing edge.
export const TRIANGLE_RADIUS =
  BRAND_ORBIT_RADIUS - BRAND_RADIUS - (BRAND_STROKE + TRIANGLE_STROKE) / 2;
const ringScale = TRIANGLE_RADIUS / 196;
export const INNER_OUTER_RADIUS = 169 * ringScale;
export const INNER_ENGRAVED_RADIUS = 159 * ringScale;
export const INNER_GLYPH_SCALE = 1.09 * ringScale;
export const TRIANGLE_VERTICES = [
  [0, -TRIANGLE_RADIUS],
  [(Math.sqrt(3) / 2) * TRIANGLE_RADIUS, TRIANGLE_RADIUS / 2],
  [-(Math.sqrt(3) / 2) * TRIANGLE_RADIUS, TRIANGLE_RADIUS / 2],
];
export const TRIANGLE_PATH = `${TRIANGLE_VERTICES.map(
  ([x, y], index) =>
    `${index ? "L" : "M"}${Number(x.toFixed(6))} ${Number(y.toFixed(6))}`,
).join(" ")}Z`;

// Equal-radius medallions have equal angular clearances, so the free-arc midpoint
// is also the midpoint between their centers. Unwrap the final interval first.
export const RUNE_CLUSTER_CENTERS = RUNE_BRAND_ANGLES.map((angle, index) => {
  const next = RUNE_BRAND_ANGLES[(index + 1) % RUNE_BRAND_ANGLES.length];
  return angle + ((next - angle + 360) % 360) / 2;
});
