"use client";

import {
  IconBrandGithub,
  IconBrandSentry,
  IconBrandSlack,
  IconCloud,
  IconMcp,
} from "@tabler/icons-react";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { cn } from "@zonos/ui/lib/utils";
import { EventToast } from "./event-toast";
import { SectionHeading } from "./section-heading";

const sequence = [
  {
    at: 0,
    status: "",
    detail: "Watching connected systems",
    phase: "idle",
    trail: 0,
  },
  {
    at: 1800,
    status: "",
    detail: "Sentry · Sign-up failure",
    phase: "signal",
    trail: 0,
  },
  {
    at: 3500,
    status: "Detected signal",
    detail: "Sentry → Zonos",
    phase: "charge",
    trail: 0,
  },
  {
    at: 5200,
    status: "Analyzing event…",
    detail: "Event context retained",
    phase: "analyze",
    trail: 0,
  },
  {
    at: 7200,
    status: "Investigating…",
    detail: "Scoped access · Review required",
    phase: "wake",
    trail: 1,
  },
  {
    at: 8700,
    status: "Reading logs…",
    detail: "Zonos MCP · logs.read",
    phase: "logs",
    trail: 1,
  },
  {
    at: 10500,
    status: "Analyzing stack traces…",
    detail: "Zonos MCP · sentry.get_trace",
    phase: "traces",
    trail: 1,
  },
  {
    at: 12300,
    status: "Inspecting code…",
    detail: "Cloud · sandbox.files_grep",
    phase: "code",
    trail: 1,
  },
  {
    at: 14400,
    status: "Opening an isolated session…",
    detail: "Roam · browser.open",
    phase: "browser",
    trail: 2,
  },
  {
    at: 16300,
    status: "Reproducing the failure…",
    detail: "Roam · Inspecting the sign-up flow",
    phase: "reproduce",
    trail: 2,
  },
  {
    at: 18200,
    status: "Capturing browser evidence…",
    detail: "Roam · Recording retained",
    phase: "evidence",
    trail: 2,
  },
  {
    at: 20300,
    status: "Created fix branch. Checking out…",
    detail: "GitHub · Preserving workspace context",
    phase: "patch",
    trail: 3,
  },
  {
    at: 22400,
    status: "Committing changes…",
    detail: "GitHub · fix/signup-context",
    phase: "commit",
    trail: 3,
  },
  {
    at: 24500,
    status: "Opening a pull request…",
    detail: "GitHub · PR #142",
    phase: "pr",
    trail: 3,
  },
  {
    at: 26700,
    status: "Sharing the findings…",
    detail: "Slack · #engineering",
    phase: "notify",
    trail: 4,
  },
  {
    at: 28700,
    status: "Ready for review.",
    detail: "Slack · PR #142 + browser evidence",
    phase: "review",
    trail: 4,
  },
];
const tabs = [
  { label: "Dispatch" },
  { label: "Investigate" },
  { label: "Debug" },
  { label: "Fix" },
  { label: "Notify" },
];
const playbackPace = 1.6;
const signalPace = 0.8;
const signalEnd = 5200;
const signalTimeSaved = signalEnd * (playbackPace - signalPace);
const eventReadingPause = 1700;
const cueTime = (at: number) =>
  at < signalEnd
    ? at * signalPace
    : at * playbackPace - signalTimeSaved + eventReadingPause;
const duration = 33700 * playbackPace - signalTimeSaved + eventReadingPause;

