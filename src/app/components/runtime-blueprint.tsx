import styles from "./proactive-runtime.module.css";
import { ProactivityPrinciples } from "./proactivity-principles";
import { SectionHeading } from "./section-heading";

export function RuntimeBlueprint() {
  return (
    <section
      className={styles.proactivityCallout}
      aria-labelledby="initiative-title"
    >
      <SectionHeading
        as="h2"
        align="center"
        className="[&_.eyebrow]:font-semibold"
        eyebrow="THE BLUEPRINT"
        id="initiative-title"
        title="Agents with a nervous system"
        description="Zonos agents stay connected to what’s happening, use your goals to decide what matters, and pick up where they left off."
      />
      <div className={styles.initiativeBody}>
        <ProactivityPrinciples />
      </div>
    </section>
  );
}
