import type { ComponentProps } from "react";
import { RouteSheet } from "./routed-sheets";
import { SectorArticle } from "./sector-article";

type SectorViewProps = ComponentProps<typeof SectorArticle>;

export function SectorPageView(props: SectorViewProps) {
  return (
    <main className="mx-auto max-w-[1120px] pt-[100px] max-sm:pt-[82px]">
      <SectorArticle {...props} />
    </main>
  );
}

export function SectorSheetView(props: SectorViewProps) {
  const { sector } = props;
  return (
    <RouteSheet
      href={`/sectors/${sector.slug}`}
      title={sector.name}
      description={sector.blurb}
    >
      <SectorArticle {...props} />
    </RouteSheet>
  );
}
