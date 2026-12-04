import { Swipeable } from "@/components/swipeable";
import type { SectorPost } from "@/lib/content/types";
import { SectorCard } from "./sector-card";

export function SectorCards({ sectors }: { sectors: SectorPost[] }) {
  return (
    <Swipeable label="Explore the sectors" itemLabel="sector">
      {sectors.map((sector) => (
        <SectorCard sector={sector} key={sector.slug} linked={false} />
      ))}
    </Swipeable>
  );
}
