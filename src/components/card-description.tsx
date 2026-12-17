"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";

import { isBulletLine } from "@/lib/description";

import { useRefillRows } from "./showcase-layout";

interface CardDescriptionProps {
  lines: readonly string[];
  showMoreLabel: string;
  showLessLabel: string;
}

/**
 * 每行一个 <p>；项目符号行使用悬挂缩进，让换行后的文字对齐。
 * 文字被截断并配有「展开全文 / 收起」，让长短不一的卡片对齐：手机上 4 行，
 * 从 `sm` 断点起卡片并排显示，为 6 行。所在板块（showcase-layout.tsx）会在卡片
 * 有空余时显示更多行；全文都显示时给文字加上 `data-fits` 来隐藏「展开全文」；
 * 测量时会给展开的文字临时加上 `data-measuring`，按收起时的高度计算卡片。
 */
export function CardDescription({
  lines,
  showMoreLabel,
  showLessLabel,
}: CardDescriptionProps) {
  const id = useId();
  const textRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const toggled = useRef(false);
  const refillRows = useRefillRows();

  // 展开或收起会改变这一行的高度，所以在浏览器绘制之前重新填满旁边的卡片。
  useLayoutEffect(() => {
    if (!toggled.current) return;
    refillRows();
    // After collapsing, keep the text in view instead of leaving the reader far below it.
    if (!expanded) textRef.current?.scrollIntoView({ block: "nearest" });
  }, [expanded, refillRows]);

  const toggle = () => {
    toggled.current = true;
    setExpanded(!expanded);
  };

  return (
    <div data-description="" className="flex-1">
      <div
        id={id}
        ref={textRef}
        data-description-text=""
        data-expanded={expanded ? "" : undefined}
        className={`peer scroll-mt-24 text-sm leading-relaxed text-gray-600 ${
          expanded
            ? "data-measuring:line-clamp-4 sm:data-measuring:line-clamp-6"
            : "line-clamp-4 sm:line-clamp-6"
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
      <button
        type="button"
        data-description-toggle=""
        aria-expanded={expanded}
        aria-controls={id}
        onClick={toggle}
        className="mt-1 text-sm font-medium text-blue-600 peer-data-fits:hidden hover:text-blue-700"
      >
        {expanded ? showLessLabel : showMoreLabel}
      </button>
    </div>
  );
}
