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
  IconCloud,
  IconCode,
  IconDeviceLaptop,
  IconServer,
  IconMarkdown,
  IconTerminal2,
  IconWebhook,
} from "@tabler/icons-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { DarkSection } from "@/components/dark-section";
import { ZonosIcon } from "@/components/icons/zonos";
import { BentoCard, BentoGrid } from "@/components/ui/bento";
import { AgentsSdkExample } from "./agents-sdk-example";
import { SectionHeading } from "./section-heading";

const stackCopyClass = [
  "relative z-[1] px-[var(--card-padding)] pb-[var(--card-padding)] first:pt-[var(--card-padding)] first:pb-0",
  "[&>h3]:m-0 [&>h3]:text-[19px]/[1.3] [&>h3]:font-semibold [&>h3]:tracking-[-0.45px] [&>h3]:text-[#f1f2f3]",
  "[&>p]:mx-0 [&>p]:mt-[11px] [&>p]:mb-0 [&>p]:max-w-[390px] [&>p]:text-[14px]/[1.65] [&>p]:font-[450] [&>p]:text-[#afb4bb]",
  "[@media(max-width:640px)]:[&>h3]:text-[18px] [@media(max-width:640px)]:[&>p]:mt-[9px]",
].join(" ");
const stackCardClass =
  "stack-card isolate flex min-h-[370px] flex-col p-0 [@media(min-width:641px)_and_(max-width:950px)]:[grid-column:span_6] [@media(max-width:640px)]:min-h-0 [@media(max-width:640px)]:rounded-[17px] [@media(max-width:640px)]:[grid-column:1]";
