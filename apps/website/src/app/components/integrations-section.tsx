// import { IconArrowUpRight } from "@tabler/icons-react";
import { BentoCard } from "@/components/ui/bento";
import styles from "./integrations-section.module.css";
import { SectionHeading } from "./section-heading";
import { SignalsVisual } from "./zonos-stack";

export function IntegrationsSection() {
  return (
    <section
      className={styles.section}
      data-home-divider=""
      data-nav-theme="light"
      aria-labelledby="integrations-title"
    >
      <div className={styles.inner}>
        <SectionHeading
          align="center"
          className="[&_.eyebrow]:font-semibold"
          eyebrow="400+ NATIVE INTEGRATIONS"
          id="integrations-title"
          title="Actions out, events in"
          description="Your agents can take action in connected apps, and those apps can send live updates directly into an ongoing session."
        />
        <BentoCard className={styles.card}>
          <div className={styles.copy}>
            <h3>Use your existing accounts</h3>
            <p>
              Authorize Zonos to work in the apps your team already uses.
            </p>
            {/* <a className={styles.cta} href="#sdk-quickstart">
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
