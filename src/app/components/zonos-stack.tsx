import {
  GitHubDark,
  Gmail,
  Linear,
  ResendDark,
  Sentry,
  Slack,
  VercelDark,
} from "@ridemountainpig/svgl-react";
import { IconActivity, IconBolt, IconTerminal2 } from "@tabler/icons-react";
import Image from "next/image";
import { type CSSProperties, useId } from "react";
import { ZonosIcon } from "@/components/icons/zonos";
import { BentoCard, BentoGrid } from "@/components/ui/bento";
import { SectionHeading } from "./section-heading";
import styles from "./zonos-stack.module.css";

function CoreVisual() {
  return (
    <div
      className={styles.coreVisual}
      role="img"
      aria-label="Illustrative Kinetic Agents SDK code sets an objective, high initiative, and a Sentry signal subscription."
    >
      <div className={styles.sdkChip} aria-hidden="true">
        <IconTerminal2 />
      </div>
      <div className={styles.sdkPanel} aria-hidden="true">
        <pre className={styles.code}>
          <code>
            <span className={styles.codeKeyword}>createAgent</span>
            {"({\n  initiative: "}
            <span className={styles.codeString}>"high"</span>
            {",\n  objectives: ["}
            <span className={styles.codeString}>"Fix critical bugs"</span>
            {"],\n  signals: ["}
            <span className={styles.codeString}>"sentry.issue.created"</span>
            {"],\n});"}
          </code>
        </pre>
      </div>
    </div>
  );
}

function PlainLogo() {
  return <Image src="/brands/plain.png" alt="" width={28} height={28} />;
}

const signalCells = [
  { column: 0, row: -2, Icon: Gmail },
  { column: -1, row: -1, Icon: Linear },
  { column: 1, row: -1, Icon: Slack },
  { column: -2, row: 0, Icon: GitHubDark },
  { column: 0, row: 0, Icon: IconActivity, name: "livewire" },
  { column: 2, row: 0, Icon: PlainLogo },
  { column: -1, row: 1, Icon: Sentry, name: "sentry" },
  { column: 1, row: 1, Icon: ResendDark },
  { column: 0, row: 2, Icon: VercelDark },
  { column: -2, row: -2 },
  { column: 2, row: -2 },
  { column: -3, row: -1 },
  { column: 3, row: -1 },
  { column: -3, row: 1 },
  { column: 3, row: 1 },
  { column: -2, row: 2 },
  { column: 2, row: 2 },
];

function SignalsVisual() {
  return (
    <div
      className={styles.signalsVisual}
      role="img"
      aria-label="Livewire surrounded by Linear, Slack, Sentry, GitHub, Plain, Resend, Gmail, and Vercel."
    >
      <div className={styles.honeycomb} aria-hidden="true">
        {signalCells.map(({ column, row, Icon, name }) => (
          <span
            className={styles.hex}
            data-cell={name}
            key={`${column}:${row}`}
            style={{ "--column": column, "--row": row } as CSSProperties}
          >
            {Icon && <Icon />}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProtocolVisual() {
  return (
    <div
      className={styles.protocolVisual}
      role="img"
      aria-label="ARC-Link carries a signal and its context from source to agent."
    >
      <div className={styles.linkTrack} aria-hidden="true">
        <span className={styles.linkPort} data-port="source">
          <IconBolt />
        </span>
        <span className={styles.linkPort} data-port="agent">
          <ZonosIcon />
        </span>
        <div className={styles.linkRail}>
          <span className={styles.linkPulse} />
        </div>
        <span className={styles.linkLabel} data-port="source">
          Source
        </span>
        <span className={styles.linkLabel} data-port="agent">
          Agent
        </span>
      </div>
    </div>
  );
}

function NetworkVisual() {
  const filterId = useId();

  return (
    <div
      className={styles.networkVisual}
      role="img"
      aria-label="The Zonos Network distributes signals to agents across the network."
    >
      <div className={styles.networkField} aria-hidden="true">
        <svg
          className={styles.networkFilters}
          width="0"
          height="0"
          aria-hidden="true"
        >
          <defs>
            <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.013"
                numOctaves="2"
                seed="7"
                result="mist"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="mist"
                scale="21"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        <div
          className={styles.networkLight}
          style={{ filter: `url("#${filterId}")` }}
        />
        <div className={styles.networkDots} />
        <div className={styles.networkCore}>
          <ZonosIcon />
        </div>
      </div>
    </div>
  );
}

export function ZonosStack() {
  return (
    <section
      id="zonos-stack"
      className={styles.section}
      data-nav-theme="dark"
      aria-labelledby="stack-title"
    >
      <div className={styles.inner}>
        <SectionHeading
          align="center"
          className="mx-auto max-w-[900px] [&_.eyebrow]:font-semibold"
          eyebrow="THE ZONOS STACK"
          title="Open tools for building proactive agents"
          id="stack-title"
          description="Start with the framework. Connect signals, iterate locally, and deploy on your terms."
        />
        <BentoGrid className={styles.grid}>
          <BentoCard className={`${styles.card} ${styles.coreCard}`}>
            <div className={styles.copy}>
              <h3>
                Kinetic<sup>™</sup> Agents SDK
              </h3>
              <p>
                Build durable agents with the drive to pursue goals. Set their
                initiative. Put them in motion.
              </p>
            </div>
            <CoreVisual />
          </BentoCard>
          <BentoCard className={`${styles.card} ${styles.signalsCard}`}>
            <SignalsVisual />
            <div className={styles.copy}>
              <h3>
                Livewire<sup>™</sup> Signals
              </h3>
              <p>
                Activity across your tools becomes signals an agent can
                investigate, connect to your goals, and act on.
              </p>
            </div>
          </BentoCard>
          <BentoCard className={`${styles.card} ${styles.protocolCard}`}>
            <ProtocolVisual />
            <div className={styles.copy}>
              <h3>
                ARC-Link<sup>™</sup>
              </h3>
              <p>
                Carries signals and their context between connected tools and
                agent environments.
              </p>
            </div>
          </BentoCard>
          <BentoCard className={`${styles.card} ${styles.networkCard}`}>
            <div className={styles.copy}>
              <h3>Zonos Network</h3>
              <p>
                Sends live signals across the wire to Zonos agents, giving them
                the context to recognize work and act.
              </p>
            </div>
            <NetworkVisual />
          </BentoCard>
        </BentoGrid>
      </div>
    </section>
  );
}
