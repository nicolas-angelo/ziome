import Link from "next/link";
import type { ReactNode } from "react";
import { Card, CardContent, CardMedia } from "@zonos/ui/components/card";
import { Badge } from "./badge";
import { SectionHeading } from "./section-heading";

export function ProjectSection({
  id,
  chapter,
  eyebrow,
  title,
  description,
  introduction,
  children,
  columns = 3,
  closing,
}: {
  id: string;
  chapter: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  introduction?: ReactNode;
  children: ReactNode;
  columns?: 2 | 3;
  closing?: ReactNode;
}) {
  return (
    <section
      id={id}
      className="projects chapter"
      aria-labelledby={`${id}-title`}
    >
      <div className="chapter-rule">
        <span>{chapter}</span>
      </div>
      <SectionHeading
        className={`projects-heading reveal ${introduction ? "mb-4 sm:mb-5" : ""}`}
        id={`${id}-title`}
        layout="split"
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      {introduction && (
        <div className="mb-8 max-w-[740px] sm:mb-10">{introduction}</div>
      )}
      <div
        className={`grid grid-cols-1 gap-5 ${columns === 2 ? "min-[641px]:grid-cols-2" : "min-[641px]:grid-cols-2 min-[1024px]:grid-cols-3"}`}
      >
        {children}
      </div>
      {closing && (
        <p className="mt-8 mb-0 max-w-[850px] text-sm/[1.8] text-muted-foreground sm:mt-10 sm:text-base/[1.8]">
          {closing}
        </p>
      )}
    </section>
  );
}

export function ProjectCard({
  id,
  label,
  title,
  description,
  image,
  imageAlt,
  media,
  cta = "PROJECT PAGE FORTHCOMING",
  href,
}: {
  id: string;
  label: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  media?: ReactNode;
  cta?: string;
  href?: string;
}) {
  return (
    <Card
      id={id}
      className="project-card reveal rounded-[14px] min-[641px]:rounded-[15px]"
    >
      {media ?? (
        <CardMedia className="project-image">
          <img src={image} alt={imageAlt ?? ""} />
        </CardMedia>
      )}
      <CardContent className="project-copy p-[25px] min-[641px]:px-6 min-[641px]:py-[26px]">
        <Badge className="mb-4 self-start">{label}</Badge>
        <h3>{title}</h3>
        <p className="max-[641px]:text-base">{description}</p>
        {href ? (
          <Link
            href={href}
            className="project-status uppercase transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring max-[641px]:min-h-11 max-[641px]:text-xs"
          >
            {cta} <span aria-hidden="true">↗</span>
          </Link>
        ) : (
          <span className="project-status uppercase max-[641px]:text-xs">
            {cta}
          </span>
        )}
      </CardContent>
    </Card>
  );
}
