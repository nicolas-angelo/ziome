import { CardMedia } from "@zonos/ui/components/card";
import type { SectorPost } from "@/lib/content/types";
import { BadgeList } from "./badge-list";
import { SectorCard } from "./sector-card";
import { Heading, Lead } from "./typography";

export function SectorArticle({
  sector,
  next,
}: {
  sector: SectorPost;
  next: SectorPost;
}) {
  return (
    <article>
      <CardMedia fade className="h-[clamp(220px,36svh,430px)] w-full">
        <img src={sector.image} alt={sector.imageAlt} />
      </CardMedia>
      <div className="m-auto max-w-[820px] px-6 pt-8 pb-[calc(40px+env(safe-area-inset-bottom))] sm:px-10 sm:pt-12 sm:pb-[60px]">
        <p className="mt-0 mb-5 font-mono text-[10px] tracking-[1.4px] text-brand">
          SECTOR / {String(sector.sectorNumber).padStart(2, "0")}
        </p>
        <BadgeList tags={sector.tags} />
        <Heading
          as="h1"
          className="my-6 text-[clamp(34px,5vw,58px)] leading-[1.1] tracking-[-1.8px]"
        >
          {sector.name}
        </Heading>
        <Lead className="text-lg/[1.8] text-foreground sm:text-xl/[1.8]">
          {sector.blurb}
        </Lead>
        <div className="mt-10 border-0 border-t border-solid border-border pt-6">
          {sector.content}
        </div>
        <p className="mt-10 font-mono text-[10px]/[1.7] tracking-[1.4px] text-brand">
          NEXT SECTOR / CONTINUE EXPLORING
        </p>
        <SectorCard sector={next} variant="compact" />
      </div>
    </article>
  );
}
