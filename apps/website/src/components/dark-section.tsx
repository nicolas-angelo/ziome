import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@zonos/ui/lib/utils";

export function DarkSection({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"section">) {
  return (
    <section
      {...props}
      className={cn(
        "relative isolate [--eyebrow-text:var(--primary)] [--label:var(--primary)] [background:var(--dark-section-background,var(--home-graphite-wash,#181818))] px-[5%] pt-[clamp(124px,12vw,168px)] pb-[90px] text-foreground scheme-dark [@media(max-width:760px)]:px-[6%] [@media(max-width:760px)]:pb-14",
        className,
      )}
      data-nav-theme="dark"
    >
      <div className="mx-auto max-w-[1180px]">{children}</div>
    </section>
  );
}
