"use client";

import "./illustrations.css";
import {
  GitHubDark,
  Linear,
  Sentry,
  Slack,
  Stripe,
} from "@ridemountainpig/svgl-react";
import {
  IconArrowUpRight,
  IconCheck,
  IconDots,
  IconGitPullRequest,
} from "@tabler/icons-react";
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { SidebarIcon } from "@/components/icons/sidebar";
import { ZonosIcon } from "@/components/icons/zonos";

const firstStage = -2;
const listeningDuration = 3000;
const arrivalDuration = 2600;
const introDuration = listeningDuration + arrivalDuration;
const terminalScenePause = 275;
const stages = [
  0,
  listeningDuration,
  ...[
    0, 2400, 5100, 8100, 11900, 14800, 18600, 22800, 26300, 29000, 32200, 36500,
    40500, 45900, 48500,
  ].map(
    (at, index) =>
      at +
      introDuration +
      Math.min(Math.max(index - 1, 0), 12) * terminalScenePause,
  ),
];
// Preserve the slower terminal pacing after the listening and arrival scenes.
const cycleLength = 54300 + introDuration + 12 * terminalScenePause;
const finalStage = stages.length + firstStage - 1;
type Brand = "github" | "linear" | "sentry" | "slack" | "stripe" | "zonos";
type App = Brand | "git" | "bash";

function Mark({ app }: { app: Brand }) {
  const Icon = {
    github: GitHubDark,
    linear: Linear,
    sentry: Sentry,
    slack: Slack,
    stripe: Stripe,
    zonos: ZonosIcon,
  }[app];
  return (
    <span className="nervous-system-mark grid place-items-center w-[29px] h-[29px] shrink-0 rounded-[7px]" data-app={app}>
      <Icon />
    </span>
  );
}

type TerminalEntry = {
  id: string;
  stage: number;
  app?: App;
  label: string;
  detail?: string;
  result?: string;
  diff?: boolean;
  delay?: number;
};

const terminalEntries: TerminalEntry[] = [
  {
    id: "listen",
    stage: -2,
    label: "zonos listen",
    detail: "Waiting for signals...",
  },
  { id: "received", stage: 0, label: "Signal received: Sentry · PLATFORM-42" },
  {
    id: "assess",
    stage: 1,
    label: "Thinking",
    detail: "A few failed retries, not an outage. Is checkout affected?",
  },
  {
    id: "objective",
    stage: 2,
    label: "Objective matched: checkout reliability",
    detail: "Worth investigating. Check customer impact first.",
  },
  {
    id: "payments",
    stage: 3,
    app: "stripe",
    label: "Stripe: checking affected payments",
    result: "3 customers share the same retry failure.",
  },
  {
    id: "pattern",
    stage: 4,
    label: "Thinking",
    detail: "Same failure, multiple customers. Look for a prior fix.",
  },
  {
    id: "issue",
    stage: 5,
    app: "linear",
    label: "Linear: reading ENG-42",
    result: "Previous fix preserved the retry policy between attempts.",
  },
  {
    id: "history",
    stage: 6,
    app: "github",
    label: "GitHub: reading commit history",
    detail: "Compare the prior fix with src/checkout/retry.ts",
    result: "Yesterday’s change removed that policy.",
  },
  {
    id: "conclusion",
    stage: 7,
    label: "Research complete",
    detail:
      "Customer impact + prior fix + recent change point to one regression.",
    result: "Proactive mode: High. Prepare a focused fix.",
  },
  { id: "sandbox", stage: 8, label: "Initializing sandbox" },
  {
    id: "clone",
    stage: 9,
    app: "git",
    label: "Git: cloning zonos/platform",
    detail: "git clone git@github.com:zonos/platform.git",
    result: "Workspace ready.",
  },
  {
    id: "search",
    stage: 10,
    app: "bash",
    label: "Bash: finding retry handling",
    detail: 'rg "retryPolicy" src/checkout',
    result: "src/checkout/retry.ts:42",
  },
  {
    id: "write",
    stage: 10,
    app: "bash",
    label: "Writing src/checkout/retry.ts",
    delay: 1200,
  },
  {
    id: "diff",
    stage: 11,
    app: "bash",
    label: "Verifying the fix",
    diff: true,
    result: "bun test checkout/retry.test.ts · 4 passed",
  },
  {
    id: "commit",
    stage: 12,
    app: "git",
    label: "Git: committing the fix",
    detail: 'git commit -m "Restore retry policy"',
  },
  {
    id: "push",
    stage: 12,
    app: "git",
    label: "Git: pushing the branch",
    detail: "git push -u origin fix/checkout-retry",
    delay: 1300,
  },
  {
    id: "pull",
    stage: 12,
    app: "github",
    label: "Opening a draft pull request",
    delay: 2600,
  },
];

