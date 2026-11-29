"use client";

import { useEffect, useRef } from "react";

type Vertex = [number, number, number];
const phi = (1 + Math.sqrt(5)) / 2;
const shell: Vertex[] = [
  [0, -1, -phi],
  [0, 1, -phi],
  [0, -1, phi],
  [0, 1, phi],
  [-1, -phi, 0],
  [1, -phi, 0],
  [-1, phi, 0],
  [1, phi, 0],
  [-phi, 0, -1],
  [phi, 0, -1],
  [-phi, 0, 1],
  [phi, 0, 1],
];
const scale = 118 / Math.hypot(1, phi);
const corners: Vertex[] = [-1, 1].flatMap((x) =>
  [-1, 1].flatMap((y) =>
    [-1, 1].map((z) => [x * 49, y * 49, z * 49] as Vertex),
  ),
);
const vertices: Vertex[] = [
  ...shell.map(([x, y, z]) => [x * scale, y * scale, z * scale] as Vertex),
  ...corners,
];
const shellEdges = shell.flatMap((a, i) =>
  shell
    .slice(i + 1)
    .flatMap((b, next) =>
      Math.abs(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) - 2) < 0.001
        ? [[i, i + next + 1] as const]
        : [],
    ),
);
const innerEdges = corners.flatMap((a, i) =>
  corners.slice(i + 1).flatMap((b, next) => {
    const distance = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    return distance < 145 ? [[i + 12, i + next + 13] as const] : [];
  }),
);
const edges = [...shellEdges, ...innerEdges].map(([a, b]) => ({
  a,
  b,
  id: `${a}-${b}`,
}));
const connected = (a: number, b: number) =>
  shellEdges.some(([i, j]) => (a === i && b === j) || (a === j && b === i));
const faces = shell.flatMap((_, a) =>
  shell.slice(a + 1).flatMap((_, next) => {
    const b = a + next + 1;
    return shell.slice(b + 1).flatMap((_, last) => {
      const c = b + last + 1;
      return connected(a, b) && connected(b, c) && connected(a, c)
        ? [{ indices: [a, b, c], id: `${a}-${b}-${c}` }]
        : [];
    });
  }),
);
const round = (value: number) => Number(value.toFixed(3));

// Perspective projection, not a flat SVG rotating in its own plane.
function project(rotation: number) {
  const yaw = 0.55 + rotation;
  const pitch = -0.32 + Math.sin(rotation * 0.6) * 0.16;
  return vertices.map(([x, y, z]) => {
    const rx = x * Math.cos(yaw) + z * Math.sin(yaw);
    const rz = z * Math.cos(yaw) - x * Math.sin(yaw);
    const ry = y * Math.cos(pitch) - rz * Math.sin(pitch);
    const depth = y * Math.sin(pitch) + rz * Math.cos(pitch);
    const perspective = 540 / (540 - depth);
    return {
      x: round(rx * perspective * 0.8),
      y: round(ry * perspective * 0.8),
      depth,
    };
  });
}
const initial = project(0);
const facePoints = (indices: number[], points: ReturnType<typeof project>) =>
  indices.map((i) => `${points[i].x},${points[i].y}`).join(" ");

// These centerlines match the two tapered halves of the hero engraving.
const sigilCurves = [
  [
    [-32, -61],
    [-8, -66],
    [12, -52],
    [32, -62],
  ],
  [
    [32, -62],
    [10, -50],
    [-26, -25],
    [-19, -1],
  ],
  [
    [-19, -1],
    [-18, 8],
    [-11, 12],
    [-3, 10],
  ],
  [
    [6, 20],
    [26, 18],
    [31, 38],
    [15, 54],
  ],
  [
    [15, 54],
    [11, 60],
    [5, 64],
    [0, 64],
  ],
];
function sigilPoint(progress: number, lower: boolean) {
  const start = lower ? 3 : 0;
  const count = lower ? 2 : 3;
  const value = Math.min(progress * count, count - 0.000001);
  const curve = sigilCurves[start + Math.floor(value)];
  const t = value % 1;
  const u = 1 - t;
  return [0, 1].map((axis) =>
    round(
      u * u * u * curve[0][axis] +
        3 * u * u * t * curve[1][axis] +
        3 * u * t * t * curve[2][axis] +
        t * t * t * curve[3][axis],
    ),
  );
}
const engravingEdges = edges.map((_, index) => {
  const lower = index >= 36;
  const count = lower ? edges.length - 36 : 36;
  const position = lower ? index - 36 : index;
  return {
    from: sigilPoint(position / count, lower),
    to: sigilPoint((position + 1) / count, lower),
  };
});
const smooth = (value: number) => {
  const t = Math.max(0, Math.min(1, value));
  return t * t * t * (t * (t * 6 - 15) + 10);
};
function idleMorphAt(seconds: number) {
  const phase = seconds % 45;
  if (phase < 20) return 0;
  if (phase < 23) return smooth((phase - 20) / 3);
  if (phase < 27) return 1;
  if (phase < 30) return 1 - smooth((phase - 27) / 3);
  return 0;
}

