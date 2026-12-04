import type { ComponentProps } from "react";
import { ZonosIcon } from "@/components/icons/zonos";
import { cn } from "@zonos/ui/lib/utils";
import { PageLink } from "./page-link";

/** Shared Zonos identity for navigation and footer. */
export function Brand({
  className,
  ...props
}: Omit<ComponentProps<typeof PageLink>, "href">) {
  return (
    <PageLink
      href="/"
      aria-label="Zonos home"
      {...props}
      className={cn("brand", className)}
    >
      <ZonosIcon className="h-[1.16cap] w-auto shrink-0 text-primary" />
      <span>zonos</span>
    </PageLink>
  );
}
