import { CapabilityBento } from "./capability-bento";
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
      className="proactive-runtime-section relative [padding:0_5%_calc(var(--section-cut-depth)_+_88px)] text-[color:var(--foreground)] scheme-light"
      data-home-divider=""
      aria-labelledby={showEditorial ? "proactive-title" : "essentials-title"}
      id="proactive-runtime"
      data-nav-theme="light"
    >
      <div className="mx-auto max-w-[1180px]">
        {showEditorial && (
          <header className="py-[clamp(96px,9vw,120px)] lg:grid lg:grid-cols-12 lg:gap-x-[18px] lg:[align-items:first_baseline] lg:[&>p]:[grid-column:1/span_5] lg:[&>h2]:[grid-column:1/span_5] lg:[&>h2]:row-start-2">
            <Eyebrow className="font-semibold">New Primitives</Eyebrow>
            <Heading as="h2" id="proactive-title">
              Rethinking agents from first principles
            </Heading>
            <div className="max-w-[65ch] lg:[grid-column:7/-1] lg:row-start-2">
              <Lead className="lg:mt-0">
                An agent can know what to do next and still depend on you to do
                it. Closing that gap takes a harness you can shape around the
                responsibility you want your agent to carry.
              </Lead>
            </div>
          </header>
        )}
        <Essentials
          className="pt-[clamp(36px,5vw,64px)] [border-top:1px_solid_var(--border)] data-standalone:pt-[clamp(72px,9vw,120px)] data-standalone:[border-top:0]"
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
