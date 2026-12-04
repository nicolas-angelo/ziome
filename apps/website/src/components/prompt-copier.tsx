"use client";

import { IconCheck } from "@tabler/icons-react";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { cn } from "@zonos/ui/lib/utils";
import styles from "./prompt-copier.module.css";

const agentMarks = [
  {
    id: "claude",
    src: "agent-1.svg",
    background: "linear-gradient(#e0876a, #d97757)",
  },
  {
    id: "cursor",
    src: "agent-3.svg",
    background: "linear-gradient(#262626, #000000)",
  },
  {
    id: "grok-bot",
    src: "grok-bot.svg",
    background: "linear-gradient(#ffffff, #ededed)",
  },
];

export function PromptCopier({
  prompt,
  className,
  variant = "stacked",
  rotateOnIdle = false,
}: {
  prompt: string;
  className?: string;
  variant?: "stacked" | "inset";
  rotateOnIdle?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [reducedMotion, setReducedMotion] = useState(false);
  const reset = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef(false);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!rotateOnIdle || copied || reducedMotion) return;

    const cycle = setInterval(() => {
      if (!document.hidden) {
        setActive((current) => (current + 1) % agentMarks.length);
      }
    }, 2400);

    return () => clearInterval(cycle);
  }, [rotateOnIdle, copied, reducedMotion]);

  useEffect(
    () => () => {
      if (reset.current) clearTimeout(reset.current);
    },
    [],
  );

  async function copyPrompt() {
    if (pending.current) return;
    pending.current = true;
    try {
      await navigator.clipboard.writeText(prompt);
      if (reset.current) clearTimeout(reset.current);
      setCopied(true);
      setFeedback("Prompt copied. Paste it into your coding agent.");
      reset.current = setTimeout(() => {
        setCopied(false);
        setFeedback("");
        if (variant === "inset" && !reducedMotion) {
          const step = Math.random() < 0.5 ? 1 : 2;
          setActive((current) => (current + step) % agentMarks.length);
        }
      }, 1100);
    } catch {
      setFeedback("Could not copy the prompt. Please try again.");
    } finally {
      pending.current = false;
    }
  }

  return (
    <div className={cn(styles.root, className)}>
      <button
        type="button"
        className={styles.copier}
        data-variant={variant}
        data-copied={copied}
        aria-label={copied ? "Copied Prompt" : "Copy agent prompt"}
        title={prompt}
        onClick={copyPrompt}
      >
        <span className={styles.stack} aria-hidden="true">
          {agentMarks.map((mark, index) => {
            const position =
              (index - active + agentMarks.length) % agentMarks.length;
            return (
              <span
                key={mark.id}
                className={styles.bubble}
                style={
                  {
                    "--slot": position,
                    "--bubble-fill": mark.background,
                    zIndex: agentMarks.length - position,
                  } as CSSProperties
                }
              >
                <Image
                  src={`/brands/coding-agents/${mark.src}`}
                  className={
                    mark.id === "grok-bot" ? styles.grokMark : undefined
                  }
                  width={20}
                  height={20}
                  alt=""
                  draggable={false}
                />
              </span>
            );
          })}
        </span>
        <span className={styles.action} aria-hidden="true">
          <span className={styles.defaultLabel}>Copy agent prompt</span>
          <span className={styles.copiedLabel}>
            Copied Prompt
            <IconCheck size={16} stroke={1.8} />
          </span>
        </span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {feedback}
      </span>
    </div>
  );
}