const integrationCopyClass = `${stackCopyClass} flex flex-1 flex-col items-start [&>p]:flex-1`;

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
      className="stack-signals-visual relative grid min-w-0 flex-1 place-items-center"
      role="img"
      aria-label="Livewire surrounded by Linear, Slack, Sentry, GitHub, Plain, Resend, Gmail, and Vercel."
    >
      <div className="stack-honeycomb" aria-hidden="true">
        {signalCells.map(({ column, row, Icon, name }) => (
          <span
            className="stack-hex"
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
      className="stack-protocol-visual relative grid min-w-0 flex-1 place-items-center"
      data-source="livewire"
      role="img"
      aria-label="Webhooks, code, and terminals send signals into Zonos through Livewire."
    >
      <div className="stack-link-track" aria-hidden="true">
        <div className="stack-agent-fan">
          {livewireSourceTiles.map(({ id, Icon }) => (
            <span className="stack-agent-tile" data-input={id} key={id}>
              <Icon size={24} stroke={1.75} />
            </span>
          ))}
        </div>
        <span className="stack-link-port">
          <ZonosIcon />
        </span>
        <div className="stack-link-rail">
          <span className="stack-link-pulse" />
        </div>
      </div>
    </div>
  );
}

function McpVisual() {
  return (
    <div
      className="stack-mcp-visual relative grid min-w-0 flex-1 place-items-center"
      role="img"
      aria-label="Model Context Protocol and Zonos logos on two overlapping tiles."
    >
      <div className="stack-mcp-pair" aria-hidden="true">
        <span className="stack-mcp-tile">
          <ModelContextProtocolDark />
        </span>
        <span className="stack-mcp-tile">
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
      className="stack-skills-visual relative grid min-w-0 flex-1 place-items-center"
      role="img"
      aria-label="A SKILL.md file surrounded by Claude, Grok Bot, Codex, Cursor, and GitHub Copilot."
    >
      <div className="stack-skills-assembly" aria-hidden="true">
        <div className="stack-skill-file">
          <IconMarkdown size={22} stroke={1.6} />
          <span>SKILL.md</span>
        </div>
        {skillAgentTiles.map(({ agent, x, y, angle, scale }, index) => (
          <span
            className="stack-skills-tile"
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
            <span className="stack-agent-mark" data-agent={agent} />
          </span>
        ))}
      </div>
    </div>
  );
}

function PlatformVisual() {
  return (
    <div className="stack-platform-visual relative grid min-w-0 flex-1 place-items-center" aria-hidden="true">
      <div className="stack-platform-rack">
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

const networkRoutes = [
  "M103 120H161Q167 120 172 115L207 80Q211 76 218 76H257",
  "M103 128H162Q169 128 175 134L205 154Q210 159 219 159H336",
  "M257 76H321Q328 76 334 82L349 97Q354 102 362 102H485",
  "M336 159H395Q402 159 408 153L455 116Q461 110 468 110H485",
];

const networkPeers = [
  { x: 103, y: 124, angle: -7, Icon: IconTerminal2 },
  { x: 257, y: 76, angle: 4, Icon: IconCloud },
  { x: 336, y: 159, angle: -4, Icon: IconDeviceLaptop },
  { x: 485, y: 106, angle: 7, Icon: IconServer },
];

function NetworkVisual() {
  return (
    <div
      className="stack-network-visual relative grid min-w-0 flex-1 place-items-center"
      role="img"
      aria-label="The Zonos Network distributes signals to agents across the network."
    >
      <div className="stack-network-field" aria-hidden="true">
        <div className="stack-network-light" />
        <svg
          className="stack-network-peers"
          viewBox="88 31 312 169"
          preserveAspectRatio="xMinYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id="network-peer-face" x1="0" y1="0" x2="0.8" y2="1" gradientUnits="objectBoundingBox">
              <stop stopColor="#666d6b" />
              <stop offset=".23" stopColor="#454b49" />
              <stop offset=".62" stopColor="#313636" />
              <stop offset="1" stopColor="#222728" />
            </linearGradient>
            <linearGradient id="network-peer-edge" x2=".55" y2="1">
              <stop stopColor="#959d9a" />
              <stop offset=".48" stopColor="#555c5a" />
              <stop offset="1" stopColor="#303534" />
            </linearGradient>
          </defs>
          {networkRoutes.map((d, index) => (
            <g key={d} strokeLinecap="round">
              <path d={d} stroke="#161b1a" strokeWidth="2" />
              <path d={d} stroke="#66716a" strokeWidth=".8" />
              <path
                d={d}
                pathLength="100"
                className="stack-network-packet"
                style={{ animationDelay: `-${[1.1, 4.4, 5.7, 2.9][index]}s` }}
              />
            </g>
          ))}
          {networkPeers.map(({ x, y, angle, Icon }) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${angle}) scale(.85)`}>
              <g className="stack-peer-module">
                <rect x="-32" y="-24" width="64" height="51" rx="10" fill="#1b201f" stroke="#343b38" />
                <rect x="-32" y="-28" width="64" height="51" rx="10" fill="url(#network-peer-face)" stroke="url(#network-peer-edge)" />
                <Icon x="-19" y="-18" width="23" height="23" stroke={1.65} color="#c2e0d5" />
                <path d="M-19 11H-3 M1 11H5" stroke="#747c77" strokeOpacity=".55" strokeWidth="2" />
                <circle cx="17" cy="-7" r="2" fill="#a2e8cf" className="stack-network-pulse" />
              </g>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function ZonosStack() {
  return (
    <DarkSection className="stack-section" data-home-divider="">
      <section id="zonos-stack" aria-labelledby="stack-title">
        <SectionHeading
          align="center"
          className="mx-auto max-w-[900px] [&_.eyebrow]:font-semibold"
          eyebrow="The Stack"
          title="Build with Zonos"
          id="stack-title"
          description="SDKs for writing and running agents, and a network for connecting them."
        />
        <BentoGrid className="stack-grid mt-[54px] grid-cols-12 gap-[18px] [@media(max-width:640px)]:mt-9 [@media(max-width:640px)]:gap-[14px] [@media(max-width:640px)]:[grid-template-columns:1fr]">
          <BentoCard
            className={`${stackCardClass} stack-core-card col-span-7 stack-artwork-fade stack-soft-artwork-fade`}
          >
            <div className={stackCopyClass}>
              <h3>Agents SDK</h3>
              <p>
                Build long-running agents in TypeScript and extend what they
                can do as your needs evolve.
              </p>
            </div>
            <AgentsSdkExample />
          </BentoCard>
          <BentoCard className={`${stackCardClass} col-span-5`}>
            <LivewireEmitter />
            <div className={stackCopyClass}>
              <h3>
                Livewire<sup className="ml-[2px] text-[0.55em] font-medium">™</sup> Signals SDK
              </h3>
              <p>
                Publish and subscribe to events across services, webhooks, and
                peer agents using a lightweight dispatch and transport client.
              </p>
            </div>
          </BentoCard>
          <BentoCard
            className={`${stackCardClass} stack-platform-card col-span-5 stack-artwork-fade`}
          >
            <div className={stackCopyClass}>
              <h3>Platform SDK</h3>
              <p>
                Provision agents and environments, create inboxes, fund wallets,
                enforce spend caps, and query run history via API.
              </p>
            </div>
            <PlatformVisual />
          </BentoCard>
          <BentoCard
            className={`${stackCardClass} col-span-7 stack-artwork-fade`}
          >
            <div className={stackCopyClass}>
              <h3>Zonos Network</h3>
              <p>
                Connects hosted agents across environments so they can discover
                peers, delegate tasks, and share context in real time.
              </p>
            </div>
            <NetworkVisual />
          </BentoCard>
        </BentoGrid>
      </section>
      <section
        className="mt-[clamp(96px,9vw,120px)] pt-[clamp(36px,5vw,64px)]"
        aria-labelledby="agent-tools-title"
      >
        <SectionHeading
          align="center"
          title="Zonos for coding agents"
          id="agent-tools-title"
          description="Develop, run, and manage Zonos agents from your coding environment."
        />
        <div className="mx-auto mt-[clamp(24px,4vw,44px)] grid max-w-[980px] grid-cols-2 gap-[clamp(28px,5vw,64px)] [@media(max-width:640px)]:grid-cols-1">
          <article className="stack-integration flex min-w-0 flex-col">
            <McpVisual />
            <div className={integrationCopyClass}>
              <h3>Talk to agents. Manage resources</h3>
              <p>
                Connect your coding agent to Zonos over MCP to message running
                agents, assign work, and manage resources.
              </p>
              <button className="mt-4 inline-flex items-center gap-[7px] border-0 bg-none p-0 text-[14px] font-semibold text-[#c3c9cd]" type="button" disabled>
                Configure MCP <IconArrowRight aria-hidden="true" size={14} />
              </button>
            </div>
          </article>
          <article className="stack-integration flex min-w-0 flex-col">
            <SkillsVisual />
            <div className={integrationCopyClass}>
              <h3>Teach your coding agent to use Zonos</h3>
              <p>
                Official skills and plugins for working across the Zonos platform.
              </p>
              <button className="mt-4 inline-flex items-center gap-[7px] border-0 bg-none p-0 text-[14px] font-semibold text-[#c3c9cd]" type="button" disabled>
                Discover Zonos for agents{" "}
                <IconArrowRight aria-hidden="true" size={14} />
              </button>
            </div>
          </article>
        </div>
      </section>
    </DarkSection>
  );
}
