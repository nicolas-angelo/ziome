"use client";

import "./illustrations.css";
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
import { proactivityModes } from "./proactivity-modes";

function AgentAvatar({
  tone = "mint",
  small = false,
}: {
  tone?: "mint" | "indigo";
  small?: boolean;
}) {
  return (
    <span
      className="agent-profile-avatar inline-grid place-items-center shrink-0"
      data-tone={tone}
      data-small={small}
    >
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
    <div ref={scrollStageRef} className="agent-profile-scroll-stage w-full">
      <div
        ref={sceneRef}
        className="agent-profile-scene isolate text-left pointer-events-none"
        data-ready={ready}
        data-entered={entered}
        data-assembled={assembled}
        data-stage={stage}
        data-motion={!reducedMotion}
        role="img"
        aria-label="A Zonos Cloud agent workspace. An independent agent has connected accounts, a scoped wallet, a cloud sandbox, and a running cloud environment. It creates a service account and funds its cloud sandbox."
      >
        <div
          className="agent-profile-ambient absolute -z-1 [inset:0_-7%_6%]"
          aria-hidden="true"
        />
        <div className="activity-hero-activity z-2 agent-profile-window">
          <div className="activity-hero-activity-header flex justify-between items-center agent-profile-chrome">
            <span className="agent-profile-breadcrumb inline-flex items-center">
              <ZonosIcon />
              <span>Cloud</span>
              <IconChevronRight />
              <span>Agents</span>
            </span>
            <span className="agent-profile-chrome-tools inline-flex items-center">
              <SidebarIcon />
            </span>
          </div>

          <div className="agent-profile-profile-header flex items-center">
            <AgentAvatar />
            <div className="agent-profile-identity grid gap-[3px] min-w-[0]">
              <strong>Customer Champion</strong>
              <code>customer-champion</code>
            </div>
            <span className="agent-profile-running inline-flex items-center gap-[5px] ml-auto">
              <i /> Running
            </span>
          </div>

          <div className="agent-profile-tabs items-center" aria-hidden="true">
            <span data-selected="true">Overview</span>
            <span>Activity</span>
            <span>Configuration</span>
            <span className="agent-profile-session-count">
              1 active session
            </span>
          </div>

          <div className="agent-profile-workspace grid">
            <div className="agent-profile-stat-grid">
              <div
                className="agent-profile-wallet"
                data-active={stage === "payment"}
              >
                <div className="agent-profile-section-heading items-center">
                  <span className="agent-profile-stat-icon">
                    <IconWallet />
                  </span>
                  <span className="agent-profile-section-label leading-[1.4]">
                    Wallet
                  </span>
                </div>
                <div className="agent-profile-balance leading-[1] [font-variant-numeric:tabular-nums]">
                  ${funded ? "24.80" : "25.00"}
                </div>
                <div
                  className="agent-profile-stat-progress overflow-hidden"
                  title="Wallet balance remaining"
                  data-funded={funded}
                >
                  <span />
                </div>
              </div>
              <div className="agent-profile-environment flex-col items-start min-w-[0]">
                <div className="agent-profile-section-heading items-center">
                  <span className="agent-profile-environment-icon">
                    <IconServer2 />
                  </span>
                  <span className="agent-profile-section-label leading-[1.4]">
                    Sandbox
                  </span>
                  <span className="agent-profile-stat-indicator ml-auto" />
                </div>
                <div className="agent-profile-balance leading-[1] [font-variant-numeric:tabular-nums]">
                  120<span>/ 180 min</span>
                </div>
              </div>
              <div className="agent-profile-wallet agent-profile-signals">
                <div className="agent-profile-section-heading items-center">
                  <span className="agent-profile-stat-icon">
                    <IconActivityHeartbeat />
                  </span>
                  <span className="agent-profile-section-label leading-[1.4]">
                    Signals
                  </span>
                </div>
                <div className="agent-profile-balance leading-[1] [font-variant-numeric:tabular-nums]">
                  142<span>today</span>
                </div>
              </div>
            </div>
            <div className="agent-profile-primary-column">
              <div className="agent-profile-objective">
                <span className="agent-profile-section-label leading-[1.4]">
                  Objectives
                </span>
                <div className="agent-profile-objective-list grid mt-[8px]">
                  <div className="agent-profile-objective-row flex items-start leading-[1.5]">
                    <IconTarget />
                    <span>Unblock customer onboarding</span>
                  </div>
                  <div className="agent-profile-objective-row flex items-start leading-[1.5]">
                    <IconTarget />
                    <span>Turn recurring requests into improvements</span>
                  </div>
                </div>
              </div>
              <div className="agent-profile-initiative flex flex-col items-start gap-[8px]">
                <span className="agent-profile-section-label leading-[1.4]">
                  Proactivity
                </span>
                <div className="agent-profile-initiative-options [grid-template-columns:repeat(3,_minmax(0,_1fr))] gap-[2px]">
                  {proactivityModes.map((mode) => (
                    <span
                      key={mode.label}
                      title={mode.description}
                      data-selected={mode.label === "Auto"}
                    >
                      {mode.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="agent-profile-accounts">
                <div className="agent-profile-section-heading items-center">
                  <span className="agent-profile-section-label leading-[1.4]">
                    Connected accounts
                  </span>
                  <span className="agent-profile-count [padding:0_4px] [font:400_9px_/_1.5_var(--font-code)]">
                    {connected ? "3" : "2"}
                  </span>
                  <span className="agent-profile-manage-button ml-auto font-medium leading-[1.3]">
                    Manage
                  </span>
                </div>
                <div className="agent-profile-account-list relative mt-[10px] overflow-hidden">
                  <div className="agent-profile-account-row relative flex items-center gap-[9px]">
                    <span className="activity-hero-finding-glyph grid place-items-center shrink-0 agent-profile-brand-tile">
                      <GitHubDark />
                    </span>
                    <div className="agent-profile-account-text grid gap-[3px] min-w-[0]">
                      <strong>GitHub</strong>
                      <span>zonos · Organization</span>
                    </div>
                    <span className="agent-profile-account-state inline-flex items-center gap-[5px] ml-auto text-[9px] whitespace-nowrap">
                      <IconDots className="agent-profile-account-menu" />
                    </span>
                  </div>
                  <div className="agent-profile-account-row relative flex items-center gap-[9px]">
                    <span className="activity-hero-finding-glyph grid place-items-center shrink-0 agent-profile-brand-tile">
                      <Slack />
                    </span>
                    <div className="agent-profile-account-text grid gap-[3px] min-w-[0]">
                      <strong>Slack</strong>
                      <span>Zonos · Workspace</span>
                    </div>
                    <span className="agent-profile-account-state inline-flex items-center gap-[5px] ml-auto text-[9px] whitespace-nowrap">
                      <IconDots className="agent-profile-account-menu" />
                    </span>
                  </div>
                  <Panel
                    className="agent-profile-account-row relative flex items-center gap-[9px]"
                    data-new={connected}
                    loading={stage === "account"}
                  >
                    <span className="activity-hero-finding-glyph grid place-items-center shrink-0 agent-profile-brand-tile">
                      <ResendDark />
                    </span>
                    <div className="agent-profile-account-text grid gap-[3px] min-w-[0]">
                      <strong>Resend</strong>
                      <span>Production</span>
                    </div>
                    <span
                      className="agent-profile-account-state inline-flex items-center gap-[5px] ml-auto text-[9px] whitespace-nowrap"
                      data-pending={!connected}
                    >
                      {beat === 1 ? (
                        <>
                          <span className="agent-profile-spinner w-[9px] h-[9px]" />{" "}
                          Creating…
                        </>
                      ) : connected ? (
                        <IconDots className="agent-profile-account-menu" />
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

        <div className="agent-profile-developer-panel absolute z-3 bottom-[27px] left-[2%] w-[340px] overflow-hidden">
          <div className="agent-profile-terminal-header flex items-center gap-[6px]">
            <IconTerminal2 />
            <span>Terminal</span>
            <span className="agent-profile-window-dots flex gap-[4px] ml-auto">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="agent-profile-terminal-command flex items-center">
            <span>$</span>
            <code>zonos deploy customer-champion</code>
          </div>
          <div className="agent-profile-terminal-result flex items-center gap-[6px]">
            <IconCheck />
            <span>Live on Zonos Network</span>
            <span className="agent-profile-cursor w-[4px] h-[10px] ml-auto opacity-60" />
          </div>
        </div>
      </div>
    </div>
  );
}
