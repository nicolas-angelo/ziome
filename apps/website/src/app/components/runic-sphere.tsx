"use client";

import { useHaptics } from "@react-haptic/react";
import { useEffect, useRef, useState } from "react";
import ElectricBorder from "@/components/react-bits/electric-border";
import { GeometricCore } from "./geometric-core";
import { HeroZonosSigil } from "./hero-zonos-sigil";
import { RuneBrandMedallions } from "./rune-brand-medallions";
import {
  BRAND_ORBIT_RADIUS,
  BRAND_RADIUS,
  INNER_ENGRAVED_RADIUS,
  INNER_GLYPH_SCALE,
  INNER_OUTER_RADIUS,
  RUNE_BRAND_ANGLES,
  RUNE_CLUSTER_CENTERS,
  TRIANGLE_PATH,
  TRIANGLE_STROKE,
} from "./runic-geometry";

// Angular, hand-drawn rune strokes; no font dependency.
const glyphs = [
  "M-4 8V-8L4-3-4 1M-4-8 3-11",
  "M0-10V10M-5-5 0-10 5-5M0-2 5 3",
  "M-4-9V9M4-9V9M-4-4 4 4",
  "M0-10 5-2 0 6-5-2 0-10M0 6V11",
  "M-4-8H4L-4 8H4",
  "M-5-7 0-2 5-7M0-2V9M-4 4H4",
  "M-4 9V-9L4-2-4 4",
  "M-5-8 0 0-5 8M5-8 0 0 5 8",
];

function point(radius: number, angle: number) {
  const radians = (angle * Math.PI) / 180;
  return [
    Number((Math.cos(radians) * radius).toFixed(3)),
    Number((Math.sin(radians) * radius).toFixed(3)),
  ];
}

const particles = Array.from({ length: 90 }, (_, index) => {
  const [x, y] = point(132 + ((index * 47) % 132), index * 137.508);
  return {
    x,
    y,
    radius: index % 7 === 0 ? 2 : 0.9 + (index % 3) * 0.3,
    delay: `${-(index % 13)}s`,
    duration: `${6 + (index % 7)}s`,
  };
});

const runeClusters = RUNE_CLUSTER_CENTERS.flatMap((center, group) =>
  (group === 0 ? [-12, -4, 4, 12] : [-8, 0, 8]).map((offset, index) => ({
    angle: center + offset,
    path: glyphs[(group * 3 + index) % glyphs.length],
  })),
);
const trackRunes = [0, 120, 240].map((angle, index) => ({
  angle,
  path: glyphs[(index * 2 + 1) % glyphs.length],
}));
const rimArcs = RUNE_BRAND_ANGLES.map((angle) => ({
  angle,
  from: angle + 14,
  to: angle + 106,
}));
function arc(radius: number, from: number, to: number) {
  const [x1, y1] = point(radius, from);
  const [x2, y2] = point(radius, to);
  return `M${x1} ${y1}A${radius} ${radius} 0 0 1 ${x2} ${y2}`;
}
const innerEngravings = [
  {
    angle: -30,
    name: "spiral",
    path: "M-17 2C-17 11-9 18-1 15C8 12 7 2 1 3C-5 4-4 11 0 11C4 10 3 7 1 7M8 9Q15 9 17 2",
  },
  {
    angle: 90,
    name: "hook",
    path: "M-19 2Q-11 3-11 10C-11 17 6 17 7 10L7 5Q10-2 15 1L19 2",
  },
  {
    angle: 210,
    name: "split-loop",
    path: "M-17 2Q-10 2-6 10C-2 18 9 15 7 8C5 2-1 5 0 9M-1 15Q8 22 17 2",
  },
];
function EngravedInnerRing() {
  return (
    <g
      className="rune-engraved-ring"
      fill="none"
      stroke="var(--rune-energy)"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {innerEngravings.map(({ angle, name, path }) => (
        <g key={name}>
          <path
            className="rune-inner-arc"
            d={arc(INNER_ENGRAVED_RADIUS, angle + 14, angle + 106)}
            strokeWidth="2.8"
            strokeOpacity=".9"
          />
          <g
            className="rune-ring-engraving"
            data-engraving={name}
            transform={`rotate(${angle + 90}) translate(0 ${-INNER_ENGRAVED_RADIUS}) scale(${INNER_GLYPH_SCALE * 1.3} ${INNER_GLYPH_SCALE})`}
          >
            <path d={path} stroke="var(--rune-light)" strokeWidth="1.8" />
          </g>
        </g>
      ))}
    </g>
  );
}
// Clip the electric layer around each medallion, including its surrounding air gap.
const electricClearance =
  "M0 0H1V1H0Z" +
  [
    ...RUNE_BRAND_ANGLES.map((angle) => ({
      angle,
      radius: BRAND_ORBIT_RADIUS,
      clearance: BRAND_RADIUS + 10,
    })),
  ]
    .map(({ angle, radius, clearance }) => {
      const [x, y] = point(radius, angle);
      const cx = (300 + x) / 600;
      const cy = (300 + y) / 600;
      const r = clearance / 600;
      return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
    })
    .join("");

function RuneInscriptions() {
  return (
    <g
      className="rune-inscriptions"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {runeClusters.map(({ angle, path }) => (
        <path
          key={angle}
          className="rune-exterior-letter"
          d={path}
          transform={`rotate(${angle + 90}) translate(0 -250) scale(.95)`}
        />
      ))}
      {trackRunes.map(({ angle, path }) => (
        <path
          key={`track-${angle}`}
          d={path}
          transform={`rotate(${angle}) translate(0 -220) scale(.7)`}
        />
      ))}
    </g>
  );
}

