"use client";

import { siteBrand } from "@zonos/site-content/brand";
import type { ComponentProps } from "react";
import { BrandLogo } from "./brand-logo";
import { Navigation } from "./navbar";

export function ZonosNavbar(props: Pick<ComponentProps<typeof Navigation>, "pathname" | "Link">) {
  return (
    <Navigation
      {...props}
      homeLabel={`${siteBrand.name} home`}
      logo={<BrandLogo />}
      items={[
        /*
        { label: "Home", href: "/" },
        {
          label: "Resources",
          items: [
            // { label: "Documentation", href: "/docs", icon: "m8 8-4 4 4 4m8-8 4 4-4 4m-3-12-2 16" },
            { label: "Blog", icon: "M4 19V5h16v14H4Zm4-10h8m-8 5h5" },
          ],
        },
        */
      ]}
      actions={[
        /*
        { label: "Sign In", href: "/sign-in", className: "nav-sign-in" },
        { label: "Early Access", href: "/early-access", className: "nav-access" },
        */
      ]}
    />
  );
}
