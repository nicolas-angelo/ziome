"use client";

import { IconTarget } from "@tabler/icons-react";
import { GeometricCore } from "./geometric-core";
import styles from "./proactive-illustrations.module.css";
import { useVisibleAnimation } from "./use-visible-animation";

export function ProactiveLattice() {
  const { ref, running } = useVisibleAnimation();

  return (
    <div
      ref={ref}
      className={styles.lattice}
      data-proactive-lattice
      aria-hidden="true"
    >
      <svg viewBox="-160 -150 320 300" className={styles.mesh} fill="none">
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
      className={styles.initiative}
      data-running={running}
      aria-hidden="true"
    >
      <div className={styles.dial}>
        <div className={styles.dialFace}>
          <IconTarget stroke={1.3} />
          <span className={styles.activity} />
        </div>
      </div>
      <div className={styles.objective}>
        <span className={styles.mark}>
          <IconTarget size={21} stroke={1.65} />
        </span>
        <div>
          <small>Objective</small>
          <strong>Reduce checkout failures</strong>
        </div>
      </div>
      <div className={styles.initiativeMode}>
        <span>Proactive mode</span>
        <i />
      </div>
    </div>
  );
}
