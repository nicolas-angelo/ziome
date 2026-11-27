import type { Metadata } from "next";
import { AwakeningJourney } from "@/app/components/awakening-journey";
import { ConnectedWork } from "@/app/components/connected-work";
import { HarnessCard } from "@/app/components/harness-card";
import { PageArrival, PageLink } from "@/app/components/page-link";
import { ProjectCard, ProjectSection } from "@/app/components/project-section";
import { ScrollReveals } from "@/app/components/scroll-reveals";
import { SectionHeading } from "@/app/components/section-heading";
import { SectorCards } from "@/app/components/sector-sheets";
import { StoryAnimations } from "@/app/components/story-animations";
import { Lead } from "@/app/components/typography";
import { getContent } from "@/lib/content";
import { socialImage } from "@/lib/social-image";
export const metadata: Metadata = {
  alternates: { canonical: "/story" },
  title: "Our Story - Zonos",
  description:
    "Upgrade your workspace with AI-native tools built on reciprocal intelligence, each amplifying the capabilities of the entire stack.",
  openGraph: {
    title: "Our Story - Zonos",
    description:
      "Upgrade your workspace with AI-native tools built on reciprocal intelligence, each amplifying the capabilities of the entire stack.",
    siteName: "Zonos",
    images: [socialImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [socialImage],
    title: "Our Story - Zonos",
    description:
      "Upgrade your workspace with AI-native tools built on reciprocal intelligence, each amplifying the capabilities of the entire stack.",
  },
};
export default async function Page() {
  const sectors = await getContent("sectors");
  return (
    <>
      {"\n"}
      {"\n"}
      <main id="top" className="relative">
        <PageArrival pathname="/story" />
        {"\n"}
        <section className={"arrival"} aria-labelledby={"arrival-title"}>
          <div className="hero-grid" aria-hidden="true" />
          {"\n"}
          <div className={"arrival-shade"} aria-hidden={"true"}></div>
          {"\n"}
          <SectionHeading
            className="hero-copy"
            id="arrival-title"
            as="h1"
            variant="display"
            align="center"
            title={
              <>
                An Open System.
                <br />
                <em>A New Frontier.</em>
              </>
            }
            description="Upgrade your workspace with AI-native tools built on reciprocal intelligence, each amplifying the capabilities of the entire stack."
          />
          {"\n"}
          <div className="planet-stage [&[data-canvas-ready=true]_[data-planet-fallback]]:invisible">
            <img
              src="/assets/story-planet-static.svg"
              alt=""
              aria-hidden="true"
              data-planet-fallback
              className="absolute top-1/2 left-1/2 h-auto w-[82%] max-w-[440px] -translate-x-1/2 -translate-y-1/2"
            />
            <canvas
              id={"field"}
              role={"img"}
              aria-label={
                "A stylized shaded globe with engraved cartographic lines and dots orbiting a separate outer border"
              }
            ></canvas>
          </div>
          {"\n"}
          <div className={"arrival-foot"}>
            <a className={"begin-story"} href={"#discovery"}>
              {"EXPLORE "}
              <span>{"\u2193"}</span>
            </a>
          </div>
          {"\n"}
        </section>
        {"\n\n"}
        <section
          className="departure-intro chapter max-sm:pb-7"
          id="discovery"
          aria-labelledby="departure-title"
        >
          <div className="chapter-rule">
            <span>II / A WORLD OF OUR OWN</span>
          </div>
          <div className="departure-copy">
            <SectionHeading
              id="departure-title"
              eyebrow="THE COST OF COMPROMISE"
              title={
                <>
                  We’d mistaken
                  <br />
                  <em>their limits for ours.</em>
                </>
              }
              description="AI promised a new frontier. Instead, we found ourselves at war with the very instruments meant to take us there."
            />
            <p className="departure-summary">
              Our ambition was slowly shrinking to fit the walls of a borrowed
              architecture. We began questioning the new normal we’d accepted.
            </p>
            <p className="departure-summary" data-journey-start>
              There had to be a better way.
              <br />
              So we set out to build it ourselves.
            </p>
            <PageLink
              href="/philosophy"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              Read more <span aria-hidden="true">↗</span>
            </PageLink>
            <AwakeningJourney />
          </div>
        </section>
        <section
          id={"awakening"}
          className={"encounter chapter pb-0 max-sm:mt-6"}
          aria-labelledby={"encounter-title"}
        >
          {"\n"}
          <div className="awakening-track">
            <div className="awakening-pin">
              <div className={"chapter-rule"}>
                <span>{"III / THE AWAKENING"}</span>
              </div>
              {"\n"}
              <div
                className="birth-scene rune-awakening"
                role="img"
                aria-label="A geometric seal holds the Zonos symbol. A burst of mint light fragments the seal, releasing Zonos into a floating presence."
              >
                <div className="rune-aura" aria-hidden="true" />
                <svg
                  className="rune-stone"
                  viewBox="0 0 140 140"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="rounded-seal"
                      d="M61 12Q70 7 79 12L116 34Q125 39 125 50V90Q125 101 116 106L79 128Q70 133 61 128L24 106Q15 101 15 90V50Q15 39 24 34Z"
                    />
                    <clipPath id="seal-cut-1">
                      <path d="M0 0H140V70L0 0Z" />
                    </clipPath>
                    <clipPath id="seal-cut-2">
                      <path d="M0 0 140 70H0Z" />
                    </clipPath>
                    <clipPath id="seal-cut-3">
                      <path d="M0 70H140V140Z" />
                    </clipPath>
                    <clipPath id="seal-cut-4">
                      <path d="M0 70 140 140H0Z" />
                    </clipPath>
                  </defs>
                  <g className="rune-fragment">
                    <g clipPath="url(#seal-cut-1)">
                      <use href="#rounded-seal" />
                    </g>
                  </g>
                  <g className="rune-fragment">
                    <g clipPath="url(#seal-cut-2)">
                      <use href="#rounded-seal" />
                    </g>
                  </g>
                  <g className="rune-fragment">
                    <g clipPath="url(#seal-cut-3)">
                      <use href="#rounded-seal" />
                    </g>
                  </g>
                  <g className="rune-fragment">
                    <g clipPath="url(#seal-cut-4)">
                      <use href="#rounded-seal" />
                    </g>
                  </g>
                  <use className="seal-ring" href="#rounded-seal" />
                </svg>

                <div className="rune-burst" aria-hidden="true" />
                <div className="rune-shockwave" aria-hidden="true" />
                <div className="rune-sparks" aria-hidden="true">
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
                    (angle) => (
                      <span key={angle} style={{ rotate: `${angle}deg` }} />
                    ),
                  )}
                </div>
                <div className="rune-beam" aria-hidden="true" />
                <span className="birth-mark rune-mark" aria-hidden="true" />
              </div>
              <SectionHeading
                className="encounter-intro reveal"
                id="encounter-title"
                layout="split"
                title={
                  <>
                    Meet <em>Zonos</em>
                  </>
                }
                description="Intelligence we can build around."
              >
                <div className="encounter-traits">
                  <span>INITIATIVE</span>
                  <span>CONTINUITY</span>
                  <span>AWARENESS</span>
                </div>
              </SectionHeading>
              {"\n"}
            </div>
          </div>
          <div className={"philosophy-reading"}>
            <div className="max-w-[620px]">
              <Lead className="mt-0">Zonos was the first spark.</Lead>
              <Lead>
                We built Zonos for autonomy. To recognize signals, take
                initiative, and carry work forward without waiting to be asked.
              </Lead>
              <Lead>
                New paths opened across our workspace. Each connection brought
                more tools, more knowledge, and another reason to rethink the
                software around it.
              </Lead>
              <Lead>
                The experiments converged. A larger system took shape, with
                Zonos at its core.
              </Lead>
            </div>
          </div>
          {"\n"}
        </section>
        {"\n"}
        <ProjectSection
          id="projects"
          chapter="IV / THE LAB"
          eyebrow="THE AMPLIFIER EFFECT"
          title={
            <>
              Each tool contributes.
              <br />
              <em>The entire stack advances.</em>
            </>
          }
          description="We’re forging individual tools from first principles—and discovering what they can become together."
          introduction={
            <p className="departure-summary m-0">
              These projects are working experiments in that possibility.
            </p>
          }
        >
          <ProjectCard
            id="project-harness"
            label="THE AGENT"
            title="Zonos"
            cta="Meet Zonos"
            href="/story#awakening"
            media={<HarnessCard />}
            description="An open agent harness that runs in the background, listening for signals and taking action when it matters. Connects to over 2000 apps."
          />
          <ProjectCard
            id="project-browser"
            label="THE BROWSER"
            title="Roam"
            cta="Coming Soon"
            image="/assets/project-browser-tile.svg?v=matte-glow-6"
            imageAlt="An abstract globe in muted green inside a rounded square"
            description="A browser built for Zonos and other agents as first-class citizens, with native access to tabs, session management and automation controls."
          />
          <ProjectCard
            id="project-cloud"
            label="THE CLOUD"
            title="Astros"
            cta="Coming Soon"
            image="/assets/project-cloud.svg?v=astros-mark-3"
            imageAlt="The Astros logo inside a matte rounded badge"
            description="Run remote sessions in cloud sandboxes, manage integrations, and access unlimited models through a unified gateway."
          />
        </ProjectSection>
        {"\n\n"}
        <ConnectedWork />
        <section
          id={"world"}
          className={"sectors chapter"}
          aria-labelledby={"world-title"}
        >
          <div className="sector-intro-track">
            <div className="sector-intro-pin">
              <div className={"chapter-rule"}>
                <span>{"VI / THE SECTORS"}</span>
              </div>
              <SectionHeading
                className="sectors-heading"
                id="world-title"
                eyebrow="CHARTED ALONG THE WAY"
                title={
                  <>
                    Every discovery
                    <br />
                    <em>opens another door.</em>
                  </>
                }
                description={
                  <>
                    Each sector marks ground we’ve explored and holds what we
                    found there.
                    <br />
                    Step inside for discoveries, ideas, useful knowledge, and
                    things made simply to play. Follow a connection. Find
                    something worth bringing back.
                  </>
                }
              />
            </div>
          </div>
          <div className={"sector-controls"}>
            <button
              type={"button"}
              className={"sector-prev"}
              aria-label={"Previous sector"}
            >
              <svg aria-hidden="true" viewBox={"0 0 24 24"}>
                <path d={"m14 6-6 6 6 6"}></path>
              </svg>
            </button>
            <button
              type={"button"}
              className={"sector-next"}
              aria-label={"Next sector"}
            >
              <svg aria-hidden="true" viewBox={"0 0 24 24"}>
                <path d={"m10 6 6 6-6 6"}></path>
              </svg>
            </button>
          </div>
          <SectorCards sectors={sectors} />
          <div className={"sector-footer"}>
            <span className={"sector-position"} aria-live={"polite"}>
              {"01 / 04"}
            </span>
            <div className={"sector-progress"} aria-hidden={"true"}>
              <span></span>
            </div>
          </div>
        </section>
        {"\n\n"}

        {"\n\n"}
      </main>
      {"\n"}
      {"\n\n\n\n\n"}
      <ScrollReveals />
      <StoryAnimations />
    </>
  );
}
