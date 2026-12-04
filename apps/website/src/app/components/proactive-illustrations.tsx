"use client";

import { IconTarget } from "@tabler/icons-react";
import { GeometricCore } from "./geometric-core";
import { useVisibleAnimation } from "./use-visible-animation";

export function ProactiveLattice() {
  const { ref, running } = useVisibleAnimation();

  return (
    <div
      ref={ref}
      className="proactive-illustration-lattice relative isolate [margin:clamp(12px,_2vw,_22px)_auto_0]"
      data-proactive-lattice
      aria-hidden="true"
    >
      <svg viewBox="-160 -150 320 300" className="proactive-illustration-mesh absolute inset-0 h-full m-auto overflow-visible" fill="none">
        <GeometricCore
          active={false}
          animated={running}
          hostSelector="[data-proactive-lattice]"
          morphTarget={1}
          articulated
          neural
        />
      </svg>
    </div>
  );
}

export function InitiativeIllustration() {
  const { ref, running } = useVisibleAnimation();

  return (
    <div
      ref={ref}
      className="proactive-illustration-initiative relative isolate [margin:20px_auto_0]"
      data-running={running}
      aria-hidden="true"
    >
      <div className="proactive-illustration-dial absolute grid place-items-center w-[43%] aspect-square p-[9%] rounded-full">
        <div className="proactive-illustration-dial-face relative grid w-full aspect-square place-items-center rounded-full text-[color:#a6eacd]">
          <IconTarget stroke={1.3} />
          <span className="proactive-illustration-activity absolute w-[6%] aspect-square rounded-full" />
        </div>
      </div>
      <div className="proactive-illustration-objective top-[36%] left-[3%] max-w-[76%] [padding:clamp(9px,_2.8cqw,_13px)] rounded-[13px]">
        <span className="proactive-illustration-mark grid flex-none aspect-square place-items-center rounded-[9px] text-[color:#b7e9d7]">
          <IconTarget size={21} stroke={1.65} />
        </span>
        <div>
          <small>Objective</small>
          <strong>Reduce checkout failures</strong>
        </div>
      </div>
      <div className="proactive-illustration-initiative-mode right-[6%] bottom-[12%] gap-[10px] py-[8px] px-[10px] rounded-[11px] text-[color:#d5dddc] text-[length:11px] font-semibold">
        <span>Proactive mode</span>
        <i />
      </div>
    </div>
  );
}
