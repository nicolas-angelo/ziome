"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "./badge";

/** Fit whole badges within the requested rows, reserving an overflow counter. */
export function BadgeList({
  tags,
  rows = 2,
  compact = false,
}: {
  tags: string[];
  rows?: 1 | 2;
  compact?: boolean;
}) {
  const container = useRef<HTMLSpanElement>(null);
  const probes = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(tags.length);

  useEffect(() => {
    const root = container.current;
    const measure = probes.current;
    if (!root || !measure) return;
    let disposed = false;
    const update = () => {
      if (disposed || !root.clientWidth) return;
      const width = root.clientWidth;
      const gap = Number.parseFloat(getComputedStyle(root).columnGap) || 0;
      const children = Array.from(measure.children);
      const widths = children
        .slice(0, tags.length)
        .map((node) => node.getBoundingClientRect().width);
      const rowLimit = rows;
      const fits = (count: number) => {
        const items = widths.slice(0, count);
        if (count < tags.length) {
          items.push(
            children[
              tags.length + tags.length - count - 1
            ].getBoundingClientRect().width,
          );
        }
        let rows = 1;
        let used = 0;
        for (const item of items) {
          if (used > 0 && used + gap + item > width + 0.5) {
            rows += 1;
            used = item;
          } else used += (used > 0 ? gap : 0) + item;
        }
        return rows <= rowLimit;
      };
      let count = tags.length;
      while (count > 0 && !fits(count)) count -= 1;
      setVisible(count);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(root);
    document.fonts.ready.then(update);
    return () => {
      disposed = true;
      observer.disconnect();
    };
  }, [tags, rows]);

  const count = Math.min(visible, tags.length);
  return (
    <span
      ref={container}
      className={`relative mb-[20px] flex min-w-0 flex-wrap gap-2 overflow-hidden ${rows === 1 ? "h-7 max-h-7" : "max-h-16"}`}
    >
      {tags.slice(0, count).map((tag) => (
        <Badge key={tag} title={tag}>
          {tag}
        </Badge>
      ))}
      {count < tags.length && (
        <Badge
          title={tags.slice(count).join(", ")}
          aria-label={`${tags.length - count} more tags: ${tags.slice(count).join(", ")}`}
        >
          + {tags.length - count}
          {compact ? "" : " more"}
        </Badge>
      )}
      <span
        ref={probes}
        className="pointer-events-none invisible absolute inset-x-0 top-0 flex flex-wrap gap-2"
        aria-hidden="true"
      >
        {tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
        {tags.map((tag, index) => (
          <Badge key={`more-${tag}`}>
            + {index + 1}
            {compact ? "" : " more"}
          </Badge>
        ))}
      </span>
    </span>
  );
}
