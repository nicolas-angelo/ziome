"use client";

import { ZonosIcon } from "@/components/icons/zonos";
import { proactivityModes } from "./proactivity-modes";
import { useVisibleAnimation } from "./use-visible-animation";

const dialTicks = Array.from({ length: 33 }, (_, index) => ({
  angle: index * 3.75 - 60,
  major: index % 8 === 0,
}));

export function BentoDial() {
  const { ref, running } = useVisibleAnimation();

  return (
    <div
      ref={ref}
      data-running={running}
      className="capability-proactivity-visual grid min-w-0 place-items-center"
      role="img"
      aria-label={proactivityModes
        .map((mode) => `${mode.label}: ${mode.description}`)
        .join(" ")}
    >
      <div className="relative h-[225px] w-[min(100%,280px)]" aria-hidden="true">
        <div className="capability-dial-labels">
          {proactivityModes.map((mode) => (
            <span key={mode.label}>{mode.label}</span>
          ))}
        </div>
        <div className="capability-dial-assembly">
          <svg
            className="capability-dial-scale"
            viewBox="0 0 220 220"
            fill="none"
            aria-hidden="true"
          >
            {dialTicks.map((tick) => (
              <path
                key={tick.angle}
                d={tick.major ? "M110 13V22" : "M110 14V19"}
                transform={`rotate(${tick.angle} 110 110)`}
              />
            ))}
            {[-60, 0, 60].map((angle) => (
              <circle
                key={angle}
                className="capability-dial-stop"
                cx="110"
                cy="26"
                r="2.8"
                transform={`rotate(${angle} 110 110)`}
              />
            ))}
          </svg>
          <div className="capability-dial-track" />
          <div className="capability-dial-knob">
            <div className="capability-dial-face">
              <span className="capability-dial-indicator" />
              <ZonosIcon />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
