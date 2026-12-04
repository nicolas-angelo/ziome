import type { SVGProps } from "react";

export function SidebarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <rect x="6" y="6" width="4" height="12" rx="1.2" fill="currentColor" />
    </svg>
  );
}
