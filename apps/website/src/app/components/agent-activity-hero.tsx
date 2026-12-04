"use client";

import "./illustrations.css";
import { GitHubDark, Linear, Slack } from "@ridemountainpig/svgl-react";
import {
  IconChartBar,
  IconCheck,
  IconDatabase,
  IconGitPullRequest,
  IconNotes,
} from "@tabler/icons-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ZonosIcon } from "@/components/icons/zonos";

const yamlSource = `agents:
  customer-champion:
    signals:
      - plain
      - github
      - linear
    attributes:
      initiative: high
      objectives:
        - Reduce friction for enterprise customers
        - Turn recurring customer requests into product improvements
  release-watcher:
    signals:
      - github
      - linear
    attributes:
      initiative: balanced
      objectives:
        - Keep release notes aligned with shipped changes
        - Flag unresolved issues before a release`;
const yamlLines = yamlSource.split("\n").map((text, index) => ({
  id: `yaml-line-${index + 1}`,
  text,
}));
const cycleMs = 54400;
const investigationSteps = [
  {
    at: 12900,
    label: "Checking sign-in activity",
    detail: "Is SSO already configured for this organization?",
    finding:
      "Acme has SSO configured, but members can still sign in with passwords.",
    source: "Product analytics",
    Icon: IconChartBar,
  },
  {
    at: 17900,
    label: "Finding related requests",
    detail:
      "Checking whether other customers have asked for the same capability.",
    finding: "9 related requests describe the same need.",
    source: "Project memory · Authentication",
    Icon: IconDatabase,
  },
  {
    at: 22900,
    label: "Reviewing account notes",
    detail: "These requests may be connected to a larger opportunity.",
    finding: "Acme Co needs mandatory SSO before rollout.",
    source: "Sales notes · Acme",
    Icon: IconNotes,
  },
  {
    at: 27900,
    label: "Recalling a related discussion",
    detail:
      "A previous discussion mentions organization-level sign-in policies.",
    finding:
      "Nico in #engineering: “Organization sign-in policies should cover this.”",
    source: "Slack · #engineering",
    Icon: Slack,
  },
  {
    at: 32900,
    label: "Reviewing sign-in policies",
    detail: "Checking where organization sign-in policies are enforced.",
    finding:
      "SSO sign-in works. The organization policy does not require it yet.",
    source: "GitHub · auth/sign-in-policy",
    Icon: GitHubDark,
  },
  {
    at: 37900,
    label: "Checking existing work",
    detail:
      "Checking whether SSO enforcement is already tracked before starting implementation.",
    finding:
      "Found ENG-104 covering SSO enforcement. Linked 9 related customer requests.",
    source: "Linear · Backlog",
    Icon: Linear,
  },
  {
    at: 42900,
    label: "Opening a draft PR",
    detail:
      "Draft PR opened behind a feature flag and linked to ENG-104. Tests passing.",
    finding: "Draft PR #145 · SSO enforcement",
    source: "GitHub",
    Icon: GitHubDark,
  },
  {
    at: 47900,
    label: "Requesting review",
    detail: "Review requested in #identity. Support reply drafted in Plain.",
    finding: "Review requested in #identity",
    source: "Slack · #identity",
    Icon: Slack,
  },
];

const heroSteps = [
  {
    label: "feat: enforce organizatio…",
    number: "#145",
    badge: "Draft",
    Icon: GitHubDark,
  },
  {
    label: "Slack • Posted in",
    channel: "#identity",
    Icon: Slack,
  },
];

