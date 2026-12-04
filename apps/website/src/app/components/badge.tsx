import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@zonos/ui/lib/utils";

const badgeVariants = cva(
  "inline-flex max-w-full shrink-0 items-center overflow-hidden text-ellipsis whitespace-nowrap rounded-md border border-solid font-mono text-[10px]/4 tracking-[0.65px] uppercase",
  {
    variants: {
      variant: {
        default:
          "border-border bg-[color-mix(in_srgb,var(--brand)_6%,var(--card))] px-[9px] py-[5px] text-brand",
        overlay:
          "border-brand/30 bg-background/80 px-[11px] py-[7px] text-foreground backdrop-blur-md",
        new: "border-primary/30 bg-primary/10 px-[5px] text-[9px]/[14px] font-semibold text-primary",
      },
    },
    defaultVariants: { variant: "default" },
  },
);
export function Badge({
  variant,
  className,
  ...props
}: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span {...props} className={cn(badgeVariants({ variant }), className)} />
  );
}
