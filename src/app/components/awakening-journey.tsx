/** The departure route shares the story page's rocket silhouette. */
export function AwakeningJourney() {
  return (
    <div
      data-journey-track
      className="relative mt-5 sm:mt-8 [&.scroll-journey]:h-[150svh]"
    >
      <div className="relative [.scroll-journey_&]:sticky [.scroll-journey_&]:top-[120px]">
        <svg
          data-awakening-journey
          data-reveal-on-view
          aria-hidden="true"
          className="pointer-events-none relative block h-[clamp(340px,52svh,440px)] sm:h-[clamp(420px,65svh,580px)] w-full overflow-visible text-primary motion-safe:opacity-0"
          fill="none"
        >
          <defs>
            <linearGradient id="awakening-ship-hull" x2="1" y2="1">
              <stop stopColor="var(--foreground)" />
              <stop offset=".5" stopColor="var(--accent)" />
              <stop offset="1" stopColor="var(--ring)" />
            </linearGradient>
            <linearGradient id="awakening-engine" x2="0" y2="1">
              <stop stopColor="var(--foreground)" />
              <stop offset=".2" stopColor="var(--primary)" stopOpacity=".8" />
              <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            data-journey-route
            d="M0 0"
            stroke="currentColor"
            strokeOpacity=".38"
            strokeWidth="1.3"
            strokeDasharray="3 7"
          />
          <path
            data-journey-trail
            d="M0 0"
            pathLength="1"
            stroke="currentColor"
            strokeOpacity=".65"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="1"
            strokeDashoffset="1"
          />
          <g data-journey-origin>
            <circle
              r="4"
              fill="var(--background)"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <text
              x="17"
              y="4"
              className="font-mono text-[10px] tracking-[1.5px]"
              fill="var(--muted-foreground)"
            >
              ORIGIN
            </text>
          </g>
          <g data-journey-destination>
            <circle
              r="4"
              fill="var(--background)"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <text
              x="-17"
              y="4"
              textAnchor="end"
              className="font-mono text-[10px] tracking-[1.5px]"
              fill="var(--muted-foreground)"
            >
              SECTOR 1
            </text>
          </g>
          <g data-journey-ship opacity="0" className="motion-reduce:hidden">
            <path
              data-journey-flame
              opacity="0"
              d="M-3 9Q-5 32 0 62Q5 32 3 9Z"
              fill="url(#awakening-engine)"
            />
            <path
              d="M0-21C-3-16-5-7-7-2L-14 8Q-15 12-11 10L-4 7L-3 13L3 13L4 7L11 10Q15 12 14 8L7-2C5-7 3-16 0-21Z"
              fill="url(#awakening-ship-hull)"
              stroke="var(--accent)"
              strokeWidth=".65"
            />
            <path
              d="M0-12L-2 0Q0 4 2 0Z"
              fill="var(--background)"
              stroke="currentColor"
              strokeWidth=".6"
            />
            <path d="M-3 11H3" stroke="var(--foreground)" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}
