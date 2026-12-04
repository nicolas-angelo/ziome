import type { Metadata } from "next";
import { Suspense } from "react";
import { AgentHeroIllustration } from "@/app/components/agent-hero-illustration";
import { BlogGallery } from "@/app/components/blog-gallery";
import { GetStartedCta } from "@/app/components/get-started-cta";
import { IntegrationsSection } from "@/app/components/integrations-section";
import { PageArrival } from "@/app/components/page-link";
import { ProactiveCallout } from "@/app/components/proactive-callout";
import { ProactiveRuntime } from "@/app/components/proactive-runtime";
import { HomeHeroHeading, Lead } from "@/app/components/typography";
import { ZonosStack } from "@/app/components/zonos-stack";
import { HeroCommandTabs } from "@/components/hero-command-tabs";
import { socialImage } from "@/lib/social-image";

const title = "Zonos - Open, AI Native Tools";
const description =
  "Skip months of building from zero. Give your agents everything they need to operate on their own.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    siteName: "Zonos",
    images: [socialImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

export default function HomePage() {
  return (
    <main
      id="top"
      className="home-page relative isolate overflow-x-clip max-sm:[&_.eyebrow]:mb-4"
    >
      <PageArrival pathname="/" />
      <div className="home-hero flex flex-col overflow-x-clip">
        <section
          className="mx-auto flex w-full flex-1 flex-col text-center"
          aria-labelledby="home-title"
        >
          <HomeHeroHeading id="home-title" className="text-left sm:text-center [&_em]:italic">
            Build the agent{" "}
            <em className="block">you wish existed</em>
          </HomeHeroHeading>
          <Lead className="mx-auto mt-5 w-full max-w-[740px] px-[5%] text-left sm:text-center sm:text-balance">
            {description}
          </Lead>
          <div
            id="sdk-quickstart"
            className="mt-6 flex scroll-mt-24 flex-col items-start gap-5 px-[5%] sm:items-center"
          >
            <HeroCommandTabs />
          </div>
          <AgentHeroIllustration />
        </section>
      </div>
      <ProactiveRuntime />
      <ProactiveCallout />
      <ZonosStack />
      <Suspense fallback={null}>
        <BlogGallery />
      </Suspense>
      <IntegrationsSection />
      <GetStartedCta />
    </main>
  );
}
