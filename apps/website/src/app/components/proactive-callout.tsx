import { DarkSection } from "@/components/dark-section";
import { InitiativeIllustration } from "./proactive-illustrations";
import { SectionHeading } from "./section-heading";

export function ProactiveCallout() {
  return (
    <DarkSection
      className="[--divider-surface:#252525] [--dark-section-background:var(--home-graphite-wash-raised)]"
      aria-labelledby="proactive-callout-title"
      data-home-divider=""
    >
      <SectionHeading
        align="center"
        className="[&_.eyebrow]:font-semibold"
        eyebrow="COMING SOON"
        id="proactive-callout-title"
        title="Agents that take initiative"
        description="Flip on proactive mode to keep your agents awake, aware, and working toward your goals."
      >
        <InitiativeIllustration />
      </SectionHeading>
    </DarkSection>
  );
}