function integrationForStage(stage: number, age: number): Brand | undefined {
  if (stage === 3) return "stripe";
  if (stage === 5) return "linear";
  if (stage === 6) return "github";
  if (stage === 12 && age >= 2600) return "github";
}

function TerminalJourney({
  stage,
  integration,
  received,
}: {
  stage: number;
  integration?: Brand;
  received: boolean;
}) {
  const outputRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const output = outputRef.current;
    const shell = shellRef.current;
    if (!output || !shell) return;
    const currentRows = Array.from(
      output.querySelectorAll<HTMLElement>('[data-current="true"]'),
    );
    const activeRow =
      currentRows.find((row) => row.dataset.entryApp === integration) ??
      currentRows[0];
    const placeTile = () => {
      const tile = shell.querySelector<HTMLElement>("[data-integration-tile]");
      const line = activeRow?.querySelector<HTMLElement>("[data-entry-line]");
      if (!tile || !line) return;
      const outputY =
        output.getBoundingClientRect().top - shell.getBoundingClientRect().top;
      const lineY =
        line.offsetParent === activeRow
          ? activeRow.offsetTop + line.offsetTop
          : line.offsetTop;
      const center = outputY + lineY - output.scrollTop + line.offsetHeight / 2;
      const half = tile.offsetHeight / 2;
      const clampedCenter = Math.max(
        outputY + half,
        Math.min(outputY + output.clientHeight - half, center),
      );
      shell.style.setProperty("--integration-y", `${clampedCenter - half}px`);
    };
    const focusOutput = () => {
      if (stage <= 0) {
        output.style.removeProperty("--focus-height");
        output.style.removeProperty("--tail-space");
        output.scrollTop = received ? output.scrollHeight : 0;
      } else if (activeRow) {
        const padding = getComputedStyle(output);
        const top = Number.parseFloat(padding.paddingTop);
        const bottom = Number.parseFloat(padding.paddingBottom);
        const lastRow = currentRows[currentRows.length - 1];
        const contentHeight =
          lastRow.offsetTop + lastRow.offsetHeight - activeRow.offsetTop;
        const height = Math.min(
          stage === 11 ? 190 : 170,
          Math.max(100, contentHeight + top + bottom + 12),
        );
        output.style.setProperty("--focus-height", `${height}px`);
        output.style.setProperty("--tail-space", `${output.clientHeight}px`);
        output.scrollTop = Math.max(0, activeRow.offsetTop - top);
      }
      placeTile();
    };
    focusOutput();
    const observer = new ResizeObserver(focusOutput);
    observer.observe(output);
    observer.observe(shell);
    for (const row of currentRows) observer.observe(row);
    output.addEventListener("scroll", placeTile);
    return () => {
      observer.disconnect();
      output.removeEventListener("scroll", placeTile);
    };
  }, [stage, received, integration]);
  const phase =
    stage <= 0
      ? received
        ? "Signal received"
        : "Observing"
      : stage < 3
        ? "Assessing"
        : stage < 7
          ? "Investigating"
          : stage === 7
            ? "Context connected"
            : "Taking action";
  return (
    <div
      className="nervous-system-terminal-shell relative isolate"
      ref={shellRef}
      data-integration-side={
        integration === "stripe" ? "left" : integration ? "right" : undefined
      }
    >
      {integration && (
        <div
          key={`${stage}-${integration}`}
          className="nervous-system-integration absolute z-[3] left-[-19px] w-[42px] h-[42px]"
          data-integration-tile
          data-app={integration}
          data-side={integration === "stripe" ? "left" : "right"}
        >
          <span className="nervous-system-integration-halo absolute inset-[-3px] rounded-[15px] opacity-0" />
          <span className="nervous-system-data-pulse absolute z-[1] left-[19px] top-[19px] w-[4px] h-[4px] rounded-full opacity-0" />
          <Mark app={integration} />
        </div>
      )}
      <div className="nervous-system-terminal overflow-hidden rounded-[13px]">
        <div className="nervous-system-terminal-bar flex items-center gap-[8px] py-[12px] px-[16px] text-[length:var(--type-code)]">
          <span className="nervous-system-terminal-prompt text-[color:var(--ui-accent)] text-[length:var(--type-code)] font-medium shrink-0">&gt;</span>
          <strong>zonos</strong>
          <span className="nervous-system-terminal-phase flex items-center gap-[6px] ml-auto text-[color:var(--ui-muted)] text-[length:var(--type-meta)]">
            <i />
            {phase}
          </span>
        </div>
        <div
          className="nervous-system-terminal-output relative max-h-[170px] min-h-[110px] overflow-hidden py-[15px] px-[16px]"
          ref={outputRef}
          data-diff={stage === 11}
        >
          {terminalEntries
            .filter(
              (entry) =>
                entry.stage <= stage && (entry.id !== "received" || received),
            )
            .map((entry) => {
              const current =
                entry.stage === stage || (entry.id === "listen" && stage < 0);
              return (
                <div
                  key={entry.id}
                  className="nervous-system-entry [padding:0_0_15px] text-[length:var(--type-code)] leading-[1.65]"
                  data-current={current}
                  data-entry-app={entry.app}
                  style={
                    {
                      "--entry-delay": `${(entry.delay ?? 0) + (current && (stage === 3 || stage === 5 || entry.id === "pull") ? 750 : 0)}ms`,
                    } as CSSProperties
                  }
                >
                  <div className="nervous-system-entry-line flex items-start gap-[8px]" data-entry-line>
                    <span className="nervous-system-terminal-prompt text-[color:var(--ui-accent)] text-[length:var(--type-code)] font-medium shrink-0">&gt;</span>
                    <span className="nervous-system-entry-label min-w-0 flex-1 text-[color:var(--ui-foreground)]">
                      {entry.label}
                      {current && entry.label === "Thinking" && (
                        <span className="nervous-system-thinking-dots">
                          <i>.</i>
                          <i>.</i>
                          <i>.</i>
                        </span>
                      )}
                    </span>
                    {entry.id === "listen" ? null : current &&
                      entry.id !== "received" ? (
                      <span className="nervous-system-entry-status grid place-items-center [margin:3px_0_0_auto] min-w-[25px] h-[16px] text-[length:var(--type-meta)] text-[color:var(--ui-accent)] shrink-0">
                        <span className="nervous-system-pending opacity-0" />
                        <span className="nervous-system-done opacity-100">done</span>
                      </span>
                    ) : (
                      <span className="nervous-system-completed mt-[3px] min-w-[25px] text-center text-[length:var(--type-meta)] text-[color:var(--ui-muted)] shrink-0">done</span>
                    )}
                  </div>
                  {entry.detail && (
                    <div className="nervous-system-entry-detail [margin:3px_22px_0_25px] text-[color:var(--ui-muted)]">{entry.detail}</div>
                  )}
                  {entry.diff && (
                    <div className="nervous-system-terminal-diff grid gap-[1px] [margin:9px_0_0_25px] overflow-hidden rounded-[5px]">
                      <code className="nervous-system-removed text-[color:var(--hero-ui-error)]">
                        − return retry(payment);
                      </code>
                      <code className="nervous-system-added text-[color:var(--hero-ui-success)]">
                        + const policy = payment.retryPolicy;
                      </code>
                      <code className="nervous-system-added text-[color:var(--hero-ui-success)]">
                        + return retry(payment, policy);
                      </code>
                    </div>
                  )}
                  {entry.result && (
                    <div className="nervous-system-entry-result [margin:5px_20px_0_25px] text-[color:var(--hero-ui-success)]">{entry.result}</div>
                  )}
                </div>
              );
            })}
          <span className="nervous-system-cursor block w-[6px] h-[12px] ml-[25px]" />
          <div className="nervous-system-tail-space" />
        </div>
      </div>
    </div>
  );
}

