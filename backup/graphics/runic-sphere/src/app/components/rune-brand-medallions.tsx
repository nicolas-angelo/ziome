import { IconBrandGithub, IconMcp } from "@tabler/icons-react";
import { LinearIcon } from "@/components/icons/linear";

import {
  BRAND_ORBIT_RADIUS,
  BRAND_RADIUS,
  BRAND_STROKE,
  RUNE_BRAND_ANGLES,
} from "./runic-geometry";

const brands = [
  { name: "GitHub", Icon: IconBrandGithub, size: 40 },
  { name: "Linear", Icon: LinearIcon, size: 36 },
  { name: "MCP", Icon: IconMcp, size: 44 },
].map((brand, index) => {
  const angle = (RUNE_BRAND_ANGLES[index] * Math.PI) / 180;
  return {
    ...brand,
    x: Number((BRAND_ORBIT_RADIUS * Math.cos(angle)).toFixed(3)),
    y: Number((BRAND_ORBIT_RADIUS * Math.sin(angle)).toFixed(3)),
  };
});

export function RuneBrandMedallions() {
  return (
    <svg className="rune-brand-layer" viewBox="0 0 600 600" aria-hidden="true">
      <g transform="translate(300 300)">
        <g className="rune-brand-orbit">
          {brands.map(({ name, Icon, x, y, size }) => (
            <g key={name} transform={`translate(${x} ${y})`}>
              <g className="rune-brand-medallion" data-brand={name}>
                <circle
                  r={BRAND_RADIUS}
                  fill="var(--background)"
                  stroke="var(--rune-energy)"
                  strokeWidth={BRAND_STROKE}
                  strokeOpacity=".8"
                />
                <circle
                  r={BRAND_RADIUS - 5}
                  fill="none"
                  stroke="var(--rune-energy)"
                  strokeOpacity=".4"
                  strokeWidth="1"
                />
                <Icon
                  className="rune-brand-icon"
                  x={-size / 2}
                  y={-size / 2}
                  width={size}
                  height={size}
                />
              </g>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
