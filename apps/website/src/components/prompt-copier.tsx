"use client";

import { IconCheck } from "@tabler/icons-react";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { cn } from "@zonos/ui/lib/utils";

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
    <div className={cn("flex w-full min-w-0 justify-center", className)}>
      <button
        type="button"
        className="prompt-copy-copier relative isolate flex h-[52px] w-[min(304px,100%)] min-w-0 cursor-pointer items-center justify-end gap-2 overflow-hidden rounded-full border border-solid border-[#ffffff20] p-1.5 [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        data-variant={variant}
        data-copied={copied}
        aria-label={copied ? "Copied Prompt" : "Copy agent prompt"}
        title={prompt}
        onClick={copyPrompt}
      >
        <span className="prompt-copy-stack pointer-events-none absolute top-[9px] left-2.5 h-8 w-[103px]" aria-hidden="true">
          {agentMarks.map((mark, index) => {
            const position =
              (index - active + agentMarks.length) % agentMarks.length;
            return (
              <span
                key={mark.id}
                className="prompt-copy-bubble absolute top-0 left-[calc(var(--slot)*21px)] grid size-8 place-items-center rounded-full [background:var(--bubble-fill)] [&_img]:size-[19px] [&_img]:object-contain"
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
                    mark.id === "grok-bot" ? "scale-150" : undefined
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
        <span className="prompt-copy-action relative flex h-9 w-[174px] shrink-0 items-center justify-center rounded-full border border-solid border-[#ffffff0a] text-[#f4f4f5]" aria-hidden="true">
          <span className="prompt-copy-default-label absolute flex items-center justify-center gap-[5px] whitespace-nowrap font-[family-name:var(--font-body)] text-[13px] leading-[1.4] font-medium">Copy agent prompt</span>
          <span className="prompt-copy-copied-label absolute flex items-center justify-center gap-[5px] whitespace-nowrap font-[family-name:var(--font-body)] text-[13px] leading-[1.4] font-medium [&_svg]:text-primary">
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
