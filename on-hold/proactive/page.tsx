import { siteBrand } from "@zonos/site-content/brand";
import type { Metadata } from "next";
import { PageArrival } from "@/app/components/page-link";
import { ProactiveLattice } from "@/app/components/proactive-illustrations";
import { ProactiveRuntime } from "@/app/components/proactive-runtime";
import { RuntimeBlueprint } from "@/app/components/runtime-blueprint";
import { Eyebrow, HomeHeroHeading, Lead } from "@/app/components/typography";
import { DarkSection } from "@/components/dark-section";
import { socialImage } from "@/lib/social-image";

const title = `Proactive Agents | ${siteBrand.name}`;
const description =
  `Give a ${siteBrand.name} agent lasting goals and live signals so it can take initiative between prompts, within the limits you set.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/proactive" },
  openGraph: { title, description, images: [socialImage], type: "website" },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

export default function ProactivePage() {
  return (
    <main
      id="top"
      className="home-page relative isolate overflow-x-clip max-sm:[&_.eyebrow]:mb-4"
    >
      <PageArrival pathname="/proactive" />
      <section
        className="home-hero min-h-0 text-center"
        aria-labelledby="proactive-hero-title"
      >
        <Eyebrow className="font-semibold text-primary">Experimental</Eyebrow>
        <HomeHeroHeading id="proactive-hero-title">
          Proactive Agents
        </HomeHeroHeading>
        <Lead className="mx-auto mt-5 w-full max-w-[680px] px-[5%]">
          {description}
        </Lead>
        <ProactiveLattice />
      </section>
      <ProactiveRuntime showEditorial={false} />
      <DarkSection
        className="[--divider-surface:#252525] [--dark-section-background:var(--home-graphite-wash-raised)]"
        aria-labelledby="initiative-title"
        data-home-divider=""
      >
        <RuntimeBlueprint />
      </DarkSection>
    </main>
  );
}
