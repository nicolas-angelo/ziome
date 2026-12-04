"use client";

import {
  GitHubLight,
  Linear,
  Stripe,
  Slack,
  Sentry,
} from "@ridemountainpig/svgl-react";
import {
  IconAdjustmentsHorizontal,
  IconCheck,
  IconMinus,
  IconMcp,
  IconSearch,
  IconTarget,
  IconWebhook,
} from "@tabler/icons-react";
import { type CSSProperties, useEffect, useId, useState } from "react";
import { ZonosIcon } from "@/components/icons/zonos";
import { BentoCard, BentoGrid } from "@/components/ui/bento";
import { useVisibleAnimation } from "./use-visible-animation";

const capabilityCopyClass = [
  "capability-copy relative z-[1] px-[var(--card-padding)] pb-[var(--card-padding)] first:pt-[var(--card-padding)] first:pb-0",
  "[&>h3]:m-0 [&>h3]:text-[19px]/[1.3] [&>h3]:font-semibold [&>h3]:tracking-[-0.45px] [&>h3]:text-[#292e37]",
  "[&>p]:mx-0 [&>p]:mt-[11px] [&>p]:mb-0 [&>p]:max-w-[390px] [&>p]:text-[14px]/[1.65] [&>p]:font-[450] [&>p]:text-[#626c76]",
  "[@media(max-width:640px)]:[&>h3]:text-[18px] [@media(max-width:640px)]:[&>p]:mt-[9px]",
].join(" ");
const capabilityCardClass =
  "capability-card isolate flex min-h-[370px] flex-col p-0 [@media(max-width:640px)]:min-h-0 [@media(max-width:640px)]:rounded-[17px] [@media(max-width:640px)]:[grid-column:1]";
const halfWidthCard = "[@media(min-width:641px)_and_(max-width:950px)]:[grid-column:span_6]";

const goalEvents = [
  {
    app: "Sentry",
    Icon: Sentry,
    key: "sentry.issue.created",
    detail: "Accepting an invite returns 500",
    holds: [1650, 1150, 1350, 3450],
    steps: [
      {
        Icon: IconTarget,
        title: "Objective matched",
        detail: "Reduce onboarding friction",
      },
      {
        Icon: IconSearch,
        title: "Checked the stack trace",
        detail: "An expired invite goes unhandled",
      },
      {
        Icon: GitHubLight,
        title: "Opened a GitHub issue",
        detail: "Handle expired team invites",
      },
    ],
  },
  {
    app: "GitHub",
    Icon: GitHubLight,
    key: "check_run.completed",
    detail: "Build passed",
    holds: [1500, 2500],
    steps: [
      {
        Icon: IconMinus,
        title: "No matching objective",
        detail: "No action taken",
      },
    ],
  },
];

