"use client";

import { useEffect, useId, useRef } from "react";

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
// Subdivide an icosahedron into an even triangular shell. The front surface
// remains legible while a quieter inner web and synapses supply depth.
const neuralShell: Vertex[] = vertices.slice(0, 12);
const midpoints = new Map<string, number>();
function midpoint(a: number, b: number) {
  const key = `${Math.min(a, b)}-${Math.max(a, b)}`;
  const cached = midpoints.get(key);
  if (cached !== undefined) return cached;
  const v = neuralShell[a].map((value, i) => (value + neuralShell[b][i]) / 2);
  const length = Math.hypot(...v);
  const index = neuralShell.length;
  neuralShell.push(v.map((value) => (value / length) * 118) as Vertex);
  midpoints.set(key, index);
  return index;
}
const neuralFaces = faces.flatMap(({ indices: [a, b, c] }) => {
  const ab = midpoint(a, b),
    bc = midpoint(b, c),
    ca = midpoint(c, a);
  return [
    [a, ab, ca],
    [b, bc, ab],
    [c, ca, bc],
    [ab, bc, ca],
  ];
});
const innerStart = neuralShell.length;
const tipsStart = innerStart + corners.length;
const neuralTips = Array.from(
  { length: 12 },
  (_, i) => (i * 11 + 2) % neuralShell.length,
);
const neuralVertices: Vertex[] = [
  ...neuralShell,
  ...corners.map((v) => v.map((value) => value * 0.8) as Vertex),
  ...neuralTips.map(
    (index, i) =>
      neuralShell[index].map(
        (value) => value * (1.45 + (i % 4) * 0.14),
      ) as Vertex,
  ),
];
const neuralPairs = new Map<string, { a: number; b: number; id: string }>();
function connectNeural(a: number, b: number) {
  const id = `${Math.min(a, b)}-${Math.max(a, b)}`;
  neuralPairs.set(id, { a, b, id });
}
neuralFaces.forEach(([a, b, c]) => {
  connectNeural(a, b);
  connectNeural(b, c);
  connectNeural(c, a);
});
corners.forEach((point, i) => {
  const nearest = neuralShell
    .map((v, index) => ({
      index,
      d: Math.hypot(...v.map((value, axis) => value - point[axis])),
    }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 2);
  nearest.forEach(({ index }) => {
    connectNeural(innerStart + i, index);
  });
  connectNeural(innerStart + i, innerStart + ((i + 3) % corners.length));
});
neuralTips.forEach((parent, i) => {
  connectNeural(parent, tipsStart + i);
});
const neuralEdges = [...neuralPairs.values()];
const round = (value: number) => Number(value.toFixed(3));

// Perspective projection, not a flat SVG rotating in its own plane.
function project(rotation: number, fold = 0, rounded = 0, neural = false) {
  const yaw = 0.55 + rotation;
  const pitch = -0.32 + Math.sin(rotation * 0.6) * 0.16;
  return (neural ? neuralVertices : vertices).map(([vx, vy, vz], index) => {
    // Opposing joints hinge in opposite directions. Each shell pair closes
    // around its own axis while the inner frame counter-folds inside it.
    const inner = neural && index >= innerStart && index < tipsStart;
    const axis = neural
      ? [Math.abs(vx), Math.abs(vy), Math.abs(vz)].indexOf(
          Math.min(Math.abs(vx), Math.abs(vy), Math.abs(vz)),
        )
      : index < 12
        ? vx === 0
          ? 0
          : vy === 0
            ? 1
            : 2
        : index % 3;
    const coordinates = [vx, vy, vz];
    const a = (axis + 1) % 3;
    const b = (axis + 2) % 3;
    const direction = Math.sign(coordinates[a] * coordinates[b]) || 1;
    const hinge =
      fold *
      direction *
      (neural ? (inner ? -0.8 : 0.38) : index < 12 ? 0.72 : -0.95);
    const radius =
      1 - fold * (neural ? (inner ? 0.4 : 0.19) : index < 12 ? 0.36 : 0.5);
    const first = coordinates[a];
    const second = coordinates[b];
    coordinates[a] = first * Math.cos(hinge) - second * Math.sin(hinge);
    coordinates[b] = first * Math.sin(hinge) + second * Math.cos(hinge);
    const length = Math.hypot(...coordinates);
    const sphericalRadius = neural
      ? Math.hypot(vx, vy, vz)
      : index < 12
        ? 118
        : 91;
    const roundness = 1 + (sphericalRadius / length - 1) * rounded;
    const [x, y, z] = coordinates.map((value) => value * radius * roundness);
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
const engravingFor = (meshEdges: typeof edges) =>
  meshEdges.map((_, index) => {
    const split = Math.floor(meshEdges.length * 0.65);
    const lower = index >= split;
    const count = lower ? meshEdges.length - split : split;
    const position = lower ? index - split : index;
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
  hostSelector = ".runic-sphere",
  idleMorph = true,
  enterAsGeometry = false,
  morphTarget,
  articulated = false,
  energized = false,
  neural = false,
  emergeFromPoint = false,
}: {
  active: boolean;
  animated: boolean;
  hostSelector?: string;
  idleMorph?: boolean;
  enterAsGeometry?: boolean;
  morphTarget?: number;
  articulated?: boolean;
  energized?: boolean;
  neural?: boolean;
  emergeFromPoint?: boolean;
}) {
  const root = useRef<SVGGElement>(null);
  const glowId = useId().replace(/:/g, "");
  const meshEdges = neural ? neuralEdges : edges;
  const meshVertices = neural ? neuralVertices : vertices;
  const meshInitial = neural ? project(0, 0, 0, true) : initial;
  const poster = neural && !animated;
  const rotation = useRef(0);
  const angularSpeed = useRef(0.12);
  const roundness = useRef(0);
  const folding = useRef({ time: 0, intensity: 0 });
  const idleCycle = useRef(0);
  const morphValue = useRef(0);
  const formed = useRef(false);
  const birthElapsed = useRef(0);
  const activation = useRef({ elapsed: 0, from: 0 });
  const wasActive = useRef(false);
  const orbit = useRef({ angle: 0, speed: 2.25 });

  useEffect(() => {
    const element = root.current;
    if (!element || !animated) return;
    if (active && !wasActive.current)
      activation.current = {
        elapsed: 0,
        from: enterAsGeometry ? 1 : morphValue.current,
      };
    if (!active && wasActive.current) idleCycle.current = 0;
    wasActive.current = active;
    const sphere = element.closest<HTMLElement>(hostSelector);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const lines = [...element.querySelectorAll<SVGLineElement>("line")];
    const engravingEdges = engravingFor(meshEdges);
    const gradients = [
      ...element.querySelectorAll<SVGLinearGradientElement>(
        "[data-lattice-gradient]",
      ),
    ];
    const facets = [...element.querySelectorAll<SVGPolygonElement>("polygon")];
    const nodes = [...element.querySelectorAll<SVGCircleElement>("circle")];
    if (!active && !idleMorph && morphTarget === undefined) {
      sphere?.style.setProperty("--hero-sigil-opacity", "1");
      sphere?.setAttribute("data-core-form", "sigil");
      for (const part of [...lines, ...facets, ...nodes])
        part.setAttribute("opacity", "0");
      return;
    }
    let frame = 0;
    let previous = 0;
    let form = "";
    const draw = (now: number) => {
      if (motion.matches) return;
      // Limit SVG updates to 30 fps; pause fully offscreen and with reduced motion.
      if (!previous || now - previous >= 32) {
        const elapsed = previous ? Math.min((now - previous) / 1000, 0.06) : 0;
        previous = now;
        const speed = active ? (articulated ? 3.8 : 1.65) : 0.12;
        angularSpeed.current +=
          (speed - angularSpeed.current) * (1 - Math.exp(-elapsed * 4));
        rotation.current += elapsed * angularSpeed.current;
        roundness.current +=
          ((active && articulated ? 1 : 0) - roundness.current) *
          (1 - Math.exp(-elapsed * 5));
        folding.current.time += elapsed;
        folding.current.intensity +=
          ((articulated && !active ? 1 : 0) - folding.current.intensity) *
          (1 - Math.exp(-elapsed * 5));
        const fromPoint = emergeFromPoint && !formed.current;
        let morph: number;
        if (morphTarget !== undefined) {
          if (fromPoint && morphTarget > 0) {
            birthElapsed.current += elapsed;
            const t = Math.min(1, birthElapsed.current);
            // Explosive expansion to 1.51x, then a soft landing at resting size.
            const u = t - 1;
            morph = 1 + 6 * u * u * u + 5 * u * u;
            if (t === 1) {
              morph = 1;
              formed.current = true;
            }
          } else {
            morph =
              morphValue.current +
              (morphTarget - morphValue.current) *
                (1 - Math.exp(-elapsed * 10));
            if (Math.abs(morphTarget - morph) < 0.002) morph = morphTarget;
          }
        } else if (active) {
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
          morph = idleMorph ? idleMorphAt(idleCycle.current) : 0;
        }
        morphValue.current = morph;
        if (emergeFromPoint)
          sphere?.setAttribute(
            "data-core-burst",
            fromPoint && morph > 1.4
              ? "peak"
              : fromPoint && morph > 0
                ? "forming"
                : "idle",
          );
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
          String(fromPoint ? 0 : round(1 - smooth(morph))),
        );
        const fold = articulated
          ? (0.08 +
              smooth(
                (1 - Math.cos((folding.current.time * Math.PI * 2) / 3.6)) / 2,
              ) *
                0.8) *
            folding.current.intensity
          : 0;
        const points = project(
          rotation.current,
          fold,
          roundness.current,
          neural,
        );
        lines.forEach((line, index) => {
          const { a, b } = meshEdges[index];
          const depth = (points[a].depth + points[b].depth) / 2;
          const target = fromPoint
            ? { from: [0, 0], to: [0, 0] }
            : engravingEdges[index];
          const blend = (from: number, to: number) =>
            String(round(from + (to - from) * morph));
          const x1 = blend(target.from[0], points[a].x);
          const y1 = blend(target.from[1], points[a].y);
          const x2 = blend(target.to[0], points[b].x);
          const y2 = blend(target.to[1], points[b].y);
          line.setAttribute("x1", x1);
          line.setAttribute("y1", y1);
          line.setAttribute("x2", x2);
          line.setAttribute("y2", y2);
          const dx = round(Number(x2) - Number(x1)),
            dy = round(Number(y2) - Number(y1));
          gradients[index]?.setAttribute(
            "gradientTransform",
            `matrix(${dx} ${dy} ${-dy} ${dx} ${x1} ${y1})`,
          );
          line.setAttribute(
            "opacity",
            String(
              round(
                (neural
                  ? a >= tipsStart || b >= tipsStart
                    ? 0.12 + Math.max(0, depth) / 400
                    : a >= innerStart || b >= innerStart
                      ? 0.07 + Math.max(0, depth) / 700
                      : 0.1 +
                        Math.max(0, Math.min(1, (depth + 118) / 236)) ** 1.25 *
                          0.85
                  : 0.25 + ((depth + 125) / 250) * 0.7) * smooth(morph / 0.2),
              ),
            ),
          );
          line.setAttribute(
            "stroke-width",
            String(
              round(
                (0.65 + ((depth + 125) / 250) * 0.85) * (energized ? 0.65 : 1) +
                  (energized
                    ? Math.max(
                        0,
                        Math.sin(folding.current.time * 18 - index * 0.8),
                      ) * 0.18
                    : 0),
              ),
            ),
          );
        });
        nodes.forEach((node, index) => {
          const vertexIndex = Number(node.getAttribute("data-vertex") ?? index);
          const vertex = points[vertexIndex];
          const focal =
            neural && vertexIndex < innerStart && vertexIndex % 7 === 0;
          const tip = neural && vertexIndex >= tipsStart;
          if (neural && !node.hasAttribute("data-halo"))
            node.setAttribute("stroke-width", focal ? "1.2" : ".65");
          const origin = fromPoint
            ? [0, 0]
            : sigilPoint(
                vertexIndex / meshVertices.length,
                vertexIndex >= Math.floor(meshVertices.length * 0.65),
              );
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
                (neural
                  ? node.getAttribute("data-halo") === "true"
                    ? (focal ? 7.5 : tip ? 3.5 : 2.3) +
                      Math.max(0, vertex.depth) / 80
                    : (focal ? 2.4 : 1) +
                      Math.max(0, vertex.depth) / (focal ? 80 : 110)
                  : 2.1 + ((vertex.depth + 125) / 250) * 0.9) *
                  (energized ? 0.9 : active ? 1.3 : 1),
              ),
            ),
          );
          node.setAttribute(
            "opacity",
            String(
              round(
                smooth(morph) *
                  (neural
                    ? (focal
                        ? 0.65 +
                          Math.max(0, Math.min(1, (vertex.depth + 118) / 236)) *
                            0.35
                        : 0.12 +
                          Math.max(
                            0,
                            Math.min(1, (vertex.depth + 118) / 236),
                          ) **
                            1.35 *
                            0.88) * (focal ? 1 : 0.9)
                    : 0.5 + ((vertex.depth + 125) / 250) * 0.5),
              ),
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
  }, [
    active,
    animated,
    hostSelector,
    idleMorph,
    enterAsGeometry,
    morphTarget,
    articulated,
    energized,
    neural,
    meshEdges,
    meshVertices,
    emergeFromPoint,
  ]);

  return (
    <g ref={root}>
      {neural && (
        <defs>
          {meshEdges.map(({ a, b, id }) => {
            const spoke = a >= tipsStart || b >= tipsStart;
            const sky = (Math.max(a, b) - tipsStart) % 2 === 0;
            const dx = round(meshInitial[b].x - meshInitial[a].x),
              dy = round(meshInitial[b].y - meshInitial[a].y);
            return (
              <linearGradient
                key={id}
                id={`${glowId}-edge-${id}`}
                data-lattice-gradient
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
                gradientTransform={`matrix(${dx} ${dy} ${-dy} ${dx} ${meshInitial[a].x} ${meshInitial[a].y})`}
              >
                <stop
                  offset="0"
                  stopColor={
                    spoke
                      ? "var(--core-spoke-mint)"
                      : "color-mix(in srgb,var(--lattice-wire,var(--core-lattice-wire)) 75%,var(--lattice-accent,var(--core-lattice-accent)))"
                  }
                />
                <stop
                  offset="1"
                  stopColor={
                    spoke
                      ? sky
                        ? "var(--core-spoke-sky)"
                        : "var(--core-spoke-mint)"
                      : "var(--lattice-accent,var(--core-lattice-accent))"
                  }
                />
              </linearGradient>
            );
          })}
          <filter
            id={`${glowId}-bloom`}
            x="-200%"
            y="-200%"
            width="500%"
            height="500%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
          <filter
            id={`${glowId}-node`}
            x="-200%"
            y="-200%"
            width="500%"
            height="500%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="0.65" result="halo" />
            <feMerge>
              <feMergeNode in="halo" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}
      <g fill="var(--rune-energy)" stroke="none">
        {!neural &&
          faces.map(({ id, indices }) => (
            <polygon
              key={id}
              points={facePoints(indices, initial)}
              opacity="0"
            />
          ))}
      </g>
      <g
        fill="none"
        stroke={
          neural
            ? "var(--lattice-wire, var(--core-lattice-wire))"
            : "var(--rune-light)"
        }
      >
        {meshEdges.map(({ a, b, id }) => {
          return (
            <line
              key={id}
              stroke={neural ? `url(#${glowId}-edge-${id})` : undefined}
              x1={meshInitial[a].x}
              y1={meshInitial[a].y}
              x2={meshInitial[b].x}
              y2={meshInitial[b].y}
              opacity={poster ? 0.35 : 0}
              strokeWidth=".85"
            />
          );
        })}
      </g>
      {neural && (
        <g
          fill="var(--lattice-halo, var(--core-lattice-halo))"
          stroke="none"
          filter={`url(#${glowId}-bloom)`}
          data-lattice-bloom
        >
          {meshInitial.map(({ x, y }, index) => (
            <circle
              key={meshVertices[index].join(",")}
              data-vertex={index}
              data-halo="true"
              fill={
                index >= tipsStart
                  ? (index - tipsStart) % 2 === 0
                    ? "var(--core-spoke-sky)"
                    : "var(--core-spoke-mint)"
                  : undefined
              }
              cx={x}
              cy={y}
              r="4.2"
              opacity={poster ? 0.6 : 0}
            />
          ))}
        </g>
      )}
      <g
        className="rune-core-nodes"
        fill={neural ? "var(--core-lattice-node)" : "var(--rune-light)"}
        stroke={
          neural
            ? "var(--lattice-node-outline,var(--core-lattice-node-outline))"
            : "none"
        }
        strokeWidth={neural ? 1.4 : 0}
        paintOrder="stroke fill"
        filter={neural ? `url(#${glowId}-node)` : undefined}
      >
        {meshInitial.map(({ x, y }, index) => (
          <circle
            key={meshVertices[index].join(",")}
            data-vertex={index}
            data-node-kind={
              neural ? (index >= tipsStart ? "tip" : "junction") : undefined
            }
            stroke={
              neural && index >= tipsStart
                ? (index - tipsStart) % 2 === 0
                  ? "var(--core-spoke-sky-tip)"
                  : "var(--core-spoke-mint-tip)"
                : undefined
            }
            cx={x}
            cy={y}
            r={neural ? 1.65 : 2.5}
            opacity={poster ? 0.8 : 0}
          />
        ))}
      </g>
    </g>
  );
}