function SceneIcon({ kind }: { kind: "signal" | "browser" | "review" }) {
  if (kind === "signal")
    return (
      <IconBrandSentry
        aria-hidden="true"
        className="h-7 w-7 text-brand"
        stroke={1.5}
      />
    );
  if (kind === "review")
    return (
      <IconBrandSlack
        aria-hidden="true"
        className="h-7 w-7 text-brand"
        stroke={1.5}
      />
    );
  return (
    <svg
      viewBox="0 0 80 60"
      fill="none"
      aria-hidden="true"
      className="h-12 w-16 text-brand"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === "browser" && (
        <>
          <rect
            x="8"
            y="8"
            width="64"
            height="45"
            rx="6"
            fill="var(--background)"
          />
          <path d="M8 19H72" />
          <circle cx="15" cy="14" r="1" fill="currentColor" />
          <circle cx="21" cy="14" r="1" fill="currentColor" />
          <rect x="28" y="26" width="24" height="5" rx="2" strokeOpacity=".4" />
          <rect x="28" y="35" width="24" height="5" rx="2" strokeOpacity=".4" />
          <rect
            x="32"
            y="44"
            width="16"
            height="3"
            rx="1.5"
            fill="var(--primary)"
            stroke="none"
          />
        </>
      )}
    </svg>
  );
}

