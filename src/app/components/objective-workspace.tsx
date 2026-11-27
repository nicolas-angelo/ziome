"use client";

import { GitHubDark, Linear, Slack } from "@ridemountainpig/svgl-react";
import {
  IconArrowUpRight,
  IconCheck,
  IconChevronRight,
  IconGitPullRequest,
  IconTarget,
} from "@tabler/icons-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SidebarIcon } from "@/components/icons/sidebar";
import { ZonosIcon } from "@/components/icons/zonos";
import styles from "./objective-workspace.module.css";

const timing = [0, 900, 2300, 3600, 5200, 6700, 8500, 11100, 13200];

export function ObjectiveWorkspace() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(8);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let active = false;
    let interval: ReturnType<typeof setInterval> | undefined;
    let elapsed = 0;
    let previous = performance.now();
    const sync = () => {
      clearInterval(interval);
      setMotion(!preference.matches);
      if (preference.matches) {
        setStage(8);
        return;
      }
      if (!active) return;
      previous = performance.now();
      interval = setInterval(() => {
        const now = performance.now();
        if (!document.hidden) elapsed = (elapsed + now - previous) % 20500;
        previous = now;
        setStage(
          timing.reduce(
            (current, start, index) => (elapsed >= start ? index : current),
            0,
          ),
        );
      }, 100);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        if (active && elapsed === 0 && !preference.matches) setStage(0);
        sync();
      },
      { threshold: 0.25 },
    );
    if (ref.current) observer.observe(ref.current);
    preference.addEventListener("change", sync);
    sync();
    return () => {
      clearInterval(interval);
      observer.disconnect();
      preference.removeEventListener("change", sync);
    };
  }, []);

  const revised = stage >= 6;
  return (
    <div
      ref={ref}
      className={styles.scene}
      data-motion={motion}
      data-phase={stage >= 5 ? "approach" : "context"}
      role="img"
      aria-label="An agent works toward an onboarding objective. A Plain support conversation prompts investigation. Related Linear and Slack context reveals that SSO already exists but enforcement is missing. The agent revises its approach, opens a draft pull request, and requests review."
    >
      <div className={styles.halo} />
      <div className={styles.window}>
        <div className={styles.chrome}>
          <span className={styles.appMark}>
            <ZonosIcon />
          </span>
          <span>Customer Champion</span>
          <IconChevronRight />
          <span className={styles.chromeSection}>Objectives</span>
          <SidebarIcon className={styles.sidebar} />
        </div>
        <div className={styles.goal}>
          <span className={styles.target}>
            <IconTarget />
          </span>
          <div>
            <span className={styles.label}>Objective</span>
            <strong>Unblock customer onboarding</strong>
          </div>
          <span className={styles.goalStatus}>
            <i />
            Active
          </span>
        </div>
        <div className={styles.workspace}>
          <div className={styles.contextColumn}>
            <div className={styles.columnHeading}>
              Live context<span>3 sources</span>
            </div>
            <div className={styles.signal} data-visible={stage >= 1}>
              <div className={styles.sourceHeading}>
                <span className={styles.brand}>
                  <Image
                    src="/brands/plain.png"
                    alt=""
                    width={20}
                    height={20}
                  />
                </span>
                <strong>Plain</strong>
                <span>New conversation</span>
                <i />
              </div>
              <p>Can we require SSO for everyone?</p>
              <div className={styles.customer}>
                Acme Co<span>Enterprise</span>
              </div>
            </div>
            <div className={styles.contextItem} data-visible={stage >= 2}>
              <span className={styles.brand}>
                <Linear />
              </span>
              <div>
                <span className={styles.label}>Related issue</span>
                <strong>ENG-104 · Require SSO</strong>
              </div>
              <span className={styles.backlog}>Backlog</span>
            </div>
            <div className={styles.contextItem} data-visible={stage >= 4}>
              <span className={styles.brand}>
                <Slack />
              </span>
              <div>
                <span className={styles.label}>#identity</span>
                <strong>
                  “SSO is already supported. Enforcement is the missing piece.”
                </strong>
              </div>
            </div>
            <div className={styles.connection} data-visible={stage >= 5}>
              <IconCheck />
              <span>Relevant to your objective</span>
            </div>
          </div>
          <div className={styles.approachColumn}>
            <div className={styles.columnHeading}>
              <span className={styles.approachTitle}>
                <ZonosIcon />
                Approach
              </span>
              <span
                className={styles.adapting}
                data-active={stage >= 3 && stage < 7}
              >
                {stage >= 7 ? "Ready for review" : "Taking shape"}
              </span>
            </div>
            <div className={styles.reasoning} data-visible={stage >= 5}>
              SSO exists. Acme needs enforcement before rollout. I can extend
              the existing policy.
            </div>
            <div className={styles.steps} data-visible={stage >= 3}>
              <div className={styles.step} data-done={stage >= 5}>
                <span className={styles.stepMark}>
                  {stage >= 5 ? (
                    <IconCheck />
                  ) : (
                    <span className={styles.spinner} />
                  )}
                </span>
                <div>
                  <strong>Review the current SSO setup</strong>
                  <span>Code, requests, and team context</span>
                </div>
              </div>
              <div
                className={styles.step}
                data-done={stage >= 7}
                data-working={stage >= 6 && stage < 7}
              >
                <span className={styles.stepMark}>
                  {stage >= 7 ? (
                    <IconCheck />
                  ) : stage >= 6 ? (
                    <span className={styles.spinner} />
                  ) : (
                    "2"
                  )}
                </span>
                <div
                  className={styles.revisedStep}
                  key={revised ? "revised" : "initial"}
                >
                  <strong>
                    {revised
                      ? "Extend the existing SSO policy"
                      : "Implement SSO enforcement"}
                  </strong>
                  <span>
                    {revised
                      ? "Approach updated from new context"
                      : "Confirm the implementation path"}
                  </span>
                </div>
              </div>
              <div className={styles.step} data-done={stage >= 7}>
                <span className={styles.stepMark}>
                  {stage >= 7 ? <IconCheck /> : "3"}
                </span>
                <div>
                  <strong>Prepare a change for review</strong>
                  <span>Tests and a draft pull request</span>
                </div>
              </div>
            </div>
            <div className={styles.result} data-visible={stage >= 7}>
              <span className={`${styles.brand} ${styles.github}`}>
                <GitHubDark />
              </span>
              <div>
                <strong>feat: enforce organization SSO</strong>
                <span>
                  <code>#145</code>
                  <span className={styles.draft}>Draft</span>
                </span>
              </div>
              <IconGitPullRequest />
            </div>
            <div className={styles.review} data-visible={stage >= 8}>
              <Slack />
              <span>
                Review requested in <strong>#identity</strong>
              </span>
              <IconArrowUpRight />
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <span>
            <IconTarget />
            Same objective.
          </span>
          <span>
            {stage >= 6
              ? "A better path, informed by context."
              : "The approach evolves with the work."}
          </span>
          <span className={styles.footerDots}>
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
    </div>
  );
}