export function RunicSphere() {
  const { trigger, cancel } = useHaptics();
  const [ready, setReady] = useState(false);
  const [energyColor, setEnergyColor] = useState("#79debb");
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const locked = useRef(false);

  useEffect(() => {
    setReady(true);
    const palette = getComputedStyle(document.documentElement);
    setEnergyColor(palette.getPropertyValue("--primary").trim());
    const element = root.current;
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0.1 },
          );
    if (element && observer) observer.observe(element);
    else setInView(true);
    return () => {
      observer?.disconnect();
      if (timer.current) clearTimeout(timer.current);
      cancel();
    };
  }, [cancel]);

  const awaken = () => {
    if (locked.current) return;
    locked.current = true;
    setActive(true);
    const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!quiet) trigger([10, 140, 8, 160, 24]);
    timer.current = setTimeout(
      () => {
        setActive(false);
        locked.current = false;
        timer.current = null;
      },
      quiet ? 1600 : 4600,
    );
  };

  return (
    <div
      ref={root}
      className="runic-sphere"
      data-ready={ready}
      data-in-view={inView}
      data-active={active}
      data-core-form="sigil"
    >
      <div className="runic-seal">
        <svg
          viewBox="0 0 600 600"
          className="runic-sphere-art"
          role="img"
          aria-labelledby="runic-sphere-title runic-sphere-desc"
        >
          <title id="runic-sphere-title">The Zonos runic sphere</title>
          <desc id="runic-sphere-desc">
            A luminous geometric core with the Zonos mark at its center,
            surrounded by an inscribed triangle, concentric green rings,
            floating particles, and three medallions for GitHub, Linear, and
            Model Context Protocol.
          </desc>
          <defs>
            <clipPath
              id="rune-electric-clearance"
              clipPathUnits="objectBoundingBox"
            >
              <path d={electricClearance} clipRule="evenodd" />
            </clipPath>
            <radialGradient id="rune-atmosphere">
              <stop stopColor="var(--rune-light)" stopOpacity=".15" />
              <stop
                offset=".5"
                stopColor="var(--rune-energy)"
                stopOpacity=".045"
              />
              <stop offset="1" stopColor="var(--rune-energy)" stopOpacity="0" />
            </radialGradient>

            <filter
              id="rune-glow"
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
            >
              <feGaussianBlur stdDeviation="3" />
            </filter>
            <filter
              id="rune-soft-glow"
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
            >
              <feGaussianBlur stdDeviation="12" />
            </filter>
          </defs>
          <g transform="translate(300 300)">
            <circle r="285" fill="url(#rune-atmosphere)" />
            <g className="rune-particles" fill="var(--rune-light)">
              {particles.map(({ x, y, radius, delay, duration }) => (
                <circle
                  key={`${x}-${y}`}
                  cx={x}
                  cy={y}
                  r={radius}
                  style={{ animationDelay: delay, animationDuration: duration }}
                />
              ))}
            </g>
            <g className="rune-outer-wheel">
              {rimArcs.map(({ angle, from, to }) => (
                <g key={angle} fill="none" stroke="var(--rune-energy)">
                  <path
                    d={arc(230, from, to)}
                    strokeWidth="2"
                    strokeOpacity=".25"
                    filter="url(#rune-glow)"
                  />
                  <path
                    className="rune-rim-arc"
                    d={arc(230, from, to)}
                    strokeWidth="1.15"
                    strokeOpacity=".75"
                  />
                  <path
                    className="rune-rim-arc"
                    d={arc(211, from, to)}
                    strokeWidth=".65"
                    strokeOpacity=".45"
                  />
                </g>
              ))}
              <RuneInscriptions />
            </g>
            <g className="rune-center-aura">
              <circle
                r="140"
                fill="var(--rune-energy)"
                opacity=".025"
                filter="url(#rune-soft-glow)"
              />
            </g>
            <circle
              r={INNER_OUTER_RADIUS}
              fill="none"
              stroke="var(--rune-energy)"
              strokeWidth="1.25"
              strokeOpacity=".6"
            />
            <EngravedInnerRing />
            <g
              className="rune-triangle"
              fill="none"
              stroke="var(--rune-energy)"
              strokeLinejoin="round"
            >
              <path
                d={TRIANGLE_PATH}
                strokeWidth={TRIANGLE_STROKE}
                strokeOpacity=".85"
              />
              <path
                d={TRIANGLE_PATH}
                strokeWidth="2"
                strokeOpacity=".2"
                filter="url(#rune-glow)"
              />
            </g>
            <g transform="scale(.72)">
              <g
                className="rune-cluster"
                fill="none"
                stroke="var(--rune-light)"
                strokeLinejoin="round"
              >
                <GeometricCore active={active} animated={ready && inView} />
              </g>
              <g className="rune-sigil">
                <HeroZonosSigil />
              </g>
            </g>
          </g>
        </svg>
        <div className="rune-electric-stage" aria-hidden="true">
          <div className="rune-electric-wrap">
            {ready && (
              <ElectricBorder
                color={energyColor}
                glowColor={energyColor}
                borderRadius={9999}
                className="rune-electric-border"
                speed={active ? 1.2 : 0.55}
                chaos={0}
                spread={0.65}
                thickness={1}
                strands={3}
                glow={active ? 0.75 : 0.58}
                intensity={active ? 0.8 : 0.66}
                arcs={0}
                flicker={0.12}
                intro={false}
                interactive={false}
              />
            )}
          </div>
        </div>
        <RuneBrandMedallions />
      </div>
      <button
        type="button"
        className="rune-activate"
        aria-label="Awaken the Zonos sphere"
        aria-disabled={active}
        onClick={awaken}
      />
      <span role="status" className="sr-only">
        {active ? "The geometric core awakens around Zonos." : ""}
      </span>
    </div>
  );
}
