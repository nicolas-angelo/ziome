"use client";

import { GitHubDark, ResendDark, Slack } from "@ridemountainpig/svgl-react";
import {
  IconActivityHeartbeat,
  IconArrowUpRight,
  IconCheck,
  IconChevronRight,
  IconDots,
  IconServer2,
  IconTarget,
  IconTerminal2,
  IconWallet,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { Panel } from "@/components/ui/panel";
import { SidebarIcon } from "@/components/icons/sidebar";
import { ZonosIcon } from "@/components/icons/zonos";
import feedStyles from "./agent-activity-hero.module.css";
import styles from "./agent-profile-hero.module.css";
import { proactivityModes } from "./proactivity-modes";

function AgentAvatar({
  tone = "mint",
  small = false,
}: {
  tone?: "mint" | "indigo";
  small?: boolean;
}) {
  return (
    <span className={styles.avatar} data-tone={tone} data-small={small}>
      <ZonosIcon />
    </span>
  );
}

export function AgentProfileHero() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const scrollStageRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [assembled, setAssembled] = useState(false);
  const [beat, setBeat] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const scene = sceneRef.current;
    const resizeObserver = new ResizeObserver(() => {
      if (scene)
        scrollStageRef.current?.style.setProperty(
          "--scene-height",
          `${scene.offsetHeight}px`,
        );
    });
    if (scene) resizeObserver.observe(scene);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    setReady(true);
    let visible = false;
    let hasScrolled = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    let buildTimer: ReturnType<typeof setTimeout> | undefined;
    let buildStartedAt = 0;
    const sync = () => {
      clearInterval(timer);
      clearTimeout(buildTimer);
      setReducedMotion(motion.matches);
      if (motion.matches) {
        setAssembled(true);
        setBeat(5);
        return;
      }
      if (visible && hasScrolled) {
        if (!buildStartedAt) {
          buildStartedAt = Date.now();
          setEntered(true);
        }
        buildTimer = setTimeout(
          () => {
            setAssembled(true);
            timer = setInterval(() => {
              if (!document.hidden) setBeat((current) => (current + 1) % 7);
            }, 3200);
          },
          Math.max(0, 4800 - (Date.now() - buildStartedAt)),
        );
      }
    };
    const onScroll = () => {
      hasScrolled = true;
      window.removeEventListener("scroll", onScroll);
      sync();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    if (sceneRef.current) observer.observe(sceneRef.current);
    motion.addEventListener("change", sync);
    sync();
    return () => {
      clearInterval(timer);
      clearTimeout(buildTimer);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      motion.removeEventListener("change", sync);
    };
  }, []);

  const connected = beat >= 2;
  const funded = beat >= 3;
  const stage =
    beat === 1
      ? "account"
      : beat === 3
        ? "payment"
        : beat === 4
          ? "peers"
          : "idle";

  return (
    <div ref={scrollStageRef} className={styles.scrollStage}>
      <div
        ref={sceneRef}
        className={styles.scene}
        data-ready={ready}
        data-entered={entered}
        data-assembled={assembled}
        data-stage={stage}
        data-motion={!reducedMotion}
        role="img"
        aria-label="A Zonos Cloud agent workspace. An independent agent has connected accounts, a scoped wallet, a cloud sandbox, and a running cloud environment. It creates a service account and funds its cloud sandbox."
      >
        <div className={styles.ambient} aria-hidden="true" />
        <div className={`${feedStyles.activity} ${styles.window}`}>
          <div className={`${feedStyles.activityHeader} ${styles.chrome}`}>
            <span className={styles.breadcrumb}>
              <ZonosIcon />
              <span>Cloud</span>
              <IconChevronRight />
              <span>Agents</span>
            </span>
            <span className={styles.chromeTools}>
              <SidebarIcon />
            </span>
          </div>

          <div className={styles.profileHeader}>
            <AgentAvatar />
            <div className={styles.identity}>
              <strong>Customer Champion</strong>
              <code>customer-champion</code>
            </div>
            <span className={styles.running}>
              <i /> Running
            </span>
          </div>

          <div className={styles.tabs} aria-hidden="true">
            <span data-selected="true">Overview</span>
            <span>Activity</span>
            <span>Configuration</span>
            <span className={styles.sessionCount}>1 active session</span>
          </div>

          <div className={styles.workspace}>
            <div className={styles.statGrid}>
              <div className={styles.wallet} data-active={stage === "payment"}>
                <div className={styles.sectionHeading}>
                  <span className={styles.statIcon}>
                    <IconWallet />
                  </span>
                  <span className={styles.sectionLabel}>Wallet</span>
                </div>
                <div className={styles.balance}>
                  ${funded ? "24.80" : "25.00"}
                </div>
                <div
                  className={styles.statProgress}
                  title="Wallet balance remaining"
                  data-funded={funded}
                >
                  <span />
                </div>
              </div>
              <div className={styles.environment}>
                <div className={styles.sectionHeading}>
                  <span className={styles.environmentIcon}>
                    <IconServer2 />
                  </span>
                  <span className={styles.sectionLabel}>Sandbox</span>
                  <span className={styles.statIndicator} />
                </div>
                <div className={styles.balance}>
                  120<span>/ 180 min</span>
                </div>
              </div>
              <div className={`${styles.wallet} ${styles.signals}`}>
                <div className={styles.sectionHeading}>
                  <span className={styles.statIcon}>
                    <IconActivityHeartbeat />
                  </span>
                  <span className={styles.sectionLabel}>Signals</span>
                </div>
                <div className={styles.balance}>
                  142<span>today</span>
                </div>
              </div>
            </div>
            <div className={styles.primaryColumn}>
              <div className={styles.objective}>
                <span className={styles.sectionLabel}>Objectives</span>
                <div className={styles.objectiveList}>
                  <div className={styles.objectiveRow}>
                    <IconTarget />
                    <span>Unblock customer onboarding</span>
                  </div>
                  <div className={styles.objectiveRow}>
                    <IconTarget />
                    <span>Turn recurring requests into improvements</span>
                  </div>
                </div>
              </div>
              <div className={styles.initiative}>
                <span className={styles.sectionLabel}>Proactivity</span>
                <div className={styles.initiativeOptions}>
                  {proactivityModes.map((mode) => (
                    <span key={mode.label} title={mode.description} data-selected={mode.label === "Auto"}>
                      {mode.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.accounts}>
                <div className={styles.sectionHeading}>
                  <span className={styles.sectionLabel}>
                    Connected accounts
                  </span>
                  <span className={styles.count}>{connected ? "3" : "2"}</span>
                  <span className={styles.manageButton}>Manage</span>
                </div>
                <div className={styles.accountList}>
                  <div className={styles.accountRow}>
                    <span
                      className={`${feedStyles.findingGlyph} ${styles.brandTile}`}
                    >
                      <GitHubDark />
                    </span>
                    <div className={styles.accountText}>
                      <strong>GitHub</strong>
                      <span>zonos · Organization</span>
                    </div>
                    <span className={styles.accountState}>
                      <IconDots className={styles.accountMenu} />
                    </span>
                  </div>
                  <div className={styles.accountRow}>
                    <span
                      className={`${feedStyles.findingGlyph} ${styles.brandTile}`}
                    >
                      <Slack />
                    </span>
                    <div className={styles.accountText}>
                      <strong>Slack</strong>
                      <span>Zonos · Workspace</span>
                    </div>
                    <span className={styles.accountState}>
                      <IconDots className={styles.accountMenu} />
                    </span>
                  </div>
                  <Panel
                    className={styles.accountRow}
                    data-new={connected}
                    loading={stage === "account"}
                  >
                    <span
                      className={`${feedStyles.findingGlyph} ${styles.brandTile}`}
                    >
                      <ResendDark />
                    </span>
                    <div className={styles.accountText}>
                      <strong>Resend</strong>
                      <span>Production</span>
                    </div>
                    <span
                      className={styles.accountState}
                      data-pending={!connected}
                    >
                      {beat === 1 ? (
                        <>
                          <span className={styles.spinner} /> Creating…
                        </>
                      ) : connected ? (
                        <IconDots className={styles.accountMenu} />
                      ) : (
                        <>
                          <IconArrowUpRight /> Connect
                        </>
                      )}
                    </span>
                  </Panel>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.developerPanel}>
          <div className={styles.terminalHeader}>
            <IconTerminal2 />
            <span>Terminal</span>
            <span className={styles.windowDots}>
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className={styles.terminalCommand}>
            <span>$</span>
            <code>zonos deploy customer-champion</code>
          </div>
          <div className={styles.terminalResult}>
            <IconCheck />
            <span>Live on Zonos Network</span>
            <span className={styles.cursor} />
          </div>
        </div>
      </div>
    </div>
  );
}
