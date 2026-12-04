"use client";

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
import styles from "./agent-activity-hero.module.css";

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
    <div className={detailed ? styles.detailWrap : styles.scrollTrack}>
      <div
        className={`${styles.visual} ${detailed ? styles.light : styles.compact}`}
        ref={sceneRef}
        data-animated={!detailed && elapsed !== null}
        data-scroll-driven={!detailed}
        data-active={time >= 2000}
        role="img"
        aria-label="An Enterprise SSO request leads Zonos to connect related requests, account notes, a Slack discussion, and sign-in policies. It finds a rollout blocker and an existing backlog issue, then opens a draft PR and prepares a support reply."
      >
        {!detailed && (
          <div className={styles.configPanel}>
            <div className={styles.fileHeader}>
              <span className={styles.fileTab}>
                <ZonosIcon className={styles.fileTabLogo} />
                zonos.yml
              </span>
            </div>
            <pre className={styles.yaml}>
              <code>
                {yamlLines.map(({ text: line, id }) => {
                  const content = line.trimStart();
                  const indent = line.length - content.length;
                  const colon = content.indexOf(":");
                  return (
                    <span
                      key={id}
                      className={styles.editorLine}
                      data-highlight={
                        content === "initiative: high" ||
                        (content === "objectives:" && id === "yaml-line-9") ||
                        content === "- Reduce friction for enterprise customers"
                      }
                    >
                      <span
                        className={styles.lineText}
                        style={{ paddingLeft: `${indent}ch` }}
                      >
                        {colon >= 0 ? (
                          <>
                            <span className={styles.yamlKey}>
                              {content.slice(0, colon + 1)}
                            </span>
                            <span className={styles.commandString}>
                              {content.slice(colon + 1)}
                            </span>
                          </>
                        ) : (
                          <span className={styles.commandString}>
                            {content}
                          </span>
                        )}
                      </span>
                    </span>
                  );
                })}
              </code>
            </pre>
            <div className={styles.editorFooter}>
              <span>
                <IconCheck size={11} aria-hidden="true" /> Configuration valid
              </span>
              <span>YAML</span>
            </div>
          </div>
        )}
        <div className={styles.activity}>
          <div className={styles.activityHeader}>
            <span>Activity Feed</span>
          </div>
          <div
            className={styles.feedViewport}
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
            <div className={styles.timeline}>
              {detailed && time < 3800 ? (
                <div className={styles.emptyFeed}>No activity yet</div>
              ) : (
                <>
                  <div className={styles.signalEntry}>
                    <div className={styles.event}>
                      <div className={styles.eventIcon}>
                        <Image
                          src="/brands/plain.png"
                          alt=""
                          width={22}
                          height={22}
                        />
                      </div>
                      <div className={styles.eventContent}>
                        <div className={styles.signalHeading}>
                          <strong>Plain</strong>
                          <span aria-hidden="true">·</span>
                          <span>
                            {detailed ? "Signal received" : "New conversation"}
                          </span>
                        </div>
                        {detailed ? (
                          <h3>“Can we require SSO for everyone?”</h3>
                        ) : (
                          <div className={styles.supportTicket}>
                            <span
                              className={styles.ticketAvatar}
                              aria-hidden="true"
                            >
                              M
                            </span>
                            <div className={styles.ticketCopy}>
                              <p className={styles.ticketQuestion}>
                                Can we require SSO for everyone?
                              </p>
                              <p className={styles.signalContact}>
                                <span>Acme Co</span>
                                <span className={styles.enterpriseBadge}>
                                  Enterprise
                                </span>
                              </p>
                            </div>
                          </div>
                        )}
                        {detailed && (
                          <p className={styles.signalContact}>
                            <span>Mark Johnson · Acme Co</span>
                            <span className={styles.enterpriseBadge}>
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
                        <div className={styles.relevance}>
                          <div className={styles.processing}>
                            {time < 5800 ? (
                              <span
                                className={styles.loadingSquares}
                                aria-hidden="true"
                              >
                                <i />
                                <i />
                                <i />
                              </span>
                            ) : (
                              <IconCheck className={styles.processingCheck} />
                            )}
                            Assessing the request
                          </div>
                          {time >= 5800 && (
                            <p className={styles.signalReasoning}>
                              An Enterprise customer wants to require SSO across
                              their organization. This may be blocking a wider
                              rollout.
                            </p>
                          )}
                          {time >= 10900 && (
                            <div className={styles.objectiveMatch}>
                              <span className={styles.statusDot} />
                              Objective matched
                              <span className={styles.objectiveBadge}>
                                Enterprise enablement
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                      {time >= 10900 && (
                        <div
                          className={styles.feedDivider}
                          aria-hidden="true"
                        />
                      )}
                      {entries.map((entry) => (
                        <div className={styles.feedEntry} key={entry.at}>
                          <div className={styles.entryMarker}>
                            {time < entry.at + 1500 ? (
                              <span
                                className={styles.loadingSquares}
                                aria-hidden="true"
                              >
                                <i />
                                <i />
                                <i />
                              </span>
                            ) : (
                              <IconCheck className={styles.processingCheck} />
                            )}
                          </div>
                          <div className={styles.entryBody}>
                            <div className={styles.processing}>
                              {entry.label}
                            </div>
                            <p className={styles.reasoningDetail}>
                              {entry.detail}
                            </p>
                            {time >= entry.at + 1500 &&
                              (entry.label === "Opening a draft PR" ? (
                                <div className={styles.result}>
                                  <div className={styles.resultIcon}>
                                    <GitHubDark />
                                  </div>
                                  <div>
                                    <strong>Require organization SSO</strong>
                                    <p>
                                      Draft PR #145 <span>·</span>
                                      <span className={styles.diffAdded}>
                                        +86
                                      </span>
                                      <span className={styles.diffRemoved}>
                                        −4
                                      </span>
                                    </p>
                                  </div>
                                  <IconGitPullRequest
                                    className={styles.prIcon}
                                  />
                                  <span
                                    className={`${styles.draftCta} ${styles.resultCta}`}
                                  >
                                    View PR <span aria-hidden="true">↗</span>
                                  </span>
                                </div>
                              ) : (
                                <div className={styles.finding}>
                                  <span className={styles.findingGlyph}>
                                    <entry.Icon />
                                  </span>
                                  <div>
                                    <span className={styles.findingSource}>
                                      {entry.source}
                                    </span>
                                    <p>{entry.finding}</p>
                                  </div>
                                </div>
                              ))}
                            {entry.label === "Requesting review" &&
                              time >= entry.at + 2800 && (
                                <div className={styles.draftPanel}>
                                  <div className={styles.draftHeader}>
                                    <Image
                                      src="/brands/plain.png"
                                      alt=""
                                      width={20}
                                      height={20}
                                    />
                                    <span>
                                      Plain{" "}
                                      <span className={styles.draftBadge}>
                                        Draft
                                      </span>
                                    </span>
                                    <span className={styles.draftRecipient}>
                                      Acme
                                    </span>
                                  </div>
                                  <div className={styles.draftBody}>
                                    <strong>Re: Requiring SSO</strong>
                                    <p>
                                      Thanks for raising this. We’re reviewing
                                      support for requiring SSO across your
                                      organization. Should any administrators
                                      retain a recovery sign-in?
                                    </p>
                                    <span className={styles.draftCta}>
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
                    <div className={styles.heroResponse}>
                      <span className={styles.responseAvatar}>
                        <ZonosIcon />
                      </span>
                      <div className={styles.responseContent}>
                        <p className={styles.initialReasoning}>
                          Acme wants to require SSO across their organization.
                          This could be an adoption blocker.
                        </p>
                        <div className={styles.objectiveCheckpoint}>
                          <IconCheck size={13} aria-hidden="true" />
                          <span>Objective matched ·</span>
                          <strong>Enterprise enablement</strong>
                        </div>
                        <div className={styles.contextReference}>
                          <span className={styles.contextLabel}>
                            Context found
                          </span>
                          <span className={styles.contextIssue}>
                            <Image
                              src="/brands/plain.png"
                              alt="Plain"
                              width={15}
                              height={15}
                            />
                            <span>9 related support requests</span>
                          </span>
                          <span className={styles.contextIssue}>
                            <Linear />
                            <span>
                              <span className={styles.issueIdentifier}>
                                ENG-104
                              </span>{" "}
                              · SSO enforcement
                            </span>
                            <span className={styles.backlogBadge}>Backlog</span>
                          </span>
                        </div>
                        <div className={styles.responseMessage}>
                          <p className={styles.responseConclusion}>
                            Required for Acme’s rollout. Draft implementation
                            ready.
                          </p>
                        </div>
                        <div className={styles.responseActions}>
                          {heroSteps.map((step) => (
                            <div
                              className={styles.summaryEntry}
                              key={step.label}
                            >
                              <span className={styles.findingGlyph}>
                                <step.Icon />
                              </span>
                              <div className={styles.summaryBody}>
                                <strong
                                  className={
                                    "badge" in step
                                      ? styles.prTitleRow
                                      : undefined
                                  }
                                >
                                  <span
                                    className={
                                      "badge" in step
                                        ? styles.prTitleText
                                        : undefined
                                    }
                                  >
                                    {step.label}
                                  </span>
                                  {"channel" in step && (
                                    <span className={styles.channelName}>
                                      {" "}
                                      {step.channel}
                                    </span>
                                  )}
                                  {"number" in step && (
                                    <span className={styles.prNumber}>
                                      {" "}
                                      {step.number}
                                    </span>
                                  )}
                                  {"badge" in step && (
                                    <span className={styles.draftBadge}>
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
