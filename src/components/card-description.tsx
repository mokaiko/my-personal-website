"use client";

import { useEffect, useId, useRef, useState } from "react";

import { isBulletLine } from "@/lib/description";

interface CardDescriptionProps {
  lines: readonly string[];
  showMoreLabel: string;
  showLessLabel: string;
}

/**
 * One <p> per line; bullet lines get a hanging indent so wrapped text aligns.
 * The text is clamped with a Show more / Show less toggle so cards of different
 * lengths line up: four lines on phones, six from the `sm` breakpoint up, where the
 * cards sit side by side in a grid. The toggle appears only when text is cut off.
 */
export function CardDescription({
  lines,
  showMoreLabel,
  showLessLabel,
}: CardDescriptionProps) {
  const id = useId();
  const textRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  // Whether the collapsed text is actually cut off. Assume yes until measured so the
  // server-rendered toggle matches what almost every card needs on a phone.
  const [overflowing, setOverflowing] = useState(true);
  const scrollAfterCollapse = useRef(false);

  useEffect(() => {
    const el = textRef.current;
    if (!el || expanded) return;
    // After collapsing, keep the text in view instead of leaving the reader far below it.
    if (scrollAfterCollapse.current) {
      scrollAfterCollapse.current = false;
      el.scrollIntoView({ block: "nearest" });
    }
    // Fires once on observe and again whenever the width changes (rotation, resize).
    const observer = new ResizeObserver(() =>
      setOverflowing(el.scrollHeight > el.clientHeight + 1),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  const toggle = () => {
    scrollAfterCollapse.current = expanded;
    setExpanded(!expanded);
  };

  return (
    <div className="flex-1">
      <div
        id={id}
        ref={textRef}
        className={`scroll-mt-24 text-sm leading-relaxed text-gray-600 ${
          expanded ? "" : "line-clamp-4 sm:line-clamp-6"
        }`}
      >
        {lines.map((line, index) => (
          <p
            key={index}
            className={isBulletLine(line) ? "pl-4 -indent-4" : undefined}
          >
            {line}
          </p>
        ))}
      </div>
      {(overflowing || expanded) && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={toggle}
          className="mt-1 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          {expanded ? showLessLabel : showMoreLabel}
        </button>
      )}
    </div>
  );
}
