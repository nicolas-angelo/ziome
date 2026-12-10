import { siteBrand } from "@zonos/site-content/brand";
import { BrandLogo } from "@zonos/ui/components/brand-logo";
import type { ComponentProps } from "react";
import { cn } from "@zonos/ui/lib/utils";
import { PageLink } from "./page-link";

/** Shared brand identity for navigation and footer. */
export function Brand({
  className,
  ...props
}: Omit<ComponentProps<typeof PageLink>, "href">) {
  return (
    <PageLink
      href="/"
      aria-label={`${siteBrand.name} home`}
      {...props}
      className={cn("brand", className)}
    >
      <BrandLogo />
    </PageLink>
  );
}
