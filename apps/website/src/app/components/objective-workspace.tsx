"use client";

import "./illustrations.css";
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
      className="objective-workspace-scene relative isolate [margin:64px_auto_0] [padding:16px_18px_28px] text-[color:#262a32] text-left pointer-events-none"
      data-motion={motion}
      data-phase={stage >= 5 ? "approach" : "context"}
      role="img"
      aria-label="An agent works toward an onboarding objective. A Plain support conversation prompts investigation. Related Linear and Slack context reveals that SSO already exists but enforcement is missing. The agent revises its approach, opens a draft pull request, and requests review."
    >
      <div className="objective-workspace-halo absolute -z-[1]" />
      <div className="objective-workspace-window overflow-hidden rounded-[15px]">
        <div className="objective-workspace-chrome flex items-center gap-[9px] h-[43px] py-0 px-[20px] text-[length:11px] font-medium">
          <span className="objective-workspace-app-mark grid place-items-center text-[color:var(--brand)]">
            <ZonosIcon />
          </span>
          <span>Customer Champion</span>
          <IconChevronRight />
          <span className="objective-workspace-chrome-section text-[color:#858a94] font-normal">Objectives</span>
          <SidebarIcon className="objective-workspace-sidebar" />
        </div>
        <div className="objective-workspace-goal flex items-center gap-[11px] py-[23px] px-[24px]">
          <span className="objective-workspace-target grid place-items-center w-[35px] h-[35px] rounded-[10px] text-[color:var(--brand)]">
            <IconTarget />
          </span>
          <div>
            <span className="objective-workspace-label text-[color:#858a94] text-[length:10px] leading-[1.4]">Objective</span>
            <strong>Unblock customer onboarding</strong>
          </div>
          <span className="objective-workspace-goal-status inline-flex gap-[5px] items-center ml-auto py-[3px] px-[7px] rounded-full text-[color:#538b76] text-[length:9px]">
            <i />
            Active
          </span>
        </div>
        <div className="objective-workspace-workspace grid grid-cols-[0.95fr_1.15fr] gap-[30px] [padding:23px_24px_26px] min-h-[391px]">
          <div className="objective-workspace-context-column">
            <div className="objective-workspace-column-heading flex items-center justify-between gap-[8px] mb-[15px] min-h-[16px] text-[length:11px] font-semibold text-[color:#5d636f]">
              Live context<span>3 sources</span>
            </div>
            <div className="objective-workspace-signal [padding:10px_12px_12px] rounded-[10px]" data-visible={stage >= 1}>
              <div className="objective-workspace-source-heading flex items-center gap-[7px] text-[length:10px]">
                <span className="objective-workspace-brand grid place-items-center shrink-0 w-[25px] h-[25px] rounded-[7px]">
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
              <div className="objective-workspace-customer flex items-center gap-[7px] ml-[31px] text-[length:10px] text-[color:#8c919a]">
                Acme Co<span>Enterprise</span>
              </div>
            </div>
            <div className="objective-workspace-context-item flex items-start gap-[8px] mt-[13px] py-[1px] px-[4px]" data-visible={stage >= 2}>
              <span className="objective-workspace-brand grid place-items-center shrink-0 w-[25px] h-[25px] rounded-[7px]">
                <Linear />
              </span>
              <div>
                <span className="objective-workspace-label text-[color:#858a94] text-[length:10px] leading-[1.4]">Related issue</span>
                <strong>ENG-104 · Require SSO</strong>
              </div>
              <span className="objective-workspace-backlog ml-auto mt-[19px] text-[length:8px] py-[2px] px-[5px] rounded-full text-[color:#9096a0]">Backlog</span>
            </div>
            <div className="objective-workspace-context-item flex items-start gap-[8px] mt-[13px] py-[1px] px-[4px]" data-visible={stage >= 4}>
              <span className="objective-workspace-brand grid place-items-center shrink-0 w-[25px] h-[25px] rounded-[7px]">
                <Slack />
              </span>
              <div>
                <span className="objective-workspace-label text-[color:#858a94] text-[length:10px] leading-[1.4]">#identity</span>
                <strong>
                  “SSO is already supported. Enforcement is the missing piece.”
                </strong>
              </div>
            </div>
            <div className="objective-workspace-connection flex items-center gap-[6px] [margin:17px_0_0_4px] text-[length:10px] text-[color:#719384]" data-visible={stage >= 5}>
              <IconCheck />
              <span>Relevant to your objective</span>
            </div>
          </div>
          <div className="objective-workspace-approach-column">
            <div className="objective-workspace-column-heading flex items-center justify-between gap-[8px] mb-[15px] min-h-[16px] text-[length:11px] font-semibold text-[color:#5d636f]">
              <span className="objective-workspace-approach-title inline-flex items-center gap-[7px]">
                <ZonosIcon />
                Approach
              </span>
              <span
                className="objective-workspace-adapting inline-flex items-center gap-[5px]"
                data-active={stage >= 3 && stage < 7}
              >
                {stage >= 7 ? "Ready for review" : "Taking shape"}
              </span>
            </div>
            <div className="objective-workspace-reasoning text-[length:11px] leading-[1.65] text-[color:#6c7380] py-0 px-[1px] mb-[13px] min-h-[36px]" data-visible={stage >= 5}>
              SSO exists. Acme needs enforcement before rollout. I can extend
              the existing policy.
            </div>
            <div className="grid gap-0" data-visible={stage >= 3}>
              <div className="objective-workspace-step relative flex items-start gap-[10px] pb-[17px]" data-done={stage >= 5}>
                <span className="objective-workspace-step-mark grid place-items-center shrink-0 w-[20px] h-[20px] rounded-full text-[color:#a1a7b1]">
                  {stage >= 5 ? (
                    <IconCheck />
                  ) : (
                    <span className="objective-workspace-spinner w-[9px] h-[9px] rounded-full" />
                  )}
                </span>
                <div>
                  <strong>Review the current SSO setup</strong>
                  <span>Code, requests, and team context</span>
                </div>
              </div>
              <div
                className="objective-workspace-step relative flex items-start gap-[10px] pb-[17px]"
                data-done={stage >= 7}
                data-working={stage >= 6 && stage < 7}
              >
                <span className="objective-workspace-step-mark grid place-items-center shrink-0 w-[20px] h-[20px] rounded-full text-[color:#a1a7b1]">
                  {stage >= 7 ? (
                    <IconCheck />
                  ) : stage >= 6 ? (
                    <span className="objective-workspace-spinner w-[9px] h-[9px] rounded-full" />
                  ) : (
                    "2"
                  )}
                </span>
                <div
                  className="objective-workspace-revised-step"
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
              <div className="objective-workspace-step relative flex items-start gap-[10px] pb-[17px]" data-done={stage >= 7}>
                <span className="objective-workspace-step-mark grid place-items-center shrink-0 w-[20px] h-[20px] rounded-full text-[color:#a1a7b1]">
                  {stage >= 7 ? <IconCheck /> : "3"}
                </span>
                <div>
                  <strong>Prepare a change for review</strong>
                  <span>Tests and a draft pull request</span>
                </div>
              </div>
            </div>
            <div className="objective-workspace-result flex items-center gap-[9px] p-[10px] rounded-[9px]" data-visible={stage >= 7}>
              <span className="objective-workspace-brand grid place-items-center shrink-0 w-[25px] h-[25px] rounded-[7px] objective-workspace-github">
                <GitHubDark />
              </span>
              <div>
                <strong>feat: enforce organization SSO</strong>
                <span>
                  <code>#145</code>
                  <span className="objective-workspace-draft text-[length:8px] py-[1px] px-[5px] rounded-full text-[color:#9196a0]">Draft</span>
                </span>
              </div>
              <IconGitPullRequest />
            </div>
            <div className="objective-workspace-review flex items-center gap-[7px] mt-[13px] py-0 px-[4px] text-[length:9px] text-[color:#8a909b]" data-visible={stage >= 8}>
              <Slack />
              <span>
                Review requested in <strong>#identity</strong>
              </span>
              <IconArrowUpRight />
            </div>
          </div>
        </div>
        <div className="objective-workspace-footer flex items-center gap-[5px] py-[12px] px-[23px] text-[length:9px] text-[color:#999faa]">
          <span>
            <IconTarget />
            Same objective.
          </span>
          <span>
            {stage >= 6
              ? "A better path, informed by context."
              : "The approach evolves with the work."}
          </span>
          <span className="objective-workspace-footer-dots ml-auto inline-flex gap-[3px]">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
    </div>
  );
}
