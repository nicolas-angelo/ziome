import {
  GitHubDark,
  Gmail,
  Linear,
  ModelContextProtocolDark,
  ResendDark,
  Sentry,
  Slack,
  VercelDark,
} from "@ridemountainpig/svgl-react";
import {
  IconActivity,
  IconArrowRight,
  IconCode,
  IconMarkdown,
  IconTerminal2,
  IconWebhook,
} from "@tabler/icons-react";
import Image from "next/image";
import { type CSSProperties, useId } from "react";
import { DarkSection } from "@/components/dark-section";
import { ZonosIcon } from "@/components/icons/zonos";
import { BentoCard, BentoGrid } from "@/components/ui/bento";
import { RuntimeBlueprint } from "./runtime-blueprint";
import { SectionHeading } from "./section-heading";
import styles from "./zonos-stack.module.css";

function CoreVisual() {
  return (
    <div
      className={styles.coreVisual}
      role="img"
      aria-label="This code example configures an API Maintainer with an objective. It alternates between a Sentry signal with a Daytona sandbox and a GitHub signal with a Vercel sandbox."
    >
      <div className={styles.codeFile} aria-hidden="true">
        <pre className={styles.code}>
          <code>
            <span className={styles.codeImportKeyword}>import</span>
            {" { "}
            <span className={styles.codeFunction}>createAgent</span>
            {" } "}
            <span className={styles.codeImportKeyword}>from</span>{" "}
            <span className={styles.codeString}>{"'@zonos/agents'"}</span>
            {"\n"}
            <span className={styles.codeImportKeyword}>import</span>
            {" { "}
            <span className={styles.codeCycle}>
              <span className={styles.codeFunction}>daytona</span>
              <span className={styles.codeFunction}>vercel</span>
            </span>
            {" } "}
            <span className={styles.codeImportKeyword}>from</span>{" "}
            <span className={styles.codeString}>
              {"'@zonos/agents/sandbox'"}
            </span>
            {"\n\n"}
            <span className={styles.codeDeclaration}>const agent</span>
            {" = "}
            <span className={styles.codeFunction}>createAgent</span>
            {"({\n  "}
            <span className={styles.codeProperty}>name</span>
            {": "}
            <span className={styles.codeString}>{"'API Maintainer'"}</span>
            {",\n  "}
            <span className={styles.codeProperty}>signals</span>
            {": ["}
            <span className={`${styles.codeCycle} ${styles.codeSignalCycle}`}>
              <span className={styles.codeString}>
                {"'sentry.issue.created'"}
              </span>
              <span className={styles.codeString}>
                {"'github.pull_request.opened'"}
              </span>
            </span>
            {"],\n  "}
            <span className={styles.codeProperty}>sandbox</span>
            {": "}
            <span className={styles.codeCycle}>
              <span>
                <span className={styles.codeFunction}>daytona</span>
                {"({ "}
                <span className={styles.codeProperty}>image</span>
                {": "}
                <span className={styles.codeString}>{"'bun/latest'"}</span>
                {" })"}
              </span>
              <span>
                <span className={styles.codeFunction}>vercel</span>
                {"({ "}
                <span className={styles.codeProperty}>image</span>
                {": "}
                <span className={styles.codeString}>
                  {"'vercel/universal'"}
                </span>
                {" })"}
              </span>
            </span>
            {",\n  "}
            <span className={styles.codeProperty}>objectives</span>
            {": ["}
            <span className={styles.codeString}>
              {"'Catch API regressions before the next deploy'"}
            </span>
            {"]\n});"}
          </code>
        </pre>
      </div>
    </div>
  );
}

