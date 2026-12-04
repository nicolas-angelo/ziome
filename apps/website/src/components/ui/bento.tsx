import type { ComponentProps } from "react";
import { cn } from "@zonos/ui/lib/utils";

export function BentoGrid({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("grid min-w-0 gap-4", className)} {...props} />;
}

export function BentoCard({ className, ...props }: ComponentProps<"article">) {
  return (
    <article
      className={cn(
        "relative min-w-0 overflow-hidden rounded-[20px] border border-border bg-background p-6",
        className,
      )}
      {...props}
    />
  );
}