function PullRequest({ compact = false }: { compact?: boolean }) {
  return (
    <div className="nervous-system-pr m-auto p-[18px] rounded-[14px]" data-compact={compact}>
      <div className="nervous-system-pr-heading flex items-center gap-[8px] text-[length:var(--type-meta)] text-[color:var(--ui-muted)]">
        <Mark app="github" />
        <span>zonos / platform</span>
        <span className="nervous-system-draft ml-auto py-[3px] px-[6px] text-[length:var(--type-meta)] rounded-[99px]">Draft</span>
      </div>
      <div className="nervous-system-pr-title flex items-center gap-[8px] mt-[15px]">
        <IconGitPullRequest />
        <strong>Restore checkout retry policy</strong>
      </div>
      <div className="nervous-system-pr-meta flex gap-[8px] items-center flex-wrap [margin:9px_0_0_25px] text-[length:var(--type-meta)] text-[color:var(--ui-muted)]">
        <span>#128</span>
        <span className="text-[color:var(--hero-ui-success)]">+12</span>
        <span className="text-[color:var(--hero-ui-error)]">−3</span>
        <span>
          <IconCheck /> Tests passed
        </span>
      </div>
      {!compact && (
        <div className="nervous-system-pr-foot flex gap-[7px] items-center mt-[15px] pt-[12px] text-[length:var(--type-meta)] text-[color:var(--ui-muted)]">
          <Mark app="zonos" />
          <span>Opened by Zonos</span>
          <IconArrowUpRight />
        </div>
      )}
    </div>
  );
}