function PlainLogo() {
  return (
    <Image
      src="/brands/plain.png"
      alt=""
      width={28}
      height={28}
      loading="eager"
    />
  );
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

export function SignalsVisual() {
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

const livewireSourceTiles = [
  { id: "webhook", Icon: IconWebhook },
  { id: "code", Icon: IconCode },
  { id: "terminal", Icon: IconTerminal2 },
] as const;

function LivewireEmitter() {
  return (
    <div
      className={styles.protocolVisual}
      data-source="livewire"
      role="img"
      aria-label="Webhooks, code, and terminals send signals into Zonos through Livewire."
    >
      <div className={styles.linkTrack} aria-hidden="true">
        <div className={styles.agentFan}>
          {livewireSourceTiles.map(({ id, Icon }) => (
            <span className={styles.agentTile} data-input={id} key={id}>
              <Icon size={24} stroke={1.75} />
            </span>
          ))}
        </div>
        <span className={styles.linkPort}>
          <ZonosIcon />
        </span>
        <div className={styles.linkRail}>
          <span className={styles.linkPulse} />
        </div>
      </div>
    </div>
  );
}

function McpVisual() {
  return (
    <div
      className={styles.mcpVisual}
      role="img"
      aria-label="Model Context Protocol and Zonos logos on two overlapping tiles."
    >
      <div className={styles.mcpPair} aria-hidden="true">
        <span className={styles.mcpTile}>
          <ModelContextProtocolDark />
        </span>
        <span className={styles.mcpTile}>
          <ZonosIcon />
        </span>
      </div>
    </div>
  );
}

const skillAgentTiles = [
  { agent: "cursor", x: "16%", y: 66, angle: -13, scale: 0.85 },
  { agent: "claude", x: "29%", y: 36, angle: -18, scale: 1 },
  { agent: "grok", x: "53%", y: 15, angle: 8, scale: 0.8 },
  { agent: "codex", x: "calc(74.5% + 2px)", y: 38, angle: 14, scale: 1.12 },
  { agent: "copilot", x: "83%", y: 74, angle: -8, scale: 0.87 },
] as const;

function SkillsVisual() {
  return (
    <div
      className={styles.skillsVisual}
      role="img"
      aria-label="A SKILL.md file surrounded by Claude, Grok Bot, Codex, Cursor, and GitHub Copilot."
    >
      <div className={styles.skillsAssembly} aria-hidden="true">
        <div className={styles.skillFile}>
          <IconMarkdown size={22} stroke={1.6} />
          <span>SKILL.md</span>
        </div>
        {skillAgentTiles.map(({ agent, x, y, angle, scale }, index) => (
          <span
            className={styles.skillsTile}
            key={agent}
            style={
              {
                "--tile-x": x,
                "--tile-y": `${y}%`,
                "--tile-angle": `${angle}deg`,
                "--tile-scale": scale,
                "--tile-phase": index,
              } as CSSProperties
            }
          >
            <span className={styles.agentMark} data-agent={agent} />
          </span>
        ))}
      </div>
    </div>
  );
}

function PlatformVisual() {
  return (
    <div className={styles.platformVisual} aria-hidden="true">
      <div className={styles.platformRack}>
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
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
    <>
      <DarkSection className={styles.blueprintSection} data-home-divider="">
        <RuntimeBlueprint />
      </DarkSection>
      <DarkSection className={styles.stackSection} data-home-divider="">
        <section id="zonos-stack" aria-labelledby="stack-title">
          <SectionHeading
            align="center"
            className="mx-auto max-w-[900px] [&_.eyebrow]:font-semibold"
            eyebrow="The Stack"
            title="Ship advanced agents faster"
            id="stack-title"
            description="Build your first agent in minutes. Extend it with capabilities. Deploy anywhere."
          />
          <BentoGrid className={styles.grid}>
            <BentoCard
              className={`${styles.card} ${styles.coreCard} ${styles.artworkFade} ${styles.softArtworkFade}`}
            >
              <div className={styles.copy}>
                <h3>Agents SDK</h3>
                <p>
                  Build durable, continuously running agents with modular
                  primitives in TypeScript.
                </p>
              </div>
              <CoreVisual />
            </BentoCard>
            <BentoCard className={`${styles.card} ${styles.signalsCard}`}>
              <LivewireEmitter />
              <div className={styles.copy}>
                <h3>
                  Livewire<sup>™</sup> Signals SDK
                </h3>
                <p>
                  Publish and subscribe to events across services, webhooks, and
                  peer agents using a lightweight dispatch and transport client.
                </p>
              </div>
            </BentoCard>
            <BentoCard
              className={`${styles.card} ${styles.platformCard} ${styles.artworkFade}`}
            >
              <div className={styles.copy}>
                <h3>Platform SDK</h3>
                <p>
                  Provision agents and environments, create inboxes, fund
                  wallets, enforce spend caps, and query run history via API.
                </p>
              </div>
              <PlatformVisual />
            </BentoCard>
            <BentoCard
              className={`${styles.card} ${styles.networkCard} ${styles.artworkFade}`}
            >
              <div className={styles.copy}>
                <h3>Zonos Network</h3>
                <p>
                  Sends live signals across the wire to Zonos agents, giving
                  them the context to recognize work and act.
                </p>
              </div>
              <NetworkVisual />
            </BentoCard>
          </BentoGrid>
        </section>
        <section
          className={styles.integrations}
          aria-labelledby="agent-tools-title"
        >
          <SectionHeading
            align="center"
            title="Build agents with your agents"
            id="agent-tools-title"
            description="Zonos tools were built with agents in mind. Use your coding agent to set up and run Zonos."
          />
          <div className={styles.integrationGrid}>
            <article className={styles.integration}>
              <McpVisual />
              <div className={styles.copy}>
                <h3>Hand off work through MCP</h3>
                <p>
                  Connect your agent to Zonos so it can manage resources, assign
                  tasks, and talk to other agents.
                </p>
                <button
                  className={styles.integrationCta}
                  type="button"
                  disabled
                >
                  Configure MCP <IconArrowRight aria-hidden="true" size={14} />
                </button>
              </div>
            </article>
            <article className={styles.integration}>
              <SkillsVisual />
              <div className={styles.copy}>
                <h3>Build your first Zonos agent</h3>
                <p>
                  Ask Claude, Codex, Cursor or Grok to set up Zonos and scaffold
                  an agent.
                </p>
                <button
                  className={styles.integrationCta}
                  type="button"
                  disabled
                >
                  Discover Zonos for agents{" "}
                  <IconArrowRight aria-hidden="true" size={14} />
                </button>
              </div>
            </article>
          </div>
        </section>
      </DarkSection>
    </>
  );
}
