import { siteBrand } from "@zonos/site-content/brand";
import { ProactivityPrinciples } from "./proactivity-principles";
import { SectionHeading } from "./section-heading";

export function RuntimeBlueprint() {
  return (
    <div className="grid grid-cols-1 justify-items-center gap-[clamp(28px,5vw,52px)]">
      <SectionHeading
        as="h2"
        align="center"
        className="[&_.eyebrow]:font-semibold"
        eyebrow="THE BLUEPRINT"
        id="initiative-title"
        title="Agents with a nervous system"
        description={`${siteBrand.name} agents stay connected to what’s happening, use your goals to decide what matters, and pick up where they left off.`}
      />
      <div className="w-[min(100%,1080px)]">
        <ProactivityPrinciples />
      </div>
    </div>
  );
}
