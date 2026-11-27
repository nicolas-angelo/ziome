"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./rotating-word.module.css";

export function RotatingWord({
  words,
  interval = 3000,
}: {
  words: readonly string[];
  interval?: number;
}) {
  const [frame, setFrame] = useState({
    current: 0,
    previous: null as number | null,
  });

  const [width, setWidth] = useState<number>();
  const wordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    const hold = frame.current === 0 ? Math.max(500, interval - 300) : interval;
    const schedule = () => {
      timer = setTimeout(() => {
        if (document.hidden) schedule();
        else
          setFrame(({ current }) => ({
            current: (current + 1) % words.length,
            previous: current,
          }));
      }, hold);
    };
    const update = () => {
      clearTimeout(timer);
      if (motion.matches) {
        setFrame((current) =>
          current.current === 0 && current.previous === null
            ? current
            : { current: 0, previous: null },
        );
      } else if (words.length > 1) schedule();
    };
    update();
    motion.addEventListener("change", update);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener("change", update);
    };
  }, [frame.current, words.length, interval]);

  useLayoutEffect(() => {
    const word = wordRef.current;
    if (!word || word.textContent !== words[frame.current]) return;
    const measure = () => setWidth(word.offsetWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(word);
    return () => observer.disconnect();
  }, [frame.current, words]);

  return (
    <span className={styles.root}>
      <span className="sr-only">{words[0]}</span>
      <span className={styles.viewport} style={{ width }} aria-hidden="true">
        {frame.previous !== null && (
          <span key={`out-${frame.previous}`} className={styles.outgoing}>
            {words[frame.previous]}
          </span>
        )}
        <span
          key={`in-${frame.current}`}
          ref={wordRef}
          className={styles.incoming}
          data-animate={frame.previous !== null}
        >
          {words[frame.current]}
        </span>
      </span>
    </span>
  );
}
