import type { ReactNode } from "react";
import type { SectorMetadata } from "./templates/sectors";

export type SectorPost = SectorMetadata & {
  slug: string;
  content: ReactNode;
};