function JourneyScene({
  step,
  paused,
  mobile,
}: {
  step: (typeof sequence)[number];
  paused: boolean;
  mobile: boolean;
}) {
  const receiving = step.phase === "signal" || step.phase === "charge";
  const tool = ["logs", "traces", "code"].includes(step.phase);
  const reviewing = step.trail === 4;
  const fixing = step.trail === 3;
  const outgoing = tool || reviewing || step.phase === "pr" || step.trail === 2;
  const charged = step.phase !== "idle" && !receiving;
  const rightName = tool
    ? step.phase === "code"
      ? "Cloud"
      : "Zonos MCP"
    : fixing
      ? "GitHub"
      : reviewing
        ? "Slack"
        : "Roam";
  const rightDetail = tool
    ? ({
        logs: "logs.read",
        traces: "sentry.get_trace",
        code: "sandbox.files_grep",
      }[step.phase] ?? "Tool call")
    : fixing
      ? ({
          patch: "fix/signup-context",
          commit: "Preserve workspace context",
          pr: "PR #142",
        }[step.phase] ?? "Git changes")
      : reviewing
        ? "Findings + evidence · PR #142"
        : ({
            browser: "Opening isolated session",
            reproduce: "Sign-up failure reproduced",
            evidence: "Browser recording captured",
          }[step.phase] ?? "Isolated session");
  const signalSvg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    // SVG begin times use the document clock; start newly mounted charges now.
    const animations = signalSvg.current?.querySelectorAll<SVGAnimationElement>(
      `[data-spark-phase="${step.phase}"]`,
    );
    for (const animation of animations ?? []) {
      animation.beginElementAt(Number(animation.getAttribute("data-delay")));
    }
  }, [step.phase]);
  const toastX = mobile ? 510 : 640;
  const agentY = 200 - (8 * 280) / (mobile ? 356 : 396);
  const incomingPath = `M${toastX} 38C${toastX - 120} 30 540 145 400 ${agentY}`;
  const outgoingPath = `M400 ${agentY}C540 145 ${toastX - 120} 30 ${toastX} 38`;
  return (
    <div
      className="relative mx-auto h-[356px] w-full max-w-[850px] sm:h-[396px]"
      aria-hidden="true"
    >
      <svg
        aria-hidden="true"
        ref={(svg) => {
          signalSvg.current = svg;
          if (svg && paused) svg.pauseAnimations();
        }}
        viewBox="0 0 800 280"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full text-primary"
      >
        <path
          d={outgoingPath}
          stroke="currentColor"
          strokeOpacity={outgoing ? ".3" : "0"}
          className="transition-opacity duration-1000"
          strokeDasharray="2 6"
        />
        {outgoing && (
          <g key={`data-${step.phase}`} className="motion-reduce:hidden">
            {[0, 1].map((packet) => (
              <circle
                key={packet}
                r="1.8"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="0.7"
                vectorEffect="non-scaling-stroke"
                opacity="0"
                style={{ filter: "drop-shadow(0 0 3px var(--primary))" }}
              >
                <animateMotion
                  path={outgoingPath}
                  keyPoints="0;1;1;0"
                  keyTimes="0;.42;.58;1"
                  calcMode="linear"
                  dur="2.8s"
                  begin="indefinite"
                  data-spark-phase={step.phase}
                  data-delay={packet * 0.09}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0;.95;.95;0"
                  keyTimes="0;.04;.96;1"
                  dur="2.8s"
                  begin="indefinite"
                  data-spark-phase={step.phase}
                  data-delay={packet * 0.09}
                  repeatCount="indefinite"
                />
              </circle>
            ))}
          </g>
        )}
        {step.phase === "charge" && (
          <g key={step.phase} className="motion-reduce:hidden">
            {[0, 1, 2, 3, 4].map((i) => (
              <circle
                key={i}
                r={i === 0 ? 4.5 : 2.5}
                fill="currentColor"
                opacity="0"
                style={{
                  filter:
                    i === 0 ? "drop-shadow(0 0 9px var(--primary))" : undefined,
                }}
              >
                <animateMotion
                  path={incomingPath}
                  dur="1.2s"
                  begin="indefinite"
                  data-spark-phase={step.phase}
                  data-delay={i * 0.04}
                  repeatCount="1"
                />
                <animate
                  attributeName="opacity"
                  values={`0;${1 - i * 0.17};${1 - i * 0.17};0`}
                  keyTimes="0;.1;.8;1"
                  dur="1.2s"
                  begin="indefinite"
                  data-spark-phase={step.phase}
                  data-delay={i * 0.04}
                  repeatCount="1"
                />
              </circle>
            ))}
          </g>
        )}
      </svg>
      <div
        className={cn(
          "absolute top-0 right-[1%] z-10 w-[210px] max-w-[88%] transition-all duration-1000 sm:right-[4%] sm:w-[260px]",
          receiving ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0",
        )}
      >
        <EventToast
          label="INCOMING SIGNAL"
          title="Sign-up failure"
          detail="Sentry · SYN-204"
          icon={<SceneIcon kind="signal" />}
        />
      </div>
      <div className="absolute top-[calc(60%+36.4px)] left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <div
          className={cn(
            "pointer-events-none absolute top-[-65px] h-56 w-56 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--primary)_16%,transparent),transparent_65%)] transition-opacity duration-[1400ms]",
            charged ? "opacity-100" : "opacity-10",
          )}
        />
        <div
          className={cn(
            "relative flex h-20 w-20 items-center justify-center rounded-[27px] border border-solid bg-background transition-all duration-1000 sm:h-28 sm:w-28 sm:rounded-[35px]",
            charged
              ? "border-ring shadow-[0_0_35px_color-mix(in_srgb,var(--primary)_10%,transparent)]"
              : "border-border",
          )}
        >
          <img
            src="/zonos-mark.svg"
            alt=""
            className={cn(
              "h-12 w-8 transition-all duration-1000 sm:h-16 sm:w-10",
              charged ? "opacity-100" : "opacity-25",
            )}
          />
          {step.phase === "wake" && (
            <span className="absolute inset-0 rounded-[inherit] border border-solid border-primary/50 motion-safe:animate-ping" />
          )}
        </div>
        <span className="relative mt-4 font-mono text-[11px] tracking-[1.5px] text-brand sm:text-[13px]">
          ZONOS
        </span>
        <span className="mt-1 font-mono text-[10px] text-muted-foreground sm:text-[11px]">
          Background agent
        </span>
      </div>
      <div
        className={cn(
          "absolute top-0 right-[1%] z-10 w-[210px] max-w-[88%] transition-all duration-1000 sm:right-[4%] sm:w-[260px]",
          outgoing ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0",
        )}
      >
        <EventToast
          label={
            tool
              ? "TOOL CALL"
              : fixing
                ? "fix/signup-context"
                : reviewing
                  ? "SLACK NOTIFICATION"
                  : "BROWSER EVIDENCE"
          }
          title={rightName}
          detail={rightDetail}
          icon={
            step.phase === "code" ? (
              <IconCloud
                aria-hidden="true"
                className="h-7 w-7 text-brand"
                stroke={1.5}
              />
            ) : tool ? (
              <IconMcp
                aria-hidden="true"
                className="h-7 w-7 text-brand"
                stroke={1.5}
              />
            ) : fixing ? (
              <IconBrandGithub
                aria-hidden="true"
                className="h-7 w-7 text-brand"
                stroke={1.5}
              />
            ) : (
              <SceneIcon kind={reviewing ? "review" : "browser"} />
            )
          }
        />
      </div>
    </div>
  );
}

