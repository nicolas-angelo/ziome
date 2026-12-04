"use client";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

export function Swipeable({
  label,
  itemLabel,
  children,
}: {
  label: string;
  itemLabel: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const id = useId();
  const [position, setPosition] = useState({
    index: 0,
    count: 0,
    start: true,
    end: true,
    fraction: 1,
    offset: 0,
  });

  // biome-ignore lint/correctness/useExhaustiveDependencies: Reobserve slide elements when the caller replaces them.
  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    function update() {
      if (!track) return;
      const slides = Array.from(track.children) as HTMLElement[];
      const left = track.scrollLeft;
      const end = left >= track.scrollWidth - track.clientWidth - 2;
      const index = slides.reduce(
        (nearest, slide, i) =>
          Math.abs(slide.offsetLeft - left) <
          Math.abs(slides[nearest].offsetLeft - left)
            ? i
            : nearest,
        0,
      );
      setPosition({
        index: end && left > 2 ? slides.length - 1 : index,
        count: slides.length,
        start: left <= 2,
        end,
        fraction: track.clientWidth / Math.max(1, track.scrollWidth),
        offset: left / Math.max(1, track.clientWidth),
      });
    }
    const resize = new ResizeObserver(update);
    resize.observe(track);
    for (const slide of track.children) resize.observe(slide);
    track.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, [children]);

  function move(direction: number) {
    const track = ref.current;
    if (!track) return;
    const stops = Array.from(track.children, (slide) =>
      Math.min(
        (slide as HTMLElement).offsetLeft,
        track.scrollWidth - track.clientWidth,
      ),
    );
    const target =
      direction > 0
        ? stops.find((left) => left > track.scrollLeft + 2)
        : stops.reverse().find((left) => left < track.scrollLeft - 2);
    if (target !== undefined)
      track.scrollTo({
        left: target,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  return (
    <>
      <div
        className="swipe-controls"
        data-swipe-controls=""
        hidden={position.start && position.end}
      >
        <button
          type="button"
          aria-label={`Previous ${itemLabel}`}
          aria-controls={id}
          disabled={position.start}
          onClick={() => move(-1)}
        >
          <IconChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={`Next ${itemLabel}`}
          aria-controls={id}
          disabled={position.end}
          onClick={() => move(1)}
        >
          <IconChevronRight aria-hidden="true" />
        </button>
      </div>
      <section
        id={id}
        ref={ref}
        className="swipe-track"
        data-swipe-track=""
        aria-label={label}
        aria-roledescription="carousel"
        tabIndex={position.start && position.end ? undefined : 0}
        onKeyDown={(e) => {
          if (
            e.target !== e.currentTarget ||
            !["ArrowLeft", "ArrowRight"].includes(e.key)
          )
            return;
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }}
      >
        {children}
      </section>
      <div
        className="swipe-footer"
        data-swipe-footer=""
        hidden={position.start && position.end}
      >
        <span className="swipe-position" aria-live="polite">
          {String(position.index + 1).padStart(2, "0")} /{" "}
          {String(position.count).padStart(2, "0")}
        </span>
        <div className="swipe-progress" aria-hidden="true">
          <span
            style={{
              width: `${position.fraction * 100}%`,
              transform: `translateX(${position.offset * 100}%)`,
            }}
          />
        </div>
      </div>
    </>
  );
}
