"use client";

import { useEffect, useId, useState } from "react";
import { useVisibleAnimation } from "./use-visible-animation";
import styles from "./zonos-stack.module.css";

export function AgentsSdkExample() {
  const [proactive, setProactive] = useState(false);
  const [useVercel, setUseVercel] = useState(false);
  const { ref, running } = useVisibleAnimation();
  const codeId = useId();
  const factory = useVercel && running ? "vercel" : "daytona";
  const image = factory === "vercel" ? "vercel/universal" : "bun/latest";

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(
      () => setUseVercel((previous) => !previous),
      5000,
    );
    return () => clearInterval(timer);
  }, [running]);

  return (
    <>
      <div className={styles.codeControls}>
        <button
          type="button"
          className={styles.modeSwitch}
          role="switch"
          aria-checked={proactive}
          aria-controls={codeId}
          onClick={() => setProactive((enabled) => !enabled)}
        >
          Proactive mode
          <span className={styles.switchTrack} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.coreVisual} ref={ref}>
        <div className={styles.codeFile}>
          <pre
            id={codeId}
            className={styles.code}
            aria-label="Agents SDK example"
          >
            <code>
              <span className={styles.codeImportKeyword}>import</span>
              {" { "}
              <span className={styles.codeFunction}>createAgent</span>
              {" } "}
              <span className={styles.codeImportKeyword}>from</span>{" "}
              <span className={styles.codeString}>{"'@zonos/agents'"}</span>
              {"\n"}
              <span className={styles.codeImportKeyword}>import</span>
              {" { "}
              <span className={styles.codeFunction}>daytona, vercel</span>
              {" } "}
              <span className={styles.codeImportKeyword}>from</span>{" "}
              <span className={styles.codeString}>
                {"'@zonos/agents/sandbox'"}
              </span>
              {"\n\n"}
              <span className={styles.codeDeclaration}>const agent</span>
              {" = "}
              <span className={styles.codeFunction}>createAgent</span>
              {"({\n  "}
              <span className={styles.codeProperty}>name</span>
              {": "}
              <span className={styles.codeString}>{"'API Maintainer'"}</span>
              {",\n  "}
              {proactive && (
                <>
                  <span className={styles.codeProperty}>mode</span>
                  {": "}
                  <span className={styles.codeString}>{"'proactive'"}</span>
                  {",\n  "}
                </>
              )}
              <span className={styles.codeProperty}>sandbox</span>
              {": "}
              <span
                key={factory}
                className={styles.codeFunction}
                data-cycle={running || undefined}
              >
                {factory}
              </span>
              {"({ "}
              <span className={styles.codeProperty}>image</span>
              {": "}
              <span className={styles.codeString}>{`'${image}'`}</span>
              {" })"}
              {proactive && (
                <>
                  {",\n  "}
                  <span className={styles.codeProperty}>signals</span>
                  {": [\n    "}
                  <span className={styles.codeString}>
                    {"'sentry.issue.created'"}
                  </span>
                  {",\n    "}
                  <span className={styles.codeString}>
                    {"'github.pull_request.opened'"}
                  </span>
                  {",\n  ],\n  "}
                  <span className={styles.codeProperty}>objectives</span>
                  {": ["}
                  <span className={styles.codeString}>
                    {"'Catch API regressions'"}
                  </span>
                  {"]"}
                </>
              )}
              {"\n});"}
            </code>
          </pre>
        </div>
      </div>
    </>
  );
}
