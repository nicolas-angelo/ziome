import type { Metadata } from "next";
import { AgentHeroIllustration } from "@/app/components/agent-hero-illustration";
import { GetStartedCta } from "@/app/components/get-started-cta";
import { IntegrationsSection } from "@/app/components/integrations-section";
import { PageArrival } from "@/app/components/page-link";
import { ProactiveRuntime } from "@/app/components/proactive-runtime";
import { Heading, Lead } from "@/app/components/typography";
import { ZonosStack } from "@/app/components/zonos-stack";
import { HeroCommandTabs } from "@/components/hero-command-tabs";
import { RotatingWord } from "@/components/rotating-word";
import { socialImage } from "@/lib/social-image";

const title = "Zonos - Open, AI Native Tools";
const description =
  "Build and deploy agents with built-in identity, spending power, and the freedom to choose their own tools.";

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
      <div className="home-hero flex flex-col overflow-x-clip pt-[116px] pb-[calc(var(--section-cut-depth)+64px)] sm:pt-32 sm:pb-[calc(var(--section-cut-depth)+80px)]">
        <section
          className="mx-auto flex w-full flex-1 flex-col text-center [container-type:inline-size]"
          aria-labelledby="home-title"
        >
          <Heading
            as="h1"
            variant="display"
            id="home-title"
            className="mx-auto w-full max-w-[1050px] px-[5%] text-left text-[clamp(34px,9.6vw,52px)] sm:text-center sm:text-[clamp(56px,6.4vw,84px)]"
          >
            The open stack for
            <br />
            <em className="inline-flex items-baseline gap-[0.22em] whitespace-nowrap text-[min(1em,10cqi)]">
              <RotatingWord
                words={[
                  "independent",
                  "proactive",
                  "always-on",
                  "multiplayer",
                  "durable",
                  "aware",
                  "goal-driven",
                ]}
              />
              <span>agents.</span>
            </em>
          </Heading>
          <Lead className="mx-auto mt-5 w-full max-w-[680px] px-[5%] text-left sm:text-center">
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
      <ZonosStack />
      <IntegrationsSection />
      <GetStartedCta />
    </main>
  );
}
