"use client";

import {
  GitHubDark,
  Linear,
  Slack,
  VercelDark,
} from "@ridemountainpig/svgl-react";
import {
  IconChevronDown,
  IconShieldCheck,
  IconTarget,
} from "@tabler/icons-react";
import { useLayoutEffect, useRef } from "react";
import { ZonosIcon } from "@/components/icons/zonos";

const objectives = ["Catch API regressions", "Keep error rates below 1%"];
const agentEmail = "agent-01@agentmail.to";

export function AgentHeroIllustration() {
  const canvasRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const scene = sceneRef.current;
    if (!canvas || !scene) return;

    const measure = () => {
      canvas.style.setProperty("--scene-height", `${scene.offsetHeight}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      ref={canvasRef}
      className="agent-hero-canvas pointer-events-none mx-auto mt-[clamp(56px,8vw,104px)] mb-0 w-[calc(min(100%,1050px)-10%-6px)] select-none [container-type:inline-size]"
      aria-label={`Workspace for agent-01 in region iad-1 with unread messages at ${agentEmail}. Connected to GitHub, Slack, and Linear. Wallet with a virtual card, a $25.00 balance and a $10 per-purchase limit. Sandbox provider is Vercel. Proactivity is set to Unrestricted. Objectives: ${objectives.join(". ")}.`}
    >
      <div ref={sceneRef} className="agent-hero-scene relative isolate grid pt-[clamp(16px,3cqw,24px)] pb-14 text-left font-medium text-[#ededed]" aria-hidden="true">
        <div className="agent-hero-profile">
          <div className="agent-hero-identity-slot">
            <div className="agent-hero-identity">
              <span className="agent-hero-avatar">
                <ZonosIcon />
              </span>
              <div className="min-w-0 [overflow-wrap:anywhere]">
                <strong>agent-01</strong>
                <span className="agent-hero-overview-label block text-[length:clamp(12px,1.75cqw,13px)] leading-[1.35] text-[#aab4b0]">{agentEmail}</span>
              </div>
              <span className="relative ml-auto mr-2 w-[clamp(26px,4.2cqw,33px)] flex-none [&_svg]:block [&_svg]:w-full">
                <svg viewBox="0 0 28 22" fill="none" stroke="#b9c4bf" strokeWidth="1.4" aria-hidden="true">
                  <rect x="1" y="2" width="26" height="18" rx="3" fill="#cdd6d2" fillOpacity=".16" />
                  <path d="M2 3.5 13 12a1.6 1.6 0 0 0 2 0l11-8.5" strokeLinejoin="round" strokeLinecap="round" />
                </svg>
                <span className="agent-hero-unread-dot" />
              </span>
            </div>
          </div>
          <div className="agent-hero-apps-slot">
            <div className="agent-hero-apps-tray">
              <span className="agent-hero-overview-label block text-[length:clamp(12px,1.75cqw,13px)] leading-[1.35] text-[#aab4b0]">Connected apps</span>
              <div className="agent-hero-app-marks">
                <span>
                  <GitHubDark />
                </span>
                <span>
                  <Slack />
                </span>
                <span>
                  <Linear className="agent-hero-linear-mark" />
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 self-stretch [grid-area:proactivity]">
            <div className="agent-hero-runtime-region">
              <svg
                className="absolute top-1/2 -right-[3px] -z-[1] w-[62%] max-w-[86px] -translate-y-1/2 [mask-image:linear-gradient(to_right,transparent,black_46%)]"
                viewBox="0 0 72 60"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M38 -4C24 8 50 12 42 22S37 32 49 38 41 52 52 65"
                  stroke="#343f40"
                  strokeWidth="6"
                />
                <g stroke="#525456" strokeWidth="1">
                  <path d="m-7 23 24-7 13-19M-5 48l26-15 15-3 16-9 25-2M8 65l18-15 15-4 31-9M14-2l8 22 14 11 6 15 12 17M53-5l-1 26 12 19 6 21" />
                  <path
                    d="m2 8 16 7 9 13-9 8-10-10M29 65l-3-15-5-17M57 8l19 1M59 50l15-3"
                    opacity=".65"
                  />
                </g>
                <ellipse cx="47" cy="33" rx="6" ry="2" fill="#121816" />
                <path
                  d="M47 33c-1.6-2-6-6.9-6-10a6 6 0 0 1 12 0c0 3.1-4.4 8-6 10Z"
                  fill="#91d9be"
                />
                <circle cx="47" cy="23" r="2" fill="#28483e" />
              </svg>
              <span>Region</span>
              <b className="font-mono">iad-1</b>
            </div>
            <div className="agent-hero-proactivity">
              <div className="agent-hero-proactivity-plate">
                <span className="agent-hero-overview-label block text-[length:clamp(12px,1.75cqw,13px)] leading-[1.35] text-[#aab4b0]">Proactivity</span>
                <div className="agent-hero-modes">
                  <span className="agent-hero-dial-arc" />
                  <span className="agent-hero-dial-knob" />
                </div>
              </div>
            </div>
          </div>
          <div className="agent-hero-resources">
            <div className="agent-hero-wallet">
              <div className="agent-hero-card-opening">
                <div className="agent-hero-virtual-card">
                  <i className="agent-hero-chip" />
                  <ZonosIcon />
                </div>
              </div>
              <div className="agent-hero-pocket">
                <span>Wallet</span>
                <b className="font-mono">$25.00</b>
              </div>
            </div>
            <div className="agent-hero-sandbox">
              <span className="agent-hero-overview-label block text-[length:clamp(12px,1.75cqw,13px)] leading-[1.35] text-[#aab4b0]">Sandbox</span>
              <span className="agent-hero-sandbox-trigger">
                <VercelDark />
                Vercel
                <IconChevronDown size={13} stroke={1.7} />
              </span>
            </div>
          </div>
          <div className="agent-hero-objectives">
            <span className="agent-hero-overview-label block text-[length:clamp(12px,1.75cqw,13px)] leading-[1.35] text-[#aab4b0]">Objectives</span>
            {objectives.map((objective) => (
              <div className="flex items-center gap-[7px]" key={objective}>
                <IconTarget size={15} stroke={1.6} />
                {objective}
              </div>
            ))}
          </div>
          <div className="agent-hero-spend-limit">
            <IconShieldCheck size={19} stroke={1.6} />
            <span>Per-purchase limit</span>
            <b className="font-mono">$10</b>
          </div>
        </div>
      </div>
    </figure>
  );
}
