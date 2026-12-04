import type { ReactNode } from "react";
import { cn } from "@zonos/ui/lib/utils";
import { Eyebrow, Heading, Lead } from "./typography";

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  as = "h2",
  variant = "section",
  layout = "stacked",
  align = "left",
  className = "",
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  as?: "h1" | "h2" | "h3";
  variant?: "display" | "section";
  layout?: "stacked" | "split";
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "min-w-0",
        layout === "split" &&
          "sm:grid sm:grid-cols-[1.1fr_1fr] sm:items-end sm:gap-[55px]",
        align === "center" && "text-center",
        className,
      )}
    >
      <div className="min-w-0">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Heading id={id} as={as} variant={variant}>
          {title}
        </Heading>
      </div>
      {(description || children) && (
        <div
          className={cn(
            "min-w-0 max-w-[620px]",
            align === "center" && "mx-auto max-w-[550px]",
            layout === "split" && "sm:[&>p]:mt-0",
          )}
        >
          {description && <Lead>{description}</Lead>}
          {children}
        </div>
      )}
    </div>
  );
}