export function GeometricCore({
  active,
  animated,
}: {
  active: boolean;
  animated: boolean;
}) {
  const root = useRef<SVGGElement>(null);
  const rotation = useRef(0);
  const idleCycle = useRef(0);
  const morphValue = useRef(0);
  const activation = useRef({ elapsed: 0, from: 0 });
  const wasActive = useRef(false);
  const orbit = useRef({ angle: 0, speed: 2.25 });

  useEffect(() => {
    const element = root.current;
    if (!element || !animated) return;
    if (active && !wasActive.current)
      activation.current = { elapsed: 0, from: morphValue.current };
    if (!active && wasActive.current) idleCycle.current = 0;
    wasActive.current = active;
    const sphere = element.closest<HTMLElement>(".runic-sphere");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const lines = [...element.querySelectorAll<SVGLineElement>("line")];
    const facets = [...element.querySelectorAll<SVGPolygonElement>("polygon")];
    const nodes = [...element.querySelectorAll<SVGCircleElement>("circle")];
    let frame = 0;
    let previous = 0;
    let form = "";
    const draw = (now: number) => {
      if (motion.matches) return;
      // Limit SVG updates to 30 fps; pause fully offscreen and with reduced motion.
      if (!previous || now - previous >= 32) {
        const elapsed = previous ? Math.min((now - previous) / 1000, 0.06) : 0;
        previous = now;
        rotation.current += elapsed * (active ? 1.65 : 0.12);
        let morph: number;
        if (active) {
          activation.current.elapsed += elapsed;
          const t = activation.current.elapsed;
          morph =
            t < 0.95
              ? activation.current.from +
                (1 - activation.current.from) * smooth(t / 0.95)
              : t < 3.1
                ? 1
                : 1 - smooth((t - 3.1) / 1.2);
        } else {
          idleCycle.current += elapsed;
          morph = idleMorphAt(idleCycle.current);
        }
        morphValue.current = morph;
        orbit.current.speed +=
          ((active ? 120 : 2.25) - orbit.current.speed) *
          (1 - Math.exp(-elapsed * 4));
        orbit.current.angle =
          (orbit.current.angle + orbit.current.speed * elapsed) % 360;
        sphere?.style.setProperty(
          "--rune-orbit-angle",
          `${round(orbit.current.angle)}deg`,
        );
        const nextForm =
          morph > 0.98 ? "geometry" : morph < 0.02 ? "sigil" : "transition";
        if (nextForm !== form) {
          form = nextForm;
          sphere?.setAttribute("data-core-form", form);
        }
        sphere?.style.setProperty(
          "--hero-sigil-opacity",
          String(round(1 - smooth(morph))),
        );
        const points = project(rotation.current);
        lines.forEach((line, index) => {
          const { a, b } = edges[index];
          const depth = (points[a].depth + points[b].depth) / 2;
          const target = engravingEdges[index];
          const blend = (from: number, to: number) =>
            String(round(from + (to - from) * morph));
          line.setAttribute("x1", blend(target.from[0], points[a].x));
          line.setAttribute("y1", blend(target.from[1], points[a].y));
          line.setAttribute("x2", blend(target.to[0], points[b].x));
          line.setAttribute("y2", blend(target.to[1], points[b].y));
          line.setAttribute(
            "opacity",
            String(
              round((0.25 + ((depth + 125) / 250) * 0.7) * smooth(morph / 0.2)),
            ),
          );
          line.setAttribute(
            "stroke-width",
            String(round(0.65 + ((depth + 125) / 250) * 0.85)),
          );
        });
        nodes.forEach((node, index) => {
          const vertex = points[index];
          const origin = sigilPoint(index / vertices.length, index >= 12);
          node.setAttribute(
            "cx",
            String(round(origin[0] + (vertex.x - origin[0]) * morph)),
          );
          node.setAttribute(
            "cy",
            String(round(origin[1] + (vertex.y - origin[1]) * morph)),
          );
          node.setAttribute(
            "r",
            String(
              round(
                (2.1 + ((vertex.depth + 125) / 250) * 0.9) * (active ? 1.3 : 1),
              ),
            ),
          );
          node.setAttribute(
            "opacity",
            String(
              round(smooth(morph) * (0.5 + ((vertex.depth + 125) / 250) * 0.5)),
            ),
          );
        });
        facets.forEach((facet, index) => {
          const { indices } = faces[index];
          const depth =
            indices.reduce((sum, i) => sum + points[i].depth, 0) / 3;
          facet.setAttribute(
            "points",
            indices
              .map(
                (i) =>
                  `${round(points[i].x * morph)},${round(points[i].y * morph)}`,
              )
              .join(" "),
          );
          facet.setAttribute(
            "opacity",
            String(
              round((0.008 + ((depth + 125) / 250) * 0.045) * morph * morph),
            ),
          );
        });
      }
      frame = requestAnimationFrame(draw);
    };
    const updateMotion = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!motion.matches) frame = requestAnimationFrame(draw);
      else {
        sphere?.style.setProperty("--hero-sigil-opacity", "1");
        sphere?.setAttribute("data-core-form", "sigil");
        lines.forEach((line) => {
          line.setAttribute("opacity", "0");
        });
        nodes.forEach((node) => {
          node.setAttribute("opacity", "0");
        });
        facets.forEach((facet) => {
          facet.setAttribute("opacity", "0");
        });
      }
    };
    updateMotion();
    motion.addEventListener("change", updateMotion);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", updateMotion);
    };
  }, [active, animated]);

  return (
    <g ref={root}>
      <g fill="var(--rune-energy)" stroke="none">
        {faces.map(({ id, indices }) => (
          <polygon key={id} points={facePoints(indices, initial)} opacity="0" />
        ))}
      </g>
      <g fill="none" stroke="var(--rune-light)">
        {edges.map(({ a, b, id }) => {
          return (
            <line
              key={id}
              x1={initial[a].x}
              y1={initial[a].y}
              x2={initial[b].x}
              y2={initial[b].y}
              opacity="0"
              strokeWidth=".85"
            />
          );
        })}
      </g>
      <g className="rune-core-nodes" fill="var(--rune-light)" stroke="none">
        {initial
          .map(({ x, y }, index) => ({ x, y, id: vertices[index].join(",") }))
          .map(({ x, y, id }) => (
            <circle key={id} cx={x} cy={y} r="2.5" opacity="0" />
          ))}
      </g>
    </g>
  );
}
