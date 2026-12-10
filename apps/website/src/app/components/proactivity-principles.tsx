import { siteBrand } from "@zonos/site-content/brand";
import { Swipeable } from "@/components/swipeable";

const pillars = [
  {
    stage: "sense",
    title: "Sense what changed",
    description:
      "Signals from apps, webhooks, and other agents arrive with the context needed to understand what happened.",
  },
  {
    stage: "weigh",
    title: "Decide what matters",
    description:
      "Objectives give each signal a purpose. Your proactivity rules determine when the agent can act on its own.",
  },
  {
    stage: "act",
    title: "Act and carry state forward",
    description:
      "The agent chooses its tools, runs the work in a sandbox, and saves what it learned for the next run.",
  },
] as const;

function PillarDrawing({
  stage,
}: {
  stage: (typeof pillars)[number]["stage"];
}) {
  return (
    <svg
      className="mx-auto mb-3 block h-[clamp(118px,12vw,152px)] w-full text-[#b0bbbc]"
      aria-hidden="true"
      viewBox="0 0 240 150"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        {stage === "sense" && (
          <>
            <path d="M32 42h25l31 33h62M32 75h56M32 108h25l31-33" />
            <path
              d="m102 75 9-13 9 25 10-12h20"
              className="stroke-[var(--primary)]"
            />
            {[14, 25, 36].map((radius) => (
              <circle key={radius} cx="187" cy="75" r={radius} />
            ))}
            {[42, 75, 108].map((y) => (
              <circle key={y} cx="32" cy={y} r="3.5" className="fill-[var(--primary)] stroke-[#18191a]" />
            ))}
            <circle cx="187" cy="75" r="4" className="fill-[var(--primary)] stroke-[#18191a]" />
          </>
        )}
        {stage === "weigh" && (
          <>
            <path d="M26 75h36m40 0h36m40 0h26" className="stroke-[var(--primary)]" />
            <circle cx="26" cy="75" r="3.5" className="fill-[var(--primary)] stroke-[#18191a]" />
            <rect x="62" y="55" width="40" height="40" rx="10" />
            <circle cx="82" cy="75" r="10" />
            <circle cx="82" cy="75" r="4" className="stroke-[var(--primary)]" />
            <rect x="138" y="55" width="40" height="40" rx="10" />
            <path d="M148 69h20m-20 12h20" />
            <path d="M155 65v8m7 4v8" className="stroke-[var(--primary)]" />
            <circle cx="215" cy="75" r="11" className="stroke-[var(--primary)]" />
            <path d="m210 75 4 4 7-8" className="stroke-[var(--primary)]" />
          </>
        )}
        {stage === "act" && (
          <>
            <path d="m32 62 37-21 37 21v39l-37 21-37-21zM32 62l37 21 37-21M69 83v39" />
            <path d="m47 80 8 9-8 1m13 7 5 3" className="stroke-[var(--primary)]" />
            <path d="M106 80h41m-7-5 7 5-7 5" className="stroke-[var(--primary)]" />
            <ellipse cx="181" cy="55" rx="32" ry="12" />
            <path d="M149 55v41c0 7 14 12 32 12s32-5 32-12V55M149 69c0 7 14 12 32 12s32-5 32-12M149 82c0 7 14 12 32 12s32-5 32-12" />
            <path d="M181 43V27H69v14" strokeDasharray="3 5" />
            <circle cx="125" cy="27" r="3.5" className="fill-[var(--primary)] stroke-[#18191a]" />
          </>
        )}
      </g>
    </svg>
  );
}

export function ProactivityPrinciples() {
  return (
    <div className="proactive-runtime-pillars grid grid-cols-[minmax(0,_1fr)_auto] items-center gap-[12px]">
      <Swipeable label={`How ${siteBrand.name} agents work`} itemLabel="step">
        {pillars.map(({ stage, title, description }) => (
          <article key={stage} className="proactive-runtime-pillar min-w-0 snap-start rounded-[18px]">
            <PillarDrawing stage={stage} />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </Swipeable>
    </div>
  );
}
