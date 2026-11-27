"use client";

import {
  GitHubLight,
  Linear,
  Stripe,
  Slack,
  ResendDark,
  Sentry,
} from "@ridemountainpig/svgl-react";
import {
  IconCheck,
  IconMail,
  IconMinus,
  IconMcp,
  IconSearch,
  IconShieldCheck,
  IconTarget,
  IconWebhook,
} from "@tabler/icons-react";
import { type CSSProperties, useEffect, useId, useRef, useState } from "react";
import { ZonosIcon } from "@/components/icons/zonos";
import { BentoCard, BentoGrid } from "@/components/ui/bento";
import styles from "./capability-bento.module.css";
import { proactivityModes } from "./proactivity-modes";

function useVisibleAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () =>
      setRunning(visible && !motion.matches && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return { ref, running };
}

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
      className={styles.goalVisual}
      role="img"
      aria-label="Sentry reports a 500 error when accepting a team invite. Zonos matches the issue to its onboarding objective, finds an unhandled expired invite in the stack trace, and opens a GitHub issue. An unrelated successful build needs no action."
    >
      <div className={styles.goalLens} aria-hidden="true">
        <span className={styles.goalBullseye} />
      </div>
      <div className={styles.goalLog} key={key} aria-hidden="true">
        <div className={styles.goalIncoming}>
          <span className={styles.goalSource}>
            <Icon />
          </span>
          <div className={styles.goalEventDetail}>
            <div className={styles.goalEventKey}>
              <strong>{app}</strong>
              <code>{key}</code>
            </div>
            <p>{detail}</p>
          </div>
          {revealed === 0 && (
            <span className={styles.goalProcessing}>
              <i />
              <i />
              <i />
            </span>
          )}
        </div>
        <ol className={styles.goalTimeline} data-no-match={event !== 0}>
          {steps.map(({ Icon: StepIcon, title, detail: stepDetail }, index) => (
            <li key={title} data-visible={index < revealed}>
              <span className={styles.goalStepIcon}>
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

const dialTicks = Array.from({ length: 33 }, (_, index) => ({
  angle: index * 3.75 - 60,
  major: index % 8 === 0,
}));

export function ProactivityVisual() {
  const { ref, running } = useVisibleAnimation();

  return (
    <div
      ref={ref}
      data-running={running}
      className={styles.proactivityVisual}
      role="img"
      aria-label={proactivityModes
        .map((mode) => `${mode.label}: ${mode.description}`)
        .join(" ")}
    >
      <div className={styles.dialInstrument} aria-hidden="true">
        <div className={styles.dialLabels}>
          {proactivityModes.map((mode) => (
            <span key={mode.label}>{mode.label}</span>
          ))}
        </div>
        <div className={styles.dialAssembly}>
          <svg
            className={styles.dialScale}
            viewBox="0 0 220 220"
            fill="none"
            aria-hidden="true"
          >
            {dialTicks.map((tick) => (
              <path
                key={tick.angle}
                d={tick.major ? "M110 13V22" : "M110 14V19"}
                transform={`rotate(${tick.angle} 110 110)`}
              />
            ))}
            {[-60, 0, 60].map((angle) => (
              <circle
                key={angle}
                className={styles.dialStop}
                cx="110"
                cy="26"
                r="2.8"
                transform={`rotate(${angle} 110 110)`}
              />
            ))}
          </svg>
          <div className={styles.dialTrack} />
          <div className={styles.dialKnob}>
            <div className={styles.dialFace}>
              <span className={styles.dialIndicator} />
              <ZonosIcon />
            </div>
          </div>
        </div>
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
      className={styles.memoryVisual}
      role="img"
      aria-label="A saved fix lifts out of a project memory card file. The note says to reuse the same idempotency key when retrying checkout."
    >
      <div className={styles.memoryFile} aria-hidden="true">
        <div className={styles.memoryDivider} data-kind="decisions">
          <span>Decisions</span>
        </div>
        <div className={styles.memoryDivider} data-kind="past-work">
          <span>Past work</span>
        </div>
        <div className={styles.memoryNote}>
          <small>Saved fix</small>
          <strong>Checkout retries</strong>
          <span>Reuse the same idempotency key.</span>
        </div>
        <div className={styles.memoryFileFront}>Project memory</div>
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
      className={styles.signalScene}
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
      <div className={styles.vortex} aria-hidden="true" />
      <svg
        className={styles.inboundSignals}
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
                className={styles.signalWave}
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
          className={styles.signalTile}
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
      <span className={styles.signalReceiver} aria-hidden="true">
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
      className={styles.inboxScene}
      role="img"
      aria-label="An account setup email with the subject Your API key is ready arrives at the agent’s own inbox, agent-01@agentmail.to."
    >
      <div
        className={`${styles.inboxEnvelope} ${styles.inboxEnvelopeBack}`}
        aria-hidden="true"
      />
      <div
        className={`${styles.inboxEnvelope} ${styles.inboxEnvelopeFront}`}
        aria-hidden="true"
      >
        <span className={styles.inboxSeal}>
          <ZonosIcon />
        </span>
        <span className={styles.inboxAddress}>agent-01@agentmail.to</span>
      </div>
      <div className={styles.inboxMessage} aria-hidden="true">
        <span className={styles.inboxMessageIcon}>
          <IconMail size={19} stroke={1.6} />
        </span>
        <div>
          <small>Account setup</small>
          <strong>Your API key is ready</strong>
        </div>
      </div>
    </div>
  );
}

function PaymentsVisual() {
  const { ref, running } = useVisibleAnimation();
  return (
    <div
      className={styles.paymentScene}
      ref={ref}
      data-running={running}
      role="img"
      aria-label="A Marketing virtual Visa card has a $25 per-purchase limit. A $20 Resend Pro subscription is marked paid."
    >
      <div className={styles.paymentNotice} aria-hidden="true">
        <span className={styles.noticeIcon}>
          <ResendDark />
        </span>
        <span className={styles.noticeMerchant}>
          <strong>Pro Subscription</strong>
          <small>Resend</small>
        </span>
        <span className={styles.noticeTotal}>
          $20.00
          <small>
            <span className={styles.approvalMedallion}>
              <IconCheck />
            </span>
            Paid
          </small>
        </span>
      </div>
      <span className={styles.paymentSeal} aria-hidden="true">
        <IconShieldCheck />
      </span>
      <div className={styles.marketingVisa} aria-hidden="true">
        <span>Marketing</span>
        <small className={styles.cardLimit}>$25 per purchase</small>
        <ZonosIcon />
        <img src="/brands/visa-white.svg" alt="" />
      </div>
    </div>
  );
}

export function CapabilityBento() {
  return (
    <BentoGrid className={styles.grid}>
      <BentoCard className={`${styles.card} ${styles.objectives}`}>
        <div className={styles.copy}>
          <h3>Goals that guide decisions</h3>
          <p>
            Your goals guide what signals agents pay attention to and where they
            take initiative.
          </p>
        </div>
        <div className={styles.cardArtwork}>
          <GoalVisual />
        </div>
      </BentoCard>
      <BentoCard className={`${styles.card} ${styles.context}`}>
        <div className={styles.copy}>
          <h3>Memory that carries forward</h3>
          <p>
            Give agents a place to keep decisions, past work, and lessons learned
            so the next task can build on the last.
          </p>
        </div>
        <div className={styles.cardArtwork}>
          <MemoryVisual />
        </div>
      </BentoCard>
      <BentoCard className={`${styles.card} ${styles.inbox}`}>
        <div className={styles.copy}>
          <h3>An inbox of its own</h3>
          <p>
            Give agents their own email address to sign up for services, receive
            confirmations, and keep conversations going.
          </p>
        </div>
        <div className={styles.inboxArtwork}>
          <InboxVisual />
        </div>
      </BentoCard>
      <BentoCard className={`${styles.card} ${styles.environments}`}>
        <div className={styles.copy}>
          <h3>A wallet with limits you set</h3>
          <p>
            Give agents wallets and virtual cards so they can pay for the tools
            they need. You decide what they can buy and how much they can spend.
          </p>
        </div>
        <div className={styles.cardArtwork}>
          <PaymentsVisual />
        </div>
      </BentoCard>
      <BentoCard className={`${styles.card} ${styles.resources}`}>
        <div className={styles.cardArtwork}>
          <ConnectionsVisual />
        </div>
        <div className={styles.copy}>
          <h3>Tools that call your agents</h3>
          <p>
            Send live signals to your agents from custom tools, webhooks, or
            400+ apps in Zonos Cloud. Agents decide which signals to act on.
          </p>
        </div>
      </BentoCard>
    </BentoGrid>
  );
}
