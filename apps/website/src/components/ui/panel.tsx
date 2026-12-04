import type { ComponentProps } from "react";
import { cn } from "@zonos/ui/lib/utils";

export type PanelProps = ComponentProps<"div"> & {
  /** Shows a soft accent wash and a traveling electric line along the bottom. */
  loading?: boolean;
};

/** A composable surface. Supply its background, border, radius, and padding via className. */
export function Panel({
  loading = false,
  className,
  children,
  ...props
}: PanelProps) {
  return (
    <div
      {...props}
      aria-busy={loading || undefined}
      className={cn("relative overflow-hidden [--panel-loading-color:var(--primary)]", className)}
    >
      {children}
      {loading && <span className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[color-mix(in_srgb,var(--panel-loading-color)_3%,transparent)] after:absolute after:bottom-0 after:left-0 after:h-px after:w-[35%] after:bg-[linear-gradient(90deg,transparent,var(--panel-loading-color),transparent)] after:content-[''] motion-safe:after:animate-[panel-current_1.2s_ease-in-out_infinite] motion-reduce:after:w-full" aria-hidden="true" />}
    </div>
  );
}
