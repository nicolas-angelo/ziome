import type { SectorPost } from "@/lib/content/types";
import { SectorCard } from "./sector-card";

export function SectorCards({ sectors }: { sectors: SectorPost[] }) {
  return (
    <section
      className="sector-track"
      aria-roledescription="carousel"
      aria-label="Explore the sectors"
    >
      {sectors.map((sector) => (
        <SectorCard sector={sector} key={sector.slug} linked={false} />
      ))}
    </section>
  );
}
