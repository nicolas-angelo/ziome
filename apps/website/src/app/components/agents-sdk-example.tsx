"use client";

import { useEffect, useId, useState } from "react";
import { useVisibleAnimation } from "./use-visible-animation";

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
      <div className="relative z-[2] flex px-[var(--card-padding)] pt-[14px]">
        <button
          type="button"
          className="stack-mode-switch"
          role="switch"
          aria-checked={proactive}
          aria-controls={codeId}
          onClick={() => setProactive((enabled) => !enabled)}
        >
          Proactive mode
          <span className="stack-switch-track" aria-hidden="true" />
        </button>
      </div>
      <div className="stack-core-visual grid min-h-[272px] min-w-0 flex-1 items-end overflow-hidden" ref={ref}>
        <div className="stack-code-file">
          <pre
            id={codeId}
            className="stack-code"
            aria-label="Agents SDK example"
          >
            <code>
              <span className="text-[color:var(--syntax-keyword)]">import</span>
              {" { "}
              <span className="stack-code-function text-[color:var(--syntax-function)] font-[550]">createAgent</span>
              {" } "}
              <span className="text-[color:var(--syntax-keyword)]">from</span>{" "}
              <span className="text-[color:var(--syntax-string)]">{"'@zonos/agents'"}</span>
              {"\n"}
              <span className="text-[color:var(--syntax-keyword)]">import</span>
              {" { "}
              <span className="stack-code-function text-[color:var(--syntax-function)] font-[550]">daytona, vercel</span>
              {" } "}
              <span className="text-[color:var(--syntax-keyword)]">from</span>{" "}
              <span className="text-[color:var(--syntax-string)]">
                {"'@zonos/agents/sandbox'"}
              </span>
              {"\n\n"}
              <span className="text-[color:var(--syntax-declaration)]">const agent</span>
              {" = "}
              <span className="stack-code-function text-[color:var(--syntax-function)] font-[550]">createAgent</span>
              {"({\n  "}
              <span className="text-[color:var(--syntax-property)]">name</span>
              {": "}
              <span className="text-[color:var(--syntax-string)]">{"'API Maintainer'"}</span>
              {",\n  "}
              {proactive && (
                <>
                  <span className="text-[color:var(--syntax-property)]">mode</span>
                  {": "}
                  <span className="text-[color:var(--syntax-string)]">{"'proactive'"}</span>
                  {",\n  "}
                </>
              )}
              <span className="text-[color:var(--syntax-property)]">sandbox</span>
              {": "}
              <span
                key={factory}
                className="stack-code-function text-[color:var(--syntax-function)] font-[550]"
                data-cycle={running || undefined}
              >
                {factory}
              </span>
              {"({ "}
              <span className="text-[color:var(--syntax-property)]">image</span>
              {": "}
              <span className="text-[color:var(--syntax-string)]">{`'${image}'`}</span>
              {" })"}
              {proactive && (
                <>
                  {",\n  "}
                  <span className="text-[color:var(--syntax-property)]">signals</span>
                  {": [\n    "}
                  <span className="text-[color:var(--syntax-string)]">
                    {"'sentry.issue.created'"}
                  </span>
                  {",\n    "}
                  <span className="text-[color:var(--syntax-string)]">
                    {"'github.pull_request.opened'"}
                  </span>
                  {",\n  ],\n  "}
                  <span className="text-[color:var(--syntax-property)]">objectives</span>
                  {": ["}
                  <span className="text-[color:var(--syntax-string)]">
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
