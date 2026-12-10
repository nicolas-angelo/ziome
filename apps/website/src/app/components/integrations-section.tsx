// import { IconArrowUpRight } from "@tabler/icons-react";
import { BentoCard } from "@/components/ui/bento";
import { SectionHeading } from "./section-heading";
import { SignalsVisual } from "./zonos-stack";

export function IntegrationsSection() {
  return (
    <section
      className="comparison-surface relative px-[5%] pt-[clamp(96px,9vw,120px)] pb-12 [@media(max-width:760px)]:px-[6%] [@media(max-width:760px)]:pb-0"
      data-home-divider=""
      data-nav-theme="light"
      aria-labelledby="integrations-title"
    >
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          align="center"
          className="[&_.eyebrow]:font-semibold"
          eyebrow="400+ NATIVE INTEGRATIONS"
          id="integrations-title"
          title="Where people and agents work together"
          description="Agents collaborate with peers and people across the tools they already use."
        />
        <BentoCard className="isolate mt-[clamp(32px,4vw,54px)] grid min-h-[284px] grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] border-solid border-[#ffffff13] bg-[radial-gradient(ellipse_at_2%_0%,#ffffff17,transparent_56%),linear-gradient(112deg,#272829,#1d1e1f_64%,#171819)] p-0 shadow-[inset_0_1px_#ffffff13,inset_0_-1px_#0005,0_8px_24px_-16px_#141414a6] scheme-dark [@media(max-width:640px)]:min-h-0 [@media(max-width:640px)]:grid-cols-1">
          <div className="self-center p-[clamp(26px,4.6vw,62px)] [@media(max-width:640px)]:pb-1">
            <h3 className="m-0 text-[19px] leading-[1.15] font-[580] tracking-[-0.035em] text-[#f5f6f6] [@media(max-width:640px)]:text-[18px]">Give agents a workspace</h3>
            <p className="mx-0 mt-3 mb-0 max-w-[36ch] text-[15px] leading-[1.65] text-[#b7bebd]">
              Authorize the tools each workspace needs so agents can share updates, track work, and contribute to projects.
            </p>
            {/* <a className="mt-5 inline-flex min-h-[38px] items-center gap-2 text-[13px] font-semibold text-[#e5e8e8] hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93e2c8]" href="#sdk-quickstart">
              Explore Integrations
              <IconArrowUpRight aria-hidden="true" size={14} stroke={1.7} />
            </a> */}
          </div>
          <SignalsVisual />
        </BentoCard>
      </div>
    </section>
  );
}
