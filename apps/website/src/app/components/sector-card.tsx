import Link from "next/link";
import type { ComponentProps } from "react";
import {
  CardContent,
  CardFooter,
  CardMedia,
  cardVariants,
} from "@zonos/ui/components/card";
import type { SectorPost } from "@/lib/content/types";
import { cn } from "@zonos/ui/lib/utils";
import { Badge } from "./badge";
import { BadgeList } from "./badge-list";

type SectorCardProps = Omit<ComponentProps<typeof Link>, "href"> & {
  sector: SectorPost;
  variant?: "default" | "compact";
  linked?: boolean;
};

/** Real links provide canonical URLs and native open-in-new-tab behavior. */
export function SectorCard({
  sector,
  variant = "default",
  linked = true,
  className,
  ...props
}: SectorCardProps) {
  if (variant === "compact")
    return (
      <Link
        href={`/sectors/${sector.slug}`}
        scroll={false}
        {...props}
        className={cn(
          "mt-5 flex w-full cursor-pointer items-center gap-[14px] rounded-[20px] border border-solid border-border bg-background p-3 text-left text-foreground hover:border-ring sm:gap-5 sm:p-4",
          className,
        )}
      >
        <img
          className="h-[100px] w-[85px] shrink-0 rounded-xl object-cover sm:h-[110px] sm:w-[120px]"
          src={sector.image}
          alt=""
        />
        <span className="min-w-0">
          <small className="block font-mono text-[9px] tracking-[1px] text-brand">
            SECTOR / {String(sector.sectorNumber).padStart(2, "0")}
          </small>
          <strong className="my-2.5 block text-[19px] font-medium sm:text-[22px]">
            {sector.name}
          </strong>
          <span className="hidden text-[13px]/[1.6] text-muted-foreground sm:block">
            {sector.summary}
          </span>
        </span>
        <span className="ml-auto text-[22px] text-primary" aria-hidden="true">
          ↗
        </span>
      </Link>
    );
  const cardClassName = cn(
    cardVariants.default,
    "sector-card group flex min-w-0 shrink-0 basis-[92%] snap-start flex-col items-stretch justify-start self-start p-0 text-left font-sans transition-colors min-[601px]:basis-[60%] min-[901px]:basis-[46%]",
    linked && "hover:border-ring",
    className,
  );
  const content = (
    <>
      <CardMedia
        fade
        className="sector-image aspect-[1.45] min-[601px]:aspect-[1.6]"
      >
        <img
          className="brightness-85 saturate-75 transition-transform duration-1000 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
          src={sector.image}
          alt=""
          loading="lazy"
        />
        <Badge
          variant="overlay"
          className="absolute top-[18px] left-[18px] z-1"
        >
          SECTOR / {String(sector.sectorNumber).padStart(2, "0")}
        </Badge>
      </CardMedia>
      <CardContent className="sector-content shrink-0 px-[21px] pt-[23px] pb-[18px] min-[601px]:px-6 min-[601px]:pt-6 min-[901px]:px-7 min-[901px]:pt-7">
        <BadgeList tags={sector.tags} rows={1} compact />
        <h3 className="mt-0 mb-[15px] text-[27px] font-medium tracking-[-1px] text-foreground min-[601px]:text-[26px] min-[901px]:text-[29px]">
          {sector.name}
        </h3>
        <p className="mt-0 mb-[22px] line-clamp-2 min-h-[3.3em] max-w-none text-base/[1.65] text-muted-foreground">
          {sector.summary}
        </p>
        <CardFooter className="sector-status font-mono text-[10px]/[1.8] tracking-[1px] text-label">
          <span className="size-1 rounded-full bg-brand" />
          {linked ? "EXPLORE SECTOR" : "COMING SOON"}
          {linked && <span aria-hidden="true">↗</span>}
        </CardFooter>
      </CardContent>
    </>
  );
  if (!linked) {
    return <article className={cardClassName}>{content}</article>;
  }
  return (
    <Link
      href={`/sectors/${sector.slug}`}
      scroll={false}
      aria-label={`Explore ${sector.name}`}
      {...props}
      className={cardClassName}
    >
      {content}
    </Link>
  );
}
