"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { IconStart } from "../icons";

const GAP = 8; // px, matches gap-2

const Tag = ({ label }: { label: string }) => (
  <span className="flex shrink-0 w-fit items-center gap-1 text-xs opacity-65 border rounded-md px-2 py-1 md:py-0">
    <IconStart className="w-4 h-4" />
    <span className="text-nowrap">{label}</span>
  </span>
);

const More = ({ count }: { count: number }) => (
  <span className="shrink-0 text-sm opacity-60" title={`${count} more`}>
    +{count}
  </span>
);

/**
 * One row of tags that never wraps: shows as many tags as fit in the
 * available width and collapses the rest into "+X".
 */
const TopicTags = ({ topics }: { topics: string[] }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(topics.length);

  useLayoutEffect(() => {
    const row = rowRef.current;
    const measure = measureRef.current;
    if (!row || !measure) return;

    const fit = () => {
      const available = row.clientWidth;
      const items = Array.from(measure.children) as HTMLElement[];
      const tagWidths = items.slice(0, topics.length).map((el) => el.offsetWidth);
      const moreWidth = items[topics.length]?.offsetWidth ?? 0;

      const total = tagWidths.reduce((sum, w, i) => sum + w + (i ? GAP : 0), 0);
      if (total <= available) return setVisible(topics.length);

      let used = 0;
      let count = 0;
      for (const w of tagWidths) {
        const next = used + (count ? GAP : 0) + w;
        if (next + GAP + moreWidth > available) break;
        used = next;
        count++;
      }
      setVisible(count);
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(row);
    return () => observer.disconnect();
  }, [topics]);

  const hidden = topics.length - visible;

  return (
    <div ref={rowRef} className="relative flex-1 min-w-0">
      {/* Off-screen copy used only to measure widths. */}
      <div
        ref={measureRef}
        aria-hidden="true"
        className="invisible absolute left-0 top-0 flex gap-2 whitespace-nowrap"
      >
        {topics.map((topic) => (
          <Tag key={topic} label={topic} />
        ))}
        <More count={topics.length} />
      </div>

      <div className="flex items-center gap-2 overflow-hidden">
        {topics.slice(0, visible).map((topic) => (
          <Tag key={topic} label={topic} />
        ))}
        {hidden > 0 && <More count={hidden} />}
      </div>
    </div>
  );
};

export default TopicTags;
