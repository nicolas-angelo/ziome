"use client";

import {
  IconBrandGithub,
  IconBrandSentry,
  IconBrandSlack,
  IconGitPullRequest,
} from "@tabler/icons-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { LinearIcon } from "@/components/icons/linear";
import { GeometricCore } from "./geometric-core";
import styles from "./signal-core-hero.module.css";

const initializationPauseMs = 1600;
const deployTrimMs = 350;
const deploymentResultHoldMs = 600;
const deliveryClearAt = 10500 + initializationPauseMs;
const deliveryExitMs = 1600;
const firstToastAt = deliveryClearAt + deliveryExitMs + 200;
const secondToastAt = firstToastAt + 1000;
const deliveryEnd = secondToastAt + 2800;
const cycleLength = deliveryEnd + 700 - deployTrimMs + deploymentResultHoldMs;
const listenCommand = "zonos subscribe --linear --slack --sentry";
const incomingMs = 260;
const perimeterMs = 480;
const signalTravelMs = incomingMs + perimeterMs + 200;
const legs = ["incoming", "left", "right", "outgoing"] as const;
const sources = [
  {
    name: "Sentry",
    Icon: IconBrandSentry,
    x: "20%",
    delay: 6500 + initializationPauseMs,
  },
  {
    name: "Linear",
    Icon: LinearIcon,
    x: "50%",
    delay: 7650 + initializationPauseMs,
  },
  {
    name: "Slack",
    Icon: IconBrandSlack,
    x: "80%",
    delay: 8800 + initializationPauseMs,
  },
];
const arrivals = sources.map((source) => source.delay + signalTravelMs);
type Frame = {
  ready: boolean;
  motion: boolean;
  running: boolean;
  cycle: number;
  thinking: boolean;
  energized: boolean;
  emerging: boolean;
  charged: boolean;
  pr: boolean;
  slack: boolean;
  complete: boolean;
  powering: boolean;
  deployed: boolean;
  rising: boolean;
  core: boolean;
  geometry: boolean;
  listening: boolean;
  settled: boolean;
  delivery: boolean;
  sources: number;
  firing: number;
};
const staticFrame: Frame = {
  ready: false,
  motion: false,
  running: false,
  cycle: 0,
  thinking: false,
  energized: false,
  emerging: false,
  charged: false,
  pr: true,
  slack: true,
  complete: true,
  powering: false,
  deployed: true,
  rising: true,
  core: true,
  geometry: true,
  listening: false,
  settled: true,
  delivery: true,
  sources: 0,
  firing: -1,
};

