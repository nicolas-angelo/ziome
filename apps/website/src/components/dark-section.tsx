import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@zonos/ui/lib/utils";
import styles from "./dark-section.module.css";

export function DarkSection({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"section">) {
  return (
    <section
      {...props}
      className={cn(styles.section, className)}
      data-nav-theme="dark"
    >
      <div className={styles.inner}>{children}</div>
    </section>
  );
}
