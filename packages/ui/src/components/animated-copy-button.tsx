"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@zonos/ui/lib/utils";

// Motion reference: Lightswind's animated-copy-button (spring 300/20,
// sequential icon presence, with a faster reset for the compact command UI).
const iconTransitionMs = 160;

export function AnimatedCopyButton({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [icon, setIcon] = useState<"copy" | "check">("copy");
  const [leaving, setLeaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [pulse, setPulse] = useState(0);
  const reset = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef(false);

  useEffect(() => {
    const next = copied ? "check" : "copy";
    if (next === icon) {
      setLeaving(false);
      return;
    }
    setLeaving(true);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const transition = setTimeout(
      () => {
        setIcon(next);
        setLeaving(false);
      },
      reduced ? 0 : iconTransitionMs,
    );
    return () => clearTimeout(transition);
  }, [copied, icon]);

  useEffect(
    () => () => {
      if (reset.current) clearTimeout(reset.current);
    },
    [],
  );

  async function copy() {
    if (pending.current) return;
    pending.current = true;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setPulse((value) => value + 1);
      setFeedback("Command copied to clipboard.");
      if (reset.current) clearTimeout(reset.current);
      reset.current = setTimeout(() => {
        setCopied(false);
        setFeedback("");
      }, 1200);
    } catch {
      setFeedback("Copy unavailable. Select the command to copy it manually.");
    } finally {
      pending.current = false;
    }
  }

  return (
    <>
      <button
        type="button"
        className={cn(
          "copy-command-button relative isolate grid size-10 shrink-0 cursor-pointer place-items-center rounded-[14px] border-0 bg-transparent text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          className,
        )}
        aria-label={copied ? "Copy command again" : "Copy command"}
        title={copied ? "Copied!" : "Copy command"}
        onClick={copy}
        data-copied={copied}
      >
        <span
          key={icon}
          className="copy-command-icon absolute inset-0 z-[1] grid place-items-center data-[icon=check]:text-primary [&_svg]:size-[18px] [&_svg]:stroke-[1.6]"
          data-icon={icon}
          data-leaving={leaving}
          data-animate={pulse > 0}
          aria-hidden="true"
        >
          {icon === "check" ? <IconCheck /> : <IconCopy />}
        </span>
      </button>
      <span role="status" className="sr-only">
        {feedback}
      </span>
    </>
  );
}