function GoalVisual() {
  const { ref, running } = useVisibleAnimation();
  const [frame, setFrame] = useState({ event: 0, revealed: 0 });

  useEffect(() => {
    if (!running) return;

    let timer: ReturnType<typeof setTimeout>;

    function show(event: number, revealed: number) {
      setFrame({ event, revealed });
      const { holds } = goalEvents[event];
      timer = setTimeout(() => {
        if (revealed + 1 < holds.length) {
          show(event, revealed + 1);
        } else {
          show((event + 1) % goalEvents.length, 0);
        }
      }, holds[revealed]);
    }

    show(0, 0);
    return () => clearTimeout(timer);
  }, [running]);

  const event = running ? frame.event : 0;
  const { app, Icon, key, detail, steps } = goalEvents[event];
  const revealed = running ? frame.revealed : steps.length;

  return (
    <div
      ref={ref}
      className="w-full isolate"
      role="img"
      aria-label="Sentry reports a 500 error when accepting a team invite. Zonos matches the issue to its onboarding objective, finds an unhandled expired invite in the stack trace, and opens a GitHub issue. An unrelated successful build needs no action."
    >
      <div className="capability-goal-lens" aria-hidden="true">
        <span className="capability-goal-bullseye" />
      </div>
      <div className="ml-[clamp(0px,4%,23px)] w-[min(83%,328px)]" key={key} aria-hidden="true">
        <div className="capability-goal-incoming flex min-h-16 items-center gap-[10px] rounded-[13px] px-3 py-[10px]">
          <span className="capability-goal-source grid flex-none place-items-center">
            <Icon />
          </span>
          <div className="capability-goal-event-detail min-w-0 flex-1">
            <div className="capability-goal-event-key flex flex-wrap items-baseline gap-x-2 gap-y-[2px]">
              <strong>{app}</strong>
              <code>{key}</code>
            </div>
            <p>{detail}</p>
          </div>
          {revealed === 0 && (
            <span className="capability-goal-processing flex flex-none items-center gap-[3px]">
              <i />
              <i />
              <i />
            </span>
          )}
        </div>
        <ol className="capability-goal-timeline" data-no-match={event !== 0}>
          {steps.map(({ Icon: StepIcon, title, detail: stepDetail }, index) => (
            <li key={title} data-visible={index < revealed}>
              <span className="capability-goal-step-icon grid flex-none place-items-center">
                <StepIcon />
              </span>
              <div>
                <strong>{title}</strong>
                <p>{stepDetail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function MemoryVisual() {
  const { ref, running } = useVisibleAnimation();
  return (
    <div
      ref={ref}
      data-running={running}
      className="capability-memory-visual"
      role="img"
      aria-label="A saved fix lifts out of a project memory card file. The note says to reuse the same idempotency key when retrying checkout."
    >
      <div className="capability-memory-file" aria-hidden="true">
        <div className="capability-memory-divider" data-kind="decisions">
          <span>Decisions</span>
        </div>
        <div className="capability-memory-divider" data-kind="past-work">
          <span>Past work</span>
        </div>
        <div className="capability-memory-note">
          <small>Saved fix</small>
          <strong>Checkout retries</strong>
          <span>Reuse the same idempotency key.</span>
        </div>
        <div className="capability-memory-file-front" />
      </div>
    </div>
  );
}

const orbitApps = [
  { name: "Linear", Icon: Linear, x: 24, y: 24, size: 13, angle: -8 },
  { name: "Webhook", Icon: IconWebhook, x: 62, y: 13, size: 11, angle: 5 },
  { name: "MCP", Icon: IconMcp, x: 86, y: 37, size: 12, angle: 10 },
  { name: "Slack", Icon: Slack, x: 73, y: 77, size: 17, angle: 8 },
  { name: "Stripe", Icon: Stripe, x: 32, y: 85, size: 14, angle: -5 },
  { name: "Sentry", Icon: Sentry, x: 10, y: 58, size: 12, angle: -12 },
];
const signalIntervalMs = 2350;

function ConnectionsVisual() {
  const { ref, running } = useVisibleAnimation();
  const pulseGradient = useId();
  return (
    <div
      className="capability-signal-scene"
      ref={ref}
      data-running={running}
      style={
        {
          "--signal-interval": `${signalIntervalMs}ms`,
          "--signal-cycle": `${signalIntervalMs * orbitApps.length}ms`,
        } as CSSProperties
      }
      role="img"
      aria-label="Connected tools take turns sending live signals to the Zonos agent."
    >
      <div className="capability-vortex" aria-hidden="true" />
      <svg
        className="capability-inbound-signals"
        viewBox="0 0 100 65"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={pulseGradient}>
            <stop stopColor="#82debf" stopOpacity="0" />
            <stop offset=".72" stopColor="#82debf" />
            <stop offset="1" stopColor="#9be9cf" />
          </linearGradient>
        </defs>
        {orbitApps.map(({ name, x, y, size }, index) => {
          const startY = y * 0.65;
          const angle = Math.atan2(31.85 - startY, 50 - x);
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);
          const travel = Math.hypot(50 - x, 31.85 - startY);
          const launch = size / 2;
          const distance = travel - launch - 8.5;
          return (
            <g
              key={name}
              transform={`translate(${(x + launch * dx).toFixed(2)} ${(startY + launch * dy).toFixed(2)}) rotate(${((angle * 180) / Math.PI).toFixed(2)})`}
            >
              <g
                className="capability-signal-wave"
                style={
                  {
                    "--signal-distance": `${distance.toFixed(2)}px`,
                    animationDelay: `${index * signalIntervalMs}ms`,
                  } as CSSProperties
                }
              >
                <path
                  d="M -13 0 C -8 -.15 -4 -.75 -1.2 -.75 A 1.2 .75 0 0 1 -1.2 .75 C -4 .75 -8 .15 -13 0 Z"
                  fill={`url(#${pulseGradient})`}
                />
              </g>
            </g>
          );
        })}
      </svg>
      {orbitApps.map(({ name, Icon, x, y, size, angle }, index) => (
        <span
          key={name}
          className="capability-signal-tile"
          data-tool={name}
          style={
            {
              "--tile-lean-axis-x": (49 - y) * 0.65,
              "--tile-lean-axis-y": x - 50,
              "--tile-lean-x": `${(50 - x) * 0.05}cqw`,
              "--tile-lean-y": `${(49 - y) * 0.65 * 0.05}cqw`,
              animationDelay: `${index * signalIntervalMs}ms`,
              left: `${x}%`,
              top: `${y}%`,
              width: `${size}%`,
              rotate: `${angle}deg`,
            } as CSSProperties
          }
          aria-hidden="true"
        >
          <Icon />
        </span>
      ))}
      <span className="capability-signal-receiver" aria-hidden="true">
        <ZonosIcon />
      </span>
    </div>
  );
}

function InboxVisual() {
  const { ref, running } = useVisibleAnimation();
  return (
    <div
      ref={ref}
      data-running={running}
      className="capability-inbox-scene"
      role="img"
      aria-label="An account setup email with the subject Your API key is ready arrives at the agent’s own inbox, agent-01@agentmail.to."
    >
      <div
        className="capability-inbox-envelope capability-inbox-envelope-back"
        aria-hidden="true"
      />
      <div
        className="capability-inbox-envelope capability-inbox-envelope-front"
        aria-hidden="true"
      >
        <span className="capability-inbox-flap" />
        <div className="capability-inbox-letter-slot">
          <div className="capability-inbox-message">
            <div className="capability-inbox-headers">
              <span><b>From</b> Account setup</span>
              <span><b>To</b> agent-01@agentmail.to</span>
            </div>
            <strong>Your API key is ready</strong>
            <p>You can now connect your account.</p>
          </div>
        </div>
        <span className="capability-inbox-seal">
          <ZonosIcon />
        </span>
      </div>
    </div>
  );
}

function PaymentsVisual() {
  const { ref, running } = useVisibleAnimation();
  return (
    <div ref={ref} className="capability-payment-scene" data-running={running} role="img"
      aria-label="The agent wallet includes a virtual card, auto-pay, a $25 spending limit, Browserbase and AgentMail as allowed tools, and two example purchases: $0.06 for a 30-minute Browserbase session and $2.00 to create an AgentMail inbox.">
      <div className="capability-agent-pay-card" aria-hidden="true">
        <i className="capability-pay-chip" />
        <small><i />Auto-pay</small>
      </div>
      <div className="capability-spending-cap" aria-hidden="true">
        <IconAdjustmentsHorizontal /><b>$25</b> cap
      </div>
      <div className="capability-pay-allowlist" aria-hidden="true">
        <img src="/brands/browserbase.svg" alt="" />
        <img src="/brands/agentmail.png" alt="" />
        <IconCheck />
      </div>
      <div className="capability-pay-activity" aria-hidden="true">
        <ul>
          <li>
            <span>Browserbase<small>30-minute session</small></span>
            <b>−$0.06</b>
          </li>
          <li>
            <span>AgentMail<small>Inbox creation</small></span>
            <b>−$2.00</b>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function CapabilityBento() {
  return (
    <BentoGrid className="capability-grid mt-[54px] grid-cols-12 gap-[18px] [@media(max-width:640px)]:mt-9 [@media(max-width:640px)]:gap-[14px] [@media(max-width:640px)]:[grid-template-columns:1fr]">
      <BentoCard className={`${capabilityCardClass} ${halfWidthCard} col-span-7`}>
        <div className={capabilityCopyClass}>
          <h3>Portable Identity</h3>
          <p>
            One work email for your agent to create accounts across services,
            receive confirmations, and carry conversations from one task to the next.
          </p>
        </div>
        <div className="grid flex-1 place-items-center px-[14px] pt-3 pb-4">
          <InboxVisual />
        </div>
      </BentoCard>
      <BentoCard className={`${capabilityCardClass} ${halfWidthCard} capability-context col-span-5`}>
        <div className="capability-card-artwork grid min-w-0 flex-1 items-center">
          <MemoryVisual />
        </div>
        <div className={capabilityCopyClass}>
          <h3>Collective Thinking</h3>
          <p>
            What one agent learns can shape another’s next move. Agents can draw
            on memories their peers shared, even after the original session ends.
          </p>
        </div>
      </BentoCard>
      <BentoCard className={`${capabilityCardClass} ${halfWidthCard} capability-resources col-span-4`}>
        <div className="capability-card-artwork grid min-w-0 flex-1 items-center">
          <ConnectionsVisual />
        </div>
        <div className={capabilityCopyClass}>
          <h3>Situational Awareness</h3>
          <p>
            Signals let you deliver live notifications from peer agents, custom
            tools, webhooks, and 400+ native integrations right into ongoing sessions.
          </p>
        </div>
      </BentoCard>
      <BentoCard className={`${capabilityCardClass} ${halfWidthCard} capability-environments col-span-4`}>
        <div className={capabilityCopyClass}>
          <h3>Spending Authority</h3>
          <p>
            Use a built-in wallet or connect your own from a supported provider.
            Choose which services your agent can pay for and set its spending limits.
          </p>
        </div>
        <div className="capability-card-artwork grid min-w-0 flex-1 items-center">
          <PaymentsVisual />
        </div>
      </BentoCard>
      <BentoCard className={`${capabilityCardClass} capability-objectives col-span-4 [@media(min-width:641px)_and_(max-width:950px)]:[grid-column:span_12]`}>
        <div className={capabilityCopyClass}>
          <h3>Guiding Priorities</h3>
          <p>
            Set goals that last beyond one task. Objectives shape how your
            agents respond to signals and where they take initiative
            between assignments.
          </p>
        </div>
        <div className="capability-card-artwork grid min-w-0 flex-1 items-center">
          <GoalVisual />
        </div>
      </BentoCard>
    </BentoGrid>
  );
}
