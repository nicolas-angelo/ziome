import { CapabilityBento } from "./capability-bento";
import styles from "./proactive-runtime.module.css";
import { SectionHeading } from "./section-heading";
import { Eyebrow, Heading, Lead } from "./typography";

export function ProactiveRuntime() {
  return (
    <section
      className={styles.section}
      data-home-divider=""
      aria-labelledby="proactive-title"
      id="proactive-runtime"
      data-nav-theme="light"
    >
      <div className={styles.inner}>
        <header className={styles.editorial}>
          <Eyebrow className="font-semibold">First principles</Eyebrow>
          <Heading as="h2" id="proactive-title">
            New primitives for more capable agents.
          </Heading>
          <div className={styles.manifesto}>
            <Lead className="lg:mt-0">
              Modern agents need real identity, spending power, long-horizon
              goals, and real-time awareness.
            </Lead>
            <Lead className="mt-4">
              You shouldn't have to build that foundation from scratch—so we
              made it native in one open framework.
            </Lead>
          </div>
        </header>
        <section
          className={styles.essentials}
          aria-labelledby="essentials-title"
        >
          <SectionHeading
            as="h3"
            className="[&_.eyebrow]:font-semibold"
            align="center"
            eyebrow="The essentials"
            id="essentials-title"
            title="What ships with Zonos"
            description="Goals, memory, an inbox, a wallet, and live signals—unified in one framework so you start building real agency from day one."
          />
          <CapabilityBento />
        </section>
      </div>
    </section>
  );
}
