"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@zonos/ui/lib/utils";
import styles from "./animated-copy-button.module.css";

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
        className={cn(styles.button, className)}
        aria-label={copied ? "Copy command again" : "Copy command"}
        title={copied ? "Copied!" : "Copy command"}
        onClick={copy}
        data-copied={copied}
      >
        <span
          key={icon}
          className={styles.icon}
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