function SentryIssue() {
  return (
    <div className="nervous-system-signal m-auto p-[14px] rounded-[12px]">
      <div className="nervous-system-signal-heading flex items-center gap-[9px]">
        <Mark app="sentry" />
        <strong>Sentry</strong>
        <span>production</span>
      </div>
      <div className="grid grid-cols-[5px_minmax(0,_1fr)] gap-[8px] mt-[10px]">
        <span className="nervous-system-issue-dot w-[5px] h-[5px] mt-[7px] rounded-full" />
        <div>
          <h3>Error</h3>
          <p className="nervous-system-signal-message [margin:4px_0_6px] pl-[7px] text-[color:var(--ui-foreground)] text-[length:var(--type-body)] leading-[1.5]">
            Checkout retry policy is missing
          </p>
          <div className="nervous-system-signal-meta flex items-center flex-wrap text-[length:var(--type-meta)] text-[color:var(--ui-muted)]">
            <span>PLATFORM-42</span>
            <span className="text-[color:var(--hero-ui-error)]">Unhandled</span>
            <code>POST /checkout</code>
            <span>3 events</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkflowFrame({
  stage,
  integration,
  received,
}: {
  stage: number;
  integration?: Brand;
  received: boolean;
}) {
  if (stage < 13)
    return (
      <div
        className="nervous-system-workflow relative flex flex-col justify-center w-full min-h-[365px]"
        data-intro={stage <= 0}
        data-listening={stage === -2}
        data-received={stage === 0 && received}
      >
        <div
          className="nervous-system-trigger-slot absolute z-[2] top-0 left-0 right-0 opacity-0"
          data-visible={stage >= -1 && stage <= 0}
        >
          <SentryIssue />
          <div className="nervous-system-signal-conduit relative h-[36px] w-[4px] mx-auto my-0" data-pulsing={stage === 0}>
            <span />
          </div>
        </div>
        <TerminalJourney
          stage={stage}
          integration={integration}
          received={received}
        />
      </div>
    );
  if (stage === 13) return <PullRequest />;
  return (
    <div className="nervous-system-slack rounded-[15px] overflow-hidden">
      <div className="nervous-system-slack-bar flex items-center gap-[8px] py-[11px] px-[16px]">
        <Mark app="slack" />
        <strong># engineering</strong>
        <span>
          <IconDots />
          <SidebarIcon />
        </span>
      </div>
      <div className="nervous-system-slack-message flex items-start gap-[10px] p-[18px]">
        <Mark app="zonos" />
        <div>
          <div className="nervous-system-slack-sender flex gap-[6px] items-center min-h-[21px]">
            <strong>Zonos</strong>
            <span>APP</span>
            <time>just now</time>
          </div>
          <p>
            I traced the checkout failures to a retry regression and opened a
            draft fix with test coverage. Ready for your review.
          </p>
          <PullRequest compact />
          <span className="nervous-system-review inline-flex items-center gap-[5px] py-[6px] px-[9px] rounded-[5px] text-[color:var(--ui-accent)] text-[length:var(--type-meta)] font-medium">
            View draft PR <IconArrowUpRight />
          </span>
        </div>
      </div>
    </div>
  );
}

/** One scene at a time; static and reduced-motion views show the final Slack delivery. */
export function NervousSystemHero() {
  const sceneRef = useRef<HTMLElement>(null);
  const [frame, setFrame] = useState<{
    stage: number;
    animated: boolean;
    integration?: Brand;
    received: boolean;
  }>({ stage: finalStage, animated: false, received: true });
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let raf = 0;
    let elapsed = 0;
    let previous = 0;
    let lastFrame = "";
    const render = (now: number) => {
      if (previous && !document.hidden)
        elapsed += Math.min(now - previous, 100);
      previous = now;
      const progress = elapsed % cycleLength;
      const stage =
        stages.filter((at) => progress >= at).length + firstStage - 1;
      const age = progress - stages[stage - firstStage];
      const integration = integrationForStage(stage, age);
      const received = stage > 0 || (stage === 0 && age >= 1100);
      const frameKey = `${stage}-${integration ?? ""}-${received}`;
      if (frameKey !== lastFrame) {
        lastFrame = frameKey;
        setFrame({ stage, animated: true, integration, received });
      }
      raf = requestAnimationFrame(render);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      previous = 0;
      if (preference.matches)
        setFrame({ stage: finalStage, animated: false, received: true });
      else if (visible && !document.hidden) {
        lastFrame = "";
        raf = requestAnimationFrame(render);
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    if (sceneRef.current) observer.observe(sceneRef.current);
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <figure
      ref={sceneRef}
      className="nervous-system-scene relative grid place-items-center min-h-[405px] [margin:28px_auto_20px] py-[24px] px-[5%] isolate text-left pointer-events-none scheme-dark"
      data-stage={frame.stage}
      data-motion={frame.animated}
      role="img"
      aria-label="An illustrative Zonos workflow: zonos listen observes new activity. A Sentry issue arrives and sends a signal into the terminal, which logs its receipt. Zonos considers the team’s reliability objective, investigates Stripe payments, a previous Linear issue, and Git history. It initializes a sandbox, clones the repository, finds and fixes the regression, checks the diff and tests, commits and pushes a branch, opens a draft pull request, and notifies the team in Slack."
    >
      <div className="nervous-system-aura absolute -z-[1]" aria-hidden="true" />
      <div
        key={frame.stage < 13 ? "terminal" : frame.stage}
        className="nervous-system-frame w-full max-w-[530px]"
        aria-hidden="true"
      >
        <WorkflowFrame
          stage={frame.stage}
          integration={frame.integration}
          received={frame.received}
        />
      </div>
    </figure>
  );
}
