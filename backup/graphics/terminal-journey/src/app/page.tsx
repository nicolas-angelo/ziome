import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { socialImage } from "@/lib/social-image";
import { NervousSystemHero } from "./components/nervous-system-hero";
import { PageArrival } from "./components/page-link";
import { ProactiveRuntime } from "./components/proactive-runtime";
import { Heading, Lead } from "./components/typography";

const title = "Zonos - Open, AI Native Tools";
const description =
  "Spend less time steering and more time shipping with proactive agents on a signal-driven network.";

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
    <main id="top" className="home-page relative isolate overflow-hidden">
      <PageArrival pathname="/" />
      <div className="home-hero flex flex-col pt-[116px] pb-5 sm:pt-32 sm:pb-8">
        <section
          className="mx-auto flex w-full flex-1 flex-col text-center"
          aria-labelledby="home-title"
        >
          <Heading
            as="h1"
            variant="display"
            id="home-title"
            className="mx-auto max-w-[1050px] px-[5%] text-[clamp(32px,8.8vw,48px)] sm:text-[clamp(52px,5.8vw,76px)]"
          >
            Your agent just got
            <br />
            <em>a nervous system.</em>
          </Heading>
          <Lead className="mx-auto mt-5 max-w-[680px] px-[5%]">
            {description}
          </Lead>
          <div className="mt-6 flex justify-center px-[5%]">
            <Button className="border-transparent bg-[color-mix(in_srgb,var(--primary)_88%,var(--background))] font-medium hover:bg-primary">
              Request Alpha Access →
            </Button>
          </div>
          <NervousSystemHero />
        </section>
      </div>
      <ProactiveRuntime />
    </main>
  );
}