export function AgentActivityHero({
  mode = "hero",
  playbackTime,
}: {
  mode?: "hero" | "detail";
  playbackTime?: number;
}) {
  const detailed = mode === "detail";
  const [elapsed, setElapsed] = useState<number | null>(0);
  const sceneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (detailed) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let current = 0;
    let target = 0;
    let yamlCurrent = 0;
    let yamlTarget = 0;
    let frame = 0;
    let previousTime = 0;
    function animate(now: number) {
      const delta = previousTime ? Math.min(now - previousTime, 50) : 16;
      previousTime = now;
      current += (target - current) * (1 - Math.exp(-delta / 240));
      yamlCurrent += (yamlTarget - yamlCurrent) * (1 - Math.exp(-delta / 100));
      if (Math.abs(target - current) < 0.001) current = target;
      if (Math.abs(yamlTarget - yamlCurrent) < 0.001) yamlCurrent = yamlTarget;
      sceneRef.current?.style.setProperty("--yaml-enter", String(yamlCurrent));
      sceneRef.current?.style.setProperty("--scene-progress", String(current));
      if (current !== target || yamlCurrent !== yamlTarget)
        frame = requestAnimationFrame(animate);
      else {
        frame = 0;
        previousTime = 0;
      }
    }
    function revealOnScroll() {
      if (motion.matches) return;
      const scene = sceneRef.current;
      const bounds = scene?.parentElement?.getBoundingClientRect();
      if (!scene || !bounds) return;
      // Begin centering only once the canvas reaches its responsive sticky inset.
      const stickyTop = Number.parseFloat(getComputedStyle(scene).top) || 0;
      const pinnedTravel = stickyTop - bounds.top;
      // Two compact stages: YAML settles, then the feed enters after a reading beat.
      yamlTarget = Math.max(0, Math.min(1, pinnedTravel / 120));
      target = Math.max(0, Math.min(1, (pinnedTravel - 220) / 240));
      if (!frame) frame = requestAnimationFrame(animate);
    }
    function updateMotion() {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      current = target = motion.matches ? 1 : 0;
      yamlCurrent = yamlTarget = motion.matches ? 1 : 0;
      sceneRef.current?.style.setProperty("--yaml-enter", String(yamlCurrent));
      sceneRef.current?.style.setProperty("--scene-progress", String(current));
      setElapsed(motion.matches ? null : 0);
    }
    updateMotion();
    window.addEventListener("scroll", revealOnScroll, { passive: true });
    window.addEventListener("resize", revealOnScroll, { passive: true });
    motion.addEventListener("change", updateMotion);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", revealOnScroll);
      window.removeEventListener("resize", revealOnScroll);
      motion.removeEventListener("change", updateMotion);
    };
  }, [detailed]);
  const time = detailed ? (playbackTime ?? cycleMs) : (elapsed ?? 29000);
  const reducedMotion = elapsed === null;
  const feedRef = useRef<HTMLDivElement>(null);
  const followFeed = useRef(true);
  const entries = detailed
    ? investigationSteps.filter((step) => time >= step.at)
    : [];
  const revealCount = entries.reduce(
    (total, step) =>
      total +
      1 +
      Number(time >= step.at + 1500) +
      Number(step.label === "Requesting review" && time >= step.at + 2800),
    0,
  );
  const feedPhase =
    time < 3800 ? 0 : time < 4300 ? 1 : time < 5800 ? 2 : time < 10900 ? 3 : 4;
  useEffect(() => {
    const feed = feedRef.current;
    if (!feed || !detailed) return;
    if (feedPhase === 0) {
      followFeed.current = true;
      feed.scrollTop = 0;
      return;
    }
    if (revealCount >= 0 && followFeed.current)
      feed.scrollTo({
        top: feed.scrollHeight,
        behavior: reducedMotion ? "instant" : "smooth",
      });
  }, [revealCount, feedPhase, reducedMotion, detailed]);
  return (
    <div className={detailed ? "w-full" : "activity-hero-scroll-track"}>
      <div
        className={`activity-hero-visual isolate ${detailed ? "activity-hero-light" : "activity-hero-compact"}`}
        ref={sceneRef}
        data-animated={!detailed && elapsed !== null}
        data-scroll-driven={!detailed}
        data-active={time >= 2000}
        role="img"
        aria-label="An Enterprise SSO request leads Zonos to connect related requests, account notes, a Slack discussion, and sign-in policies. It finds a rollout blocker and an existing backlog issue, then opens a draft PR and prepares a support reply."
      >
        {!detailed && (
          <div className="activity-hero-config-panel">
            <div className="activity-hero-file-header [font:400_11px_/_1.5_var(--font-code)]">
              <span className="activity-hero-file-tab inline-flex items-center gap-[7px] [padding:12px_4px_11px]">
                <ZonosIcon className="activity-hero-file-tab-logo" />
                zonos.yml
              </span>
            </div>
            <pre className="activity-hero-yaml [margin:0]">
              <code>
                {yamlLines.map(({ text: line, id }) => {
                  const content = line.trimStart();
                  const indent = line.length - content.length;
                  const colon = content.indexOf(":");
                  return (
                    <span
                      key={id}
                      className="activity-hero-editor-line grid"
                      data-highlight={
                        content === "initiative: high" ||
                        (content === "objectives:" && id === "yaml-line-9") ||
                        content === "- Reduce friction for enterprise customers"
                      }
                    >
                      <span
                        className="activity-hero-line-text whitespace-pre-wrap"
                        style={{ paddingLeft: `${indent}ch` }}
                      >
                        {colon >= 0 ? (
                          <>
                            <span className="activity-hero-yaml-key">
                              {content.slice(0, colon + 1)}
                            </span>
                            <span className="activity-hero-command-string">
                              {content.slice(colon + 1)}
                            </span>
                          </>
                        ) : (
                          <span className="activity-hero-command-string">
                            {content}
                          </span>
                        )}
                      </span>
                    </span>
                  );
                })}
              </code>
            </pre>
            <div className="activity-hero-editor-footer justify-between [padding:7px_14px] [font:400_9px_/_1.4_var(--font-body)]">
              <span>
                <IconCheck size={11} aria-hidden="true" /> Configuration valid
              </span>
              <span>YAML</span>
            </div>
          </div>
        )}
        <div className="activity-hero-activity z-2">
          <div className="activity-hero-activity-header flex justify-between items-center">
            <span>Activity Feed</span>
          </div>
          <div
            className="activity-hero-feed-viewport"
            ref={feedRef}
            onWheel={(event) => {
              if (event.deltaY < 0) followFeed.current = false;
            }}
            onTouchStart={() => {
              followFeed.current = false;
            }}
            onPointerDown={() => {
              followFeed.current = false;
            }}
            onScroll={(event) => {
              const feed = event.currentTarget;
              if (feed.scrollHeight - feed.scrollTop - feed.clientHeight < 20)
                followFeed.current = true;
            }}
          >
            <div className="activity-hero-timeline">
              {detailed && time < 3800 ? (
                <div className="activity-hero-empty-feed [padding:34px_0] [font:400_13px_/_1.5_var(--font-body)] text-center">
                  No activity yet
                </div>
              ) : (
                <>
                  <div className="activity-hero-signal-entry relative">
                    <div className="activity-hero-event">
                      <div className="activity-hero-event-icon grid shrink-0">
                        <Image
                          src="/brands/plain.png"
                          alt=""
                          width={22}
                          height={22}
                        />
                      </div>
                      <div className="activity-hero-event-content min-w-[0]">
                        <div className="activity-hero-signal-heading flex items-baseline flex-wrap">
                          <strong>Plain</strong>
                          <span aria-hidden="true">·</span>
                          <span>
                            {detailed ? "Signal received" : "New conversation"}
                          </span>
                        </div>
                        {detailed ? (
                          <h3>“Can we require SSO for everyone?”</h3>
                        ) : (
                          <div className="activity-hero-support-ticket [grid-column:2] flex items-center gap-[9px] min-w-[0] mt-[12px]">
                            <span
                              className="activity-hero-ticket-avatar inline-flex items-center justify-center"
                              aria-hidden="true"
                            >
                              M
                            </span>
                            <div className="activity-hero-ticket-copy min-w-[0] [flex:1]">
                              <p className="activity-hero-ticket-question">
                                Can we require SSO for everyone?
                              </p>
                              <p className="activity-hero-signal-contact">
                                <span>Acme Co</span>
                                <span className="activity-hero-enterprise-badge [padding:2px_7px] [font:500_10px_/_1.5_var(--font-body)]">
                                  Enterprise
                                </span>
                              </p>
                            </div>
                          </div>
                        )}
                        {detailed && (
                          <p className="activity-hero-signal-contact">
                            <span>Mark Johnson · Acme Co</span>
                            <span className="activity-hero-enterprise-badge [padding:2px_7px] [font:500_10px_/_1.5_var(--font-body)]">
                              Enterprise
                            </span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  {detailed && (
                    <>
                      {time >= 4300 && (
                        <div className="activity-hero-relevance [padding:16px_0_0]">
                          <div className="activity-hero-processing flex items-center gap-[9px] [font:500_14px_/_1.5_var(--font-body)]">
                            {time < 5800 ? (
                              <span
                                className="activity-hero-loading-squares inline-flex"
                                aria-hidden="true"
                              >
                                <i />
                                <i />
                                <i />
                              </span>
                            ) : (
                              <IconCheck className="activity-hero-processing-check" />
                            )}
                            Assessing the request
                          </div>
                          {time >= 5800 && (
                            <p className="activity-hero-signal-reasoning [margin:8px_0_16px] pl-[24px] [font:400_13px_/_1.6_var(--font-body)]">
                              An Enterprise customer wants to require SSO across
                              their organization. This may be blocking a wider
                              rollout.
                            </p>
                          )}
                          {time >= 10900 && (
                            <div className="activity-hero-objective-match flex items-center flex-wrap">
                              <span className="activity-hero-status-dot w-[5px] h-[5px] shrink-0" />
                              Objective matched
                              <span className="activity-hero-objective-badge leading-[1.5]">
                                Enterprise enablement
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                      {time >= 10900 && (
                        <div
                          className="activity-hero-feed-divider w-[72%] h-[1px] [margin:18px_auto_2px]"
                          aria-hidden="true"
                        />
                      )}
                      {entries.map((entry) => (
                        <div
                          className="activity-hero-feed-entry [padding:18px_0_4px_32px]"
                          key={entry.at}
                        >
                          <div className="activity-hero-entry-marker absolute top-[20px] left-0 z-1 grid place-items-center">
                            {time < entry.at + 1500 ? (
                              <span
                                className="activity-hero-loading-squares inline-flex"
                                aria-hidden="true"
                              >
                                <i />
                                <i />
                                <i />
                              </span>
                            ) : (
                              <IconCheck className="activity-hero-processing-check" />
                            )}
                          </div>
                          <div className="min-w-[0]">
                            <div className="activity-hero-processing flex items-center gap-[9px] [font:500_14px_/_1.5_var(--font-body)]">
                              {entry.label}
                            </div>
                            <p className="activity-hero-reasoning-detail [font:400_13px_/_1.55_var(--font-body)]">
                              {entry.detail}
                            </p>
                            {time >= entry.at + 1500 &&
                              (entry.label === "Opening a draft PR" ? (
                                <div className="activity-hero-result items-center [padding:12px] [grid-template-columns:34px_minmax(0,_1fr)_17px]">
                                  <div className="activity-hero-result-icon grid shrink-0">
                                    <GitHubDark />
                                  </div>
                                  <div>
                                    <strong>Require organization SSO</strong>
                                    <p>
                                      Draft PR #145 <span>·</span>
                                      <span className="activity-hero-diff-added">
                                        +86
                                      </span>
                                      <span className="activity-hero-diff-removed">
                                        −4
                                      </span>
                                    </p>
                                  </div>
                                  <IconGitPullRequest className="activity-hero-pr-icon w-[17px] h-[17px] ml-auto" />
                                  <span className="activity-hero-draft-cta inline-flex items-center gap-[14px] [padding:5px_9px] [font:500_12px_/_1.4_var(--font-body)] activity-hero-result-cta [grid-column:2_/_-1] mt-[3px]">
                                    View PR <span aria-hidden="true">↗</span>
                                  </span>
                                </div>
                              ) : (
                                <div className="activity-hero-finding flex items-start gap-[10px] [padding:10px_12px]">
                                  <span className="activity-hero-finding-glyph grid place-items-center shrink-0">
                                    <entry.Icon />
                                  </span>
                                  <div>
                                    <span className="activity-hero-finding-source [font:500_11px_/_1.4_var(--font-body)]">
                                      {entry.source}
                                    </span>
                                    <p>{entry.finding}</p>
                                  </div>
                                </div>
                              ))}
                            {entry.label === "Requesting review" &&
                              time >= entry.at + 2800 && (
                                <div className="activity-hero-draft-panel mt-[12px] overflow-hidden">
                                  <div className="activity-hero-draft-header flex items-center gap-[8px] [padding:11px_13px] [font:500_12px_/_1.5_var(--font-body)]">
                                    <Image
                                      src="/brands/plain.png"
                                      alt=""
                                      width={20}
                                      height={20}
                                    />
                                    <span>
                                      Plain{" "}
                                      <span className="activity-hero-draft-badge">
                                        Draft
                                      </span>
                                    </span>
                                    <span className="activity-hero-draft-recipient ml-auto text-[11px] font-normal">
                                      Acme
                                    </span>
                                  </div>
                                  <div className="activity-hero-draft-body [padding:13px]">
                                    <strong>Re: Requiring SSO</strong>
                                    <p>
                                      Thanks for raising this. We’re reviewing
                                      support for requiring SSO across your
                                      organization. Should any administrators
                                      retain a recovery sign-in?
                                    </p>
                                    <span className="activity-hero-draft-cta inline-flex items-center gap-[14px] [padding:5px_9px] [font:500_12px_/_1.4_var(--font-body)]">
                                      View Draft{" "}
                                      <span aria-hidden="true">↗</span>
                                    </span>
                                  </div>
                                </div>
                              )}
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                  {!detailed && (
                    <div className="activity-hero-hero-response">
                      <span className="activity-hero-response-avatar grid place-items-center">
                        <ZonosIcon />
                      </span>
                      <div className="min-w-[0]">
                        <p className="activity-hero-initial-reasoning [margin:0_0_12px] [font:400_12px_/_1.6_var(--font-body)]">
                          Acme wants to require SSO across their organization.
                          This could be an adoption blocker.
                        </p>
                        <div className="activity-hero-objective-checkpoint flex items-center flex-wrap gap-[4px]">
                          <IconCheck size={13} aria-hidden="true" />
                          <span>Objective matched ·</span>
                          <strong>Enterprise enablement</strong>
                        </div>
                        <div className="activity-hero-context-reference grid">
                          <span className="activity-hero-context-label">
                            Context found
                          </span>
                          <span className="activity-hero-context-issue flex items-center flex-wrap">
                            <Image
                              src="/brands/plain.png"
                              alt="Plain"
                              width={15}
                              height={15}
                            />
                            <span>9 related support requests</span>
                          </span>
                          <span className="activity-hero-context-issue flex items-center flex-wrap">
                            <Linear />
                            <span>
                              <span className="[font-family:var(--font-code)] text-[0.95em]">
                                ENG-104
                              </span>{" "}
                              · SSO enforcement
                            </span>
                            <span className="activity-hero-backlog-badge">
                              Backlog
                            </span>
                          </span>
                        </div>
                        <div className="activity-hero-response-message [align-items:start]">
                          <p className="activity-hero-response-conclusion">
                            Required for Acme’s rollout. Draft implementation
                            ready.
                          </p>
                        </div>
                        <div className="activity-hero-response-actions">
                          {heroSteps.map((step) => (
                            <div
                              className="activity-hero-summary-entry flex"
                              key={step.label}
                            >
                              <span className="activity-hero-finding-glyph grid place-items-center shrink-0">
                                <step.Icon />
                              </span>
                              <div className="activity-hero-summary-body min-w-[0] [flex:1]">
                                <strong
                                  className={
                                    "badge" in step
                                      ? "activity-hero-pr-title-row"
                                      : undefined
                                  }
                                >
                                  <span
                                    className={
                                      "badge" in step
                                        ? "min-w-[0] max-w-[24ch] overflow-hidden text-ellipsis"
                                        : undefined
                                    }
                                  >
                                    {step.label}
                                  </span>
                                  {"channel" in step && (
                                    <span className="activity-hero-channel-name [font-family:var(--font-code)] [font-style:normal] font-normal">
                                      {" "}
                                      {step.channel}
                                    </span>
                                  )}
                                  {"number" in step && (
                                    <span className="activity-hero-pr-number [font-family:var(--font-code)] font-normal">
                                      {" "}
                                      {step.number}
                                    </span>
                                  )}
                                  {"badge" in step && (
                                    <span className="activity-hero-draft-badge">
                                      {step.badge}
                                    </span>
                                  )}
                                </strong>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