export function SignalCoreHero() {
  const root = useRef<HTMLElement>(null);
  const connections = useRef<SVGSVGElement>(null);
  const [frame, setFrame] = useState<Frame>(staticFrame);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let raf = 0;
    let elapsed = 0;
    let previous = 0;
    let lastKey = "";
    let cachedSvg: SVGSVGElement | null = null;
    let measured = false;
    let routes: {
      path: SVGPathElement;
      packet: SVGGElement;
      length: number;
      strokes: SVGPathElement[];
      source: number;
      leg: (typeof legs)[number];
    }[] = [];
    const resize = new ResizeObserver(() => {
      measured = false;
    });
    if (root.current) resize.observe(root.current);
    const moveCurrents = (t: number) => {
      if (cachedSvg !== connections.current) {
        cachedSvg = connections.current;
        measured = false;
        routes = sources.flatMap((_, source) =>
          legs.flatMap((leg) => {
            const path = cachedSvg?.querySelector<SVGPathElement>(
              `[data-route="${source}-${leg}"]`,
            );
            const packet = cachedSvg?.querySelector<SVGGElement>(
              `[data-current="${source}-${leg}"]`,
            );
            return path && packet
              ? [
                  {
                    path,
                    packet,
                    source,
                    leg,
                    length: 0,
                    strokes: Array.from(
                      packet.querySelectorAll<SVGPathElement>("path"),
                    ),
                  },
                ]
              : [];
          }),
        );
      }
      // Measure the settled command panel once, so the circuit hugs its border
      // on both narrow mobile canvases and wider desktop layouts.
      if (!measured && t >= 6000 + initializationPauseMs && cachedSvg) {
        const bounds = cachedSvg.getBoundingClientRect();
        const panel = root.current
          ?.querySelector<HTMLElement>("[data-listen-panel]")
          ?.getBoundingClientRect();
        if (panel && bounds.width) {
          const sx = 600 / bounds.width;
          const sy = 410 / bounds.height;
          const left = (panel.left - bounds.left) * sx;
          const right = (panel.right - bounds.left) * sx;
          const top = (panel.top - bounds.top) * sy;
          const bottom = (panel.bottom - bounds.top) * sy;
          const cx = (left + right) / 2;
          const corner = 9 * sx;
          routes.forEach((route) => {
            const x = Number(sources[route.source].x.replace("%", "")) * 6;
            const incoming =
              Math.abs(x - cx) < 1
                ? `M${x} 300V${bottom}`
                : `M${x} 300V292L${x + Math.sign(cx - x) * 12} 280H${cx - Math.sign(cx - x) * 12}L${cx} 268V${bottom}`;
            const paths = {
              incoming,
              left: `M${cx} ${bottom}H${left + corner}L${left} ${bottom - 9}V${top + 9}L${left + corner} ${top}H${cx}`,
              right: `M${cx} ${bottom}H${right - corner}L${right} ${bottom - 9}V${top + 9}L${right - corner} ${top}H${cx}`,
              outgoing: `M${cx} ${top}V100`,
            };
            route.path.setAttribute("d", paths[route.leg]);
            route.length = route.path.getTotalLength();
          });
          measured = true;
        }
      }
      routes.forEach(({ path, packet, length, strokes, source, leg }) => {
        const age = t - sources[source].delay;
        const start =
          leg === "incoming"
            ? 0
            : leg === "outgoing"
              ? incomingMs + perimeterMs
              : incomingMs;
        const duration =
          leg === "incoming"
            ? incomingMs
            : leg === "outgoing"
              ? 200
              : perimeterMs;
        const progress = (age - start) / duration;
        if (!measured || progress < 0 || progress > 1) {
          packet.setAttribute("opacity", "0");
          packet.setAttribute("data-traveling", "false");
          return;
        }
        const distance = progress * length;
        // Sample the trace itself: the illuminated tail turns each corner
        // with its head rather than swinging outside the circuit.
        const trace = Array.from({ length: 17 }, (_, i) => {
          const point = path.getPointAtLength(
            Math.max(0, distance - 30 + (i * 30) / 16),
          );
          return `${i ? "L" : "M"}${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
        }).join("");
        for (const stroke of strokes) stroke.setAttribute("d", trace);
        const point = path.getPointAtLength(distance);
        const head = packet.querySelector("circle");
        head?.setAttribute("cx", String(point.x));
        head?.setAttribute("cy", String(point.y));
        packet.setAttribute(
          "opacity",
          String(
            leg === "incoming"
              ? Math.min(1, progress * 10)
              : leg === "outgoing"
                ? Math.min(1, (1 - progress) * 10)
                : 1,
          ),
        );
        packet.setAttribute("data-traveling", "true");
      });
    };
    const draw = (now: number) => {
      if (previous) elapsed += Math.min(now - previous, 100);
      previous = now;
      // Hold the expanded result before continuing the existing sequence.
      const phase = (elapsed % cycleLength) + deployTrimMs;
      const t =
        phase < 2500 ? phase : Math.max(2500, phase - deploymentResultHoldMs);
      moveCurrents(t);
      const next: Frame = {
        ready: true,
        motion: true,
        running: true,
        cycle: Math.floor(elapsed / cycleLength),
        emerging: t >= 3200 && t < 4250,
        energized: arrivals.some((at) => t >= at && t < at + 700),
        thinking: t >= arrivals[0] && t < 11000 + initializationPauseMs,
        charged: sources.some(
          ({ delay }) =>
            t >= delay + incomingMs &&
            t < delay + incomingMs + perimeterMs + 100,
        ),
        pr: t >= firstToastAt && t < deliveryEnd,
        slack: t >= secondToastAt && t < deliveryEnd,
        complete: t >= 2500,
        powering: t >= 3200 && t < 4500,
        deployed: t >= 2750,
        rising: t >= 2750,
        core: t >= 3200,
        geometry: t >= 3200,
        listening: t >= 4200 + initializationPauseMs && t < deliveryClearAt,
        settled: t >= 4700 + initializationPauseMs,
        delivery: t >= deliveryClearAt,
        sources:
          t >= deliveryClearAt
            ? 0
            : Math.min(
                sources.length,
                Math.max(
                  0,
                  Math.floor((t - 5400 - initializationPauseMs) / 300) + 1,
                ),
              ),
        firing: sources.findIndex(
          ({ delay }) => t >= delay - 220 && t < delay + 400,
        ),
      };
      const key = JSON.stringify(next);
      if (key !== lastKey) {
        lastKey = key;
        setFrame(next);
      }
      raf = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      previous = 0;
      if (preference.matches) {
        elapsed = 0;
        setFrame({ ...staticFrame, ready: true });
      } else if (visible && !document.hidden) {
        lastKey = "";
        raf = requestAnimationFrame(draw);
      } else {
        setFrame((value) => ({ ...value, running: false }));
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.15 },
    );
    if (root.current) observer.observe(root.current);
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      resize.disconnect();
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <figure
      id="signal-terminal-hero"
      ref={root}
      className={styles.visual}
      style={{ "--signal-speed": `${signalTravelMs}ms` } as CSSProperties}
      data-ready={frame.ready}
      data-motion={frame.motion}
      data-running={frame.running}
      role="img"
      aria-label="Zonos deploy launches an agent in the cloud. A luminous lattice unfolds from inside the centered deploy console as the console fades away. A listen command connects Linear, Slack, and Sentry. Incoming signals split around the command panel and flow upward into the thinking core. A draft pull request is created and the team is notified in Slack."
    >
      <div
        key={frame.cycle}
        className={styles.canvas}
        data-settled={frame.settled}
        data-delivery={frame.delivery}
        aria-hidden="true"
      >
        <div className={styles.ambient} />
        <svg
          className={styles.connections}
          ref={connections}
          viewBox="0 0 600 410"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          {sources.flatMap((source, index) =>
            legs.map((leg) => (
              <g key={`${source.name}-${leg}`}>
                <path
                  data-route={`${index}-${leg}`}
                  d="M300 300V240"
                  stroke="none"
                />
                <g
                  className={styles.current}
                  data-current={`${index}-${leg}`}
                  opacity="0"
                >
                  <path className={styles.currentTail} />
                  <path className={styles.packet} />
                  <circle className={styles.currentHead} r="1.8" />
                </g>
              </g>
            )),
          )}
        </svg>
        {sources.map(({ name, Icon, x }, index) => (
          <div
            key={name}
            className={styles.source}
            data-source={name}
            data-visible={index < frame.sources}
            data-firing={frame.firing === index}
            style={{ left: x } as CSSProperties}
          >
            <Icon />
          </div>
        ))}
        <div
          className={`${styles.terminal} ${styles.deploy}`}
          data-dismissed={frame.deployed}
          data-rising={frame.rising}
          data-deploy-panel
          data-powering={frame.powering}
        >
          <div className={styles.command}>
            <span>&gt;</span>
            <code>zonos deploy</code>
          </div>
          <div className={styles.deployOutput}>
            {!frame.complete && <i className={styles.loader} />}
            {frame.complete ? (
              <span className={styles.deploymentStatus}>
                <span>Deployment successful.</span>
                <span>
                  1 agent(s) live on the Zonos Network.
                  <i className={styles.cursor} data-deploy-cursor />
                </span>
              </span>
            ) : (
              <span>Deploying agents to the cloud...</span>
            )}
          </div>
        </div>
        <div
          className={styles.runtime}
          data-signal-core
          data-visible={frame.core}
          data-thinking={frame.thinking}
          data-energized={frame.energized}
          data-emerging={frame.emerging}
        >
          <svg
            className={styles.core}
            data-core-fallback
            viewBox="-160 -150 320 300"
            fill="none"
            aria-hidden="true"
          >
            <g className={styles.geometry}>
              <GeometricCore
                active={frame.thinking}
                animated={frame.motion && frame.running}
                hostSelector="[data-signal-core]"
                idleMorph={false}
                articulated
                neural
                emergeFromPoint
                energized={frame.energized}
                morphTarget={frame.geometry ? 1 : 0}
              />
            </g>
          </svg>
        </div>
        <div
          className={`${styles.terminal} ${styles.listen}`}
          data-listen-panel
          data-visible={frame.listening}
          data-charged={frame.charged}
        >
          <div className={styles.command}>
            <span>&gt;</span>
            <code>{listenCommand}</code>
            <i className={styles.cursor} />
          </div>
        </div>
        <div
          className={`${styles.toast} ${styles.prToast}`}
          data-notice
          data-visible={frame.pr}
        >
          <span className={styles.toastMark}>
            <IconBrandGithub />
          </span>
          <div>
            <strong>Draft PR created</strong>
            <span>#128 · Fix checkout retries</span>
          </div>
          <IconGitPullRequest className={styles.prState} />
        </div>
        <div
          className={`${styles.toast} ${styles.slackToast}`}
          data-notice
          data-visible={frame.slack}
        >
          <span className={styles.toastMark}>
            <IconBrandSlack />
          </span>
          <div>
            <strong>Zonos posted in #engineering</strong>
            <span>A draft fix is ready for review.</span>
          </div>
        </div>
      </div>
      <noscript>
        <style>
          {
            "#signal-terminal-hero > div{opacity:1!important;}#signal-terminal-hero [data-notice]{opacity:1;transform:none;}#signal-terminal-hero [data-core-fallback]{opacity:1;visibility:visible;transform:none;}"
          }
        </style>
      </noscript>
    </figure>
  );
}
