import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@zonos/ui/lib/utils";

export function Eyebrow({
  className,
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      {...props}
      className={cn(
        "eyebrow mt-0 mb-6 font-[family-name:var(--font-label)] text-[11px]/[1.7] tracking-[1.5px] text-label uppercase",
        className,
      )}
    />
  );
}
export function Heading({
  as: Tag = "h2",
  variant = "section",
  className,
  children,
  id,
}: {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  variant?: "display" | "section";
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "m-0 font-sans font-medium text-balance [&_em]:text-primary [&_em]:not-italic",
        variant === "display"
          ? "text-[clamp(47px,10.6vw,66px)] leading-[1.06] tracking-[-0.045em] sm:text-[clamp(64px,7.8vw,113px)]"
          : "text-[length:var(--section-heading-size,34px)] leading-[1.12] tracking-[-0.035em] sm:text-[clamp(34px,4.2vw,56px)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function HomeHeroHeading({
  className,
  ...props
}: Omit<Parameters<typeof Heading>[0], "as" | "variant">) {
  return (
    <Heading
      {...props}
      as="h1"
      variant="display"
      className={cn(
        "mx-auto w-full max-w-[1050px] px-[5%] text-[clamp(34px,9.6vw,52px)] sm:text-[clamp(56px,6.4vw,84px)]",
        className,
      )}
    />
  );
}

export function Lead({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      {...props}
      data-section-description
      className={cn(
        "mt-[26px] mb-0 text-base/[1.75] font-normal text-muted-foreground sm:text-[19px]/[1.75]",
        className,
      )}
    />
  );
}
