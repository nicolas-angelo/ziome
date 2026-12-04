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
          title="Try Zonos"
          description="Take Zonos for a test drive on a project of your own. Join the alpha for access to the Agents SDK and Zonos Cloud."
        />

        <div className="mt-10 text-center sm:mt-14">
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
