import type { ComponentProps } from "react";
import { cn } from "@zonos/ui/lib/utils";
import styles from "./panel.module.css";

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
      className={cn(styles.panel, className)}
    >
      {children}
      {loading && <span className={styles.current} aria-hidden="true" />}
    </div>
  );
}
