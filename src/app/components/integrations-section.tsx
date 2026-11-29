import { IconArrowUpRight } from "@tabler/icons-react";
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
          eyebrow="INTEGRATIONS"
          id="integrations-title"
          title="Works with the apps you love"
          description="Pick from over 400 supported apps to give your agents instant tools and real-time event triggers."
        />
        <BentoCard className={styles.card}>
          <div className={styles.copy}>
            <h3>Connect your apps</h3>
            <p>
              Authorize your favorite tools in seconds and put your agents to
              work.
            </p>
            <a className={styles.cta} href="#sdk-quickstart">
              Explore Integrations
              <IconArrowUpRight aria-hidden="true" size={14} stroke={1.7} />
            </a>
          </div>
          <SignalsVisual />
        </BentoCard>
      </div>
    </section>
  );
}
