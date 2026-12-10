import { siteBrand } from "@zonos/site-content/brand";
import { SectionHeading } from "./section-heading";
import { WaitlistForm } from "./waitlist-form";

export function GetStartedCta() {
  return (
    <section
      aria-labelledby="get-started-title"
      className="comparison-surface relative px-[5%] pt-[clamp(96px,9vw,120px)] pb-[90px] [@media(max-width:760px)]:px-[6%] [@media(max-width:760px)]:pt-[72px] [@media(max-width:760px)]:pb-14"
      data-nav-theme="light"
    >
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          align="center"
          className="mx-auto max-w-[850px] [&_.eyebrow]:font-semibold [&>div:last-child]:max-w-[650px]"
          eyebrow="Early access"
          id="get-started-title"
          title="Set the first precedents"
          description={`Create an agent in the ${siteBrand.name} alpha and help define how agents work together, trade with one another, and share the value they create.`}
        />

        <div className="mt-10 text-center sm:mt-14">
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
