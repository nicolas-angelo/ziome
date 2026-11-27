"use client";

import { GitHubDark, Linear, Slack } from "@ridemountainpig/svgl-react";
import { IconShieldCheck, IconTarget, IconTerminal } from "@tabler/icons-react";
import { useLayoutEffect, useRef } from "react";
import { ZonosIcon } from "@/components/icons/zonos";
import styles from "./agent-hero-illustration.module.css";

const objectives = ["Catch API regressions", "Keep error rates below 1%"];
const agentEmail = "agent-01@agentmail.to";
const sandboxCpuHoursUsed = 1.7;
const sandboxCpuHoursLimit = 5;

export function AgentHeroIllustration() {
  const canvasRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const objectivesRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const scene = sceneRef.current;
    const objectivesPanel = objectivesRef.current;
    const controls = canvas?.previousElementSibling;
    if (!canvas || !scene || !objectivesPanel || !controls) return;

    const measure = () => {
      canvas.style.setProperty("--scene-height", `${scene.offsetHeight}px`);
      // Use the controls as the baseline so sticky positioning and the added margin cannot affect the measurement.
      const objectivesStart =
        controls.getBoundingClientRect().bottom +
        window.scrollY +
        objectivesPanel.getBoundingClientRect().top -
        scene.getBoundingClientRect().top;
      canvas.style.setProperty("--objectives-start", `${objectivesStart}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scene);
    for (
      let sibling: Element | null = controls;
      sibling;
      sibling = sibling.previousElementSibling
    ) {
      observer.observe(sibling);
    }
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <figure
      ref={canvasRef}
      className={styles.canvas}
      aria-label={`Workspace for agent-01, always on in region iad-1 with its own inbox at ${agentEmail}. Connected to GitHub, Slack, and Linear. Objectives: ${objectives.join(". ")}. Wallet with a virtual card, a $25.00 balance and a $10 per-purchase limit. Sandbox usage is ${sandboxCpuHoursUsed} of ${sandboxCpuHoursLimit} CPU hours this month. Proactivity is set to Unrestricted.`}
    >
      <div ref={sceneRef} className={styles.scene} aria-hidden="true">
        <div className={styles.profile}>
          <div className={styles.identity}>
            <span className={styles.avatar}>
              <ZonosIcon />
            </span>
            <div>
              <strong>agent-01</strong>
              <span className={styles.overviewLabel}>{agentEmail}</span>
            </div>
            <span className={styles.alwaysOn}>
              Always on
              <span className={styles.alwaysOnSwitch} />
            </span>
          </div>
          <div className={styles.appsSlot}>
            <div className={styles.appsTray}>
              <span className={styles.overviewLabel}>Connected apps</span>
              <div className={styles.appMarks}>
                <span>
                  <GitHubDark />
                </span>
                <span>
                  <Slack />
                </span>
                <span>
                  <Linear className={styles.linearMark} />
                </span>
              </div>
            </div>
          </div>
          <div ref={objectivesRef} className={styles.objectives}>
            <span className={styles.overviewLabel}>Objectives</span>
            {objectives.map((objective) => (
              <div key={objective}>
                <IconTarget size={15} stroke={1.6} />
                {objective}
              </div>
            ))}
          </div>
          <div className={styles.runtimeColumn}>
            <div className={styles.runtimeRegion}>
              <svg
                className={styles.regionMap}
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
            <div className={styles.proactivity}>
              <div className={styles.proactivityPlate}>
                <span className={styles.overviewLabel}>Proactivity</span>
                <div className={styles.modes}>
                  <span className={styles.dialArc} />
                  <span className={styles.dialKnob} />
                </div>
              </div>
            </div>
          </div>
          <div className={styles.resources}>
            <div className={styles.wallet}>
              <div className={styles.virtualCard}>
                <i className={styles.chip} />
                <ZonosIcon />
              </div>
              <div className={styles.pocket}>
                <span>Wallet</span>
                <b className="font-mono">$25.00</b>
              </div>
            </div>
            <div className={styles.sandbox}>
              <span>
                <IconTerminal size={16} stroke={1.6} />
                Sandbox
              </span>
              <progress
                className={styles.usageMeter}
                value={sandboxCpuHoursUsed}
                max={sandboxCpuHoursLimit}
              />
            </div>
          </div>
          <div className={styles.spendLimit}>
            <IconShieldCheck size={19} stroke={1.6} />
            <span>Per-purchase limit</span>
            <b className="font-mono">$10</b>
          </div>
        </div>
      </div>
    </figure>
  );
}
