import { CapabilityBento, ProactivityVisual } from "./capability-bento";
import styles from "./proactive-runtime.module.css";
import { SectionHeading } from "./section-heading";

export function ProactiveRuntime() {
  return (
    <section
      className={styles.section}
      aria-labelledby="proactive-title"
      id="proactive-runtime"
      data-nav-theme="light"
    >
      <div className={styles.inner}>
        <SectionHeading
          className="[&_.eyebrow]:font-semibold"
          eyebrow="First principles"
          id="proactive-title"
          title="What makes an agent independent?"
          description="We think an agent should start with goals, memory, an inbox, and a wallet. Zonos brings those pieces together so you can build more capable agents faster."
        />
        <CapabilityBento />
        <div className={styles.proactivityCallout}>
          <SectionHeading
            as="h3"
            className="[&_.eyebrow]:font-semibold"
            eyebrow="SIGNAL-DRIVEN. GOAL-AWARE."
            title={
              <>
                You set the objective.
                <br />
                They find the way.
              </>
            }
            description="Zonos grounds agents in your goals and connects them to what’s happening, giving them the judgment to find useful work and the initiative to carry it forward."
          />
          <figure className={styles.proactivityFigure}>
            <ProactivityVisual />
            <figcaption>
              In Auto, agents handle routine work and ask before consequential
              actions.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
