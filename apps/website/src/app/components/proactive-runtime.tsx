import { CapabilityBento } from "./capability-bento";
import styles from "./proactive-runtime.module.css";
import { SectionHeading } from "./section-heading";
import { Eyebrow, Heading, Lead } from "./typography";

export function ProactiveRuntime({
  showEditorial = true,
}: {
  showEditorial?: boolean;
}) {
  const Essentials = showEditorial ? "section" : "div";

  return (
    <section
      className={styles.section}
      data-home-divider=""
      aria-labelledby={showEditorial ? "proactive-title" : "essentials-title"}
      id="proactive-runtime"
      data-nav-theme="light"
    >
      <div className={styles.inner}>
        {showEditorial && (
          <header className={styles.editorial}>
            <Eyebrow className="font-semibold">New Primitives</Eyebrow>
            <Heading as="h2" id="proactive-title">
              Rethinking agents from first principles
            </Heading>
            <div className={styles.manifesto}>
              <Lead className="lg:mt-0">
                An agent can know what to do next and still depend on you to do
                it. Closing that gap takes a harness you can shape around the
                responsibility you want your agent to carry.
              </Lead>
            </div>
          </header>
        )}
        <Essentials
          className={styles.essentials}
          data-standalone={!showEditorial || undefined}
          aria-labelledby={showEditorial ? "essentials-title" : undefined}
        >
          <SectionHeading
            as={showEditorial ? "h3" : "h2"}
            className="[&_.eyebrow]:font-semibold"
            align="center"
            eyebrow="Agent Essentials"
            id="essentials-title"
            title="Batteries actually included."
            description="Zonos supplies the capabilities. You decide how they come together and what they make possible."
          />
          <CapabilityBento />
        </Essentials>
      </div>
    </section>
  );
}
