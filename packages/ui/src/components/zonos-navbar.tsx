"use client";

import type { ComponentProps } from "react";
import { Navigation } from "./navbar";

export function ZonosNavbar(props: Pick<ComponentProps<typeof Navigation>, "pathname" | "Link" | "logo">) {
  return (
    <Navigation
      {...props}
      title="zonos"
      homeLabel="Zonos home"
      items={[
        { label: "Home", href: "/" },
        {
          label: "Resources",
          items: [
            { label: "Documentation", href: "/docs", icon: "m8 8-4 4 4 4m8-8 4 4-4 4m-3-12-2 16" },
            { label: "Blog", href: "/blog", icon: "M4 19V5h16v14H4Zm4-10h8m-8 5h5" },
          ],
        },
      ]}
      actions={[
        { label: "Sign In", href: "/sign-in", className: "nav-sign-in" },
        { label: "Early Access", href: "/early-access", className: "nav-access" },
      ]}
    />
  );
}
