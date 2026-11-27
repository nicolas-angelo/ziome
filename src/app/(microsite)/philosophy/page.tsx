import type { Metadata } from "next";
import Link from "next/link";
import { PageArrival } from "@/app/components/page-link";
import { SectionHeading } from "@/app/components/section-heading";
import { socialImage } from "@/lib/social-image";

const title = "Philosophy - Zonos";
const description =
  "Why we chose to build our own foundations, and what becomes possible when the tools can change with the work.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/philosophy" },
  openGraph: { title, description, type: "article", images: [socialImage] },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

export default function PhilosophyPage() {
  return (
    <main className="mx-auto max-w-[740px] px-6 pt-[140px] pb-20 sm:pt-[180px] sm:pb-28">
      <PageArrival pathname="/philosophy" />
      <Link
        href="/story#discovery"
        className="mb-10 inline-flex min-h-11 items-center gap-2 text-sm text-label hover:text-primary"
      >
        <span aria-hidden="true">←</span> Back to the story
      </Link>
      <article aria-labelledby="philosophy-title">
        <SectionHeading
          id="philosophy-title"
          as="h1"
          eyebrow="THE COST OF COMPROMISE"
          title={
            <>
              Mistaking
              <br />
              <em>their limits for ours.</em>
            </>
          }
          description="AI promised a new frontier. Instead, we found ourselves at war with the very instruments meant to take us there."
        />
        <p className="departure-summary">
          <em>It started with the agents.</em>
        </p>
        <p className="departure-summary">
          We trusted off-the-shelf harnesses to carry our ambitions forward. But
          beneath their capabilities sat someone else’s convictions—assumptions
          embedded in the context, the tools, and the execution itself.
        </p>
        <p className="departure-summary">
          The further we pushed, the harder those assumptions pressed back.
        </p>
        <p className="departure-summary">
          When we couldn’t change the behavior, we tried to steer around it.
          Prompts became negotiations. Skills became overrides. Each workaround
          added another layer of complexity.
        </p>
        <p className="departure-summary">
          <strong className="font-semibold">
            Our ambition was slowly shrinking to fit the walls of a borrowed
            architecture.
          </strong>
        </p>
        <p className="departure-summary">
          We began questioning the new normal we’d accepted.
        </p>
        <p className="departure-summary">
          <em>
            What happens when we stop spending energy trying to outsmart our own
            stack?
          </em>
        </p>
        <p className="departure-summary">
          <em>
            How much friction would vanish if the foundation were ours to
            change?
          </em>
        </p>
        <p className="departure-summary">
          There had to be a better way.
          <br />
          So we set out to build it ourselves.
        </p>
      </article>
      <Link href="/story#awakening" className="story-cta mt-8">
        Meet Zonos <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
