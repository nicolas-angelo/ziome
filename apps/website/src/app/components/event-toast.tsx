import type { ReactNode } from "react";
import { cn } from "@zonos/ui/lib/utils";

export function EventToast({
  label,
  title,
  detail,
  icon,
  compact = false,
}: {
  label: string;
  title: string;
  detail: string;
  icon: ReactNode;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex w-full items-center gap-2.5 rounded-xl border border-solid border-ring/55 bg-card/55 px-3 py-2.5 shadow-[0_8px_30px_#0003] backdrop-blur-md",
        compact && "bg-card/90 py-2 text-left",
      )}
    >
      <div
        className={cn(
          "shrink-0 [&_svg]:h-7 [&_svg]:w-7",
          compact && "[&_svg]:h-5 [&_svg]:w-5",
        )}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <span
          className={cn(
            "block font-mono text-[7px] tracking-[.4px] text-brand sm:text-[8px]",
            compact && "sr-only",
          )}
        >
          {label}
        </span>
        <span
          className={cn(
            "mt-0.5 block text-xs text-foreground sm:text-sm",
            compact && "mt-0 font-medium",
          )}
        >
          {title}
        </span>
        <span
          className={cn(
            "mt-1 block break-words font-mono text-[8px] text-muted-foreground sm:text-[9px]",
            compact && "mt-0.5 text-[10px] sm:text-[11px]",
          )}
        >
          {detail}
        </span>
      </div>
    </div>
  );
}