export function ConnectedWork() {
  const scene = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [vertical, setVertical] = useState(true);

  useEffect(() => {
    const mobile = matchMedia("(max-width: 639px)");
    const update = () => setVertical(mobile.matches);
    update();
    mobile.addEventListener("change", update);
    return () => mobile.removeEventListener("change", update);
  }, []);

  const tabStarts = tabs.map((_, index) =>
    sequence.findIndex((step) => step.trail === index),
  );
  function selectTab(index: number) {
    const start = tabStarts[index];
    elapsed.current = cueTime(sequence[start].at);
    setActive(start);
  }
  function tabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const previous = vertical ? "ArrowUp" : "ArrowLeft";
    const next = vertical ? "ArrowDown" : "ArrowRight";
    let target: number;
    if (event.key === previous)
      target = (index + tabStarts.length - 1) % tabStarts.length;
    else if (event.key === next) target = (index + 1) % tabStarts.length;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = tabStarts.length - 1;
    else return;
    event.preventDefault();
    selectTab(target);
    document.getElementById(`sequence-tab-${target}`)?.focus();
  }

  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      frame = 0,
      last = 0;
    const updateMotion = () => {
      setReduced(motion.matches);
      if (motion.matches) setActive(sequence.length - 1);
    };
    const tick = (now: number) => {
      frame = 0;
      if (!visible || paused || motion.matches || document.hidden) {
        last = 0;
        return;
      }
      if (last)
        elapsed.current =
          (elapsed.current + Math.min(now - last, 100)) % duration;
      last = now;
      let index = 0;
      for (let i = 0; i < sequence.length; i++)
        if (elapsed.current >= cueTime(sequence[i].at)) index = i;
      setActive(index);
      frame = requestAnimationFrame(tick);
    };
    const resume = () => {
      if (!frame && visible && !paused && !motion.matches && !document.hidden)
        frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (!visible) {
          cancelAnimationFrame(frame);
          frame = 0;
          last = 0;
        } else resume();
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    updateMotion();
    const visibility = () => {
      last = 0;
      resume();
    };
    document.addEventListener("visibilitychange", visibility);
    motion.addEventListener("change", updateMotion);
    motion.addEventListener("change", resume);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visibility);
      motion.removeEventListener("change", updateMotion);
      motion.removeEventListener("change", resume);
    };
  }, [paused]);

  useEffect(() => {
    for (const svg of scene.current?.querySelectorAll("svg") ?? []) {
      if (paused || reduced) svg.pauseAnimations();
      else svg.unpauseAnimations();
    }
  }, [paused, reduced]);

  const step = sequence[active];
  return (
    <section
      id="connections"
      className="chapter pb-10"
      aria-labelledby="connections-title"
    >
      <div className="chapter-rule">
        <span>V / THE CONNECTIONS</span>
      </div>
      <SectionHeading
        id="connections-title"
        eyebrow="A CONTINUOUS THREAD"
        title={
          <>
            One signal.
            <br />
            <em>The whole stack in motion.</em>
          </>
        }
        className="mt-10 mb-14 max-w-[800px] min-[641px]:my-20"
      />
      <div
        ref={scene}
        data-connected-demo
        className="relative isolate overflow-hidden rounded-[1rem] border border-solid border-border bg-[radial-gradient(ellipse_at_50%_45%,color-mix(in_srgb,var(--primary)_4%,var(--background)),var(--background))] px-3 pt-5 pb-7 sm:rounded-[1.5rem] sm:px-6 sm:pt-6 sm:pb-8"
      >
        <div
          role="tabpanel"
          id="sequence-panel"
          aria-labelledby={`sequence-tab-${step.trail}`}
        >
          <JourneyScene
            step={step}
            paused={paused || reduced}
            mobile={vertical}
          />
          <div className="mx-auto min-h-[74px] max-w-[580px] px-2 text-center sm:min-h-[70px]">
            {step.phase === "charge" ? (
              <div key="detected-event">
                <p className="m-0 flex items-center justify-center gap-2 font-mono text-xs text-muted-foreground motion-safe:animate-[menu-enter_650ms_ease-out] motion-safe:[animation-delay:900ms] motion-safe:[animation-fill-mode:both]">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Detected signal
                </p>
              </div>
            ) : (
              <p
                key={step.status}
                className="m-0 font-mono text-xs text-foreground motion-safe:animate-[menu-enter_650ms_ease-out]"
              >
                {step.status}
              </p>
            )}
            {step.trail === 3 && (
              <ol
                aria-label="Fix progress"
                className="mx-auto mt-4 mb-6 flex max-w-[420px] list-none flex-wrap justify-center gap-x-4 gap-y-2 p-0"
              >
                {["Create branch", "Commit changes", "Open PR"].map(
                  (label, index) => {
                    const current = ["patch", "commit", "pr"].indexOf(
                      step.phase,
                    );
                    return (
                      <li
                        key={label}
                        className={cn(
                          "flex items-center gap-2 font-mono text-[9px] transition-opacity duration-700 sm:text-[10px]",
                          index > current ? "opacity-25" : "opacity-100",
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            index === current
                              ? "bg-primary motion-safe:animate-pulse"
                              : index < current
                                ? "bg-brand/60"
                                : "bg-muted-foreground",
                          )}
                        />
                        <span
                          className={
                            index === current
                              ? "text-brand"
                              : "text-muted-foreground"
                          }
                        >
                          {label}
                        </span>
                      </li>
                    );
                  },
                )}
              </ol>
            )}
          </div>
        </div>
        <div className="absolute right-3 bottom-3 sm:right-5 sm:bottom-4">
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Play sequence" : "Pause sequence"}
              aria-pressed={paused}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-solid border-border bg-transparent text-muted-foreground hover:text-primary"
            >
              {paused ? (
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  className="h-3 w-3"
                  fill="currentColor"
                >
                  <path d="m6 3 10 7-10 7Z" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  className="h-3 w-3"
                  fill="currentColor"
                >
                  <path d="M5 4H8V16H5ZM12 4H15V16H12Z" />
                </svg>
              )}
            </button>
          )}
        </div>
        <p className="sr-only">
          A Sentry sign-up failure triggers Zonos. Zonos MCP reads logs and
          analyzes traces; Cloud searches code with sandbox.files_grep. Roam
          reproduces the failure and captures browser evidence. Zonos commits
          the fix and opens a pull request, then returns findings, browser
          evidence, and a proposed pull request to Slack for review.
        </p>
      </div>
      <div
        role="tablist"
        aria-label="Activity sequence"
        aria-orientation={vertical ? "vertical" : "horizontal"}
        className="mt-5 flex min-w-0 flex-col gap-1 sm:flex-row sm:gap-5"
      >
        {tabs.map(({ label }, index) => (
          <button
            key={label}
            id={`sequence-tab-${index}`}
            role="tab"
            type="button"
            aria-selected={step.trail === index}
            aria-controls="sequence-panel"
            tabIndex={step.trail === index ? 0 : -1}
            onClick={() => selectTab(index)}
            onKeyDown={(event) => tabKey(event, index)}
            className={cn(
              "min-h-10 cursor-pointer border-0 border-b border-solid bg-transparent px-0 py-2 text-left font-mono text-[11px] tracking-[.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:flex-1",
              step.trail === index
                ? "border-primary text-primary"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            <span className="mr-2 opacity-50">0{index + 1}</span>
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
