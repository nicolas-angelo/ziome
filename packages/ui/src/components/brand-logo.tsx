import { siteBrand } from "@zonos/site-content/brand";
import type { CSSProperties } from "react";

export function BrandLogo({ className }: { className?: string }) {
  const { src, lightSrc, aspectRatio, tint } = siteBrand.logo;
  const image = `url(${JSON.stringify(src)})`;
  const lightImage = `url(${JSON.stringify(lightSrc)})`;
  const style: CSSProperties & { "--brand-logo-on-light": string } = {
    aspectRatio,
    "--brand-logo-on-light": lightImage,
    ...(tint
      ? { backgroundColor: "currentColor", mask: `${image} center / contain no-repeat` }
      : { background: `var(--brand-logo-image, ${image}) center / contain no-repeat` }),
  };

  return (
    <span
      aria-hidden="true"
      className={className}
      data-brand-logo=""
      style={style}
    />
  );
}
