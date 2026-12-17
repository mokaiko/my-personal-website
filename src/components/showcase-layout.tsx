"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";

import { planClamp, type ClampPlan } from "@/lib/row-fill";

const RefillContext = createContext<() => void>(() => {});

/** 卡片介绍展开或收起后，用它通知所在板块重新填满各行。 */
export function useRefillRows() {
  return useContext(RefillContext);
}

/** 每个网格行的最小高度；对应 showcase-section.tsx 里网格的 class。 */
const ROW_MIN = "--row-min";

interface ShowcaseLayoutProps {
  className: string;
  children: ReactNode;
}

/**
 * 包住一个板块里的所有卡片网格，让各行保持整齐：
 * - 从 `sm` 断点起卡片并排显示，每一行至少和板块里最高的收起状态卡片一样高，
 *   所以所有卡片高度一致。
 * - 收起状态的介绍文字会填满卡片里的空余空间（见 lib/row-fill.ts）：
 *   包括统一行高后多出的空间，以及旁边卡片展开后撑高的行。
 * 依赖 showcase-card.tsx 和 card-description.tsx 的 DOM 结构。
 */
export function ShowcaseLayout({ className, children }: ShowcaseLayoutProps) {
  const ref = useRef<HTMLDivElement>(null);
  const refill = useCallback(() => {
    if (ref.current) fillRows(ref.current);
  }, []);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    let frame = 0;
    // 开始监听时触发一次，之后每当某行高度或宽度变化时触发。
    // 重新填满可能再次改变板块尺寸，所以等到下一帧再执行，
    // 避免监听在同一帧内循环触发。
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(refill);
    });
    observer.observe(container);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [refill]);

  return (
    <RefillContext value={refill}>
      <div ref={ref} className={className}>
        {children}
      </div>
    </RefillContext>
  );
}

interface Description {
  card: HTMLElement;
  block: HTMLElement;
  text: HTMLElement;
  toggle: HTMLElement;
}

function descriptions(container: HTMLElement): Description[] {
  const found: Description[] = [];
  for (const card of container.querySelectorAll<HTMLElement>("[data-card]")) {
    const block = card.querySelector<HTMLElement>("[data-description]");
    const text = block?.querySelector<HTMLElement>("[data-description-text]");
    const toggle = block?.querySelector<HTMLElement>(
      "[data-description-toggle]",
    );
    if (block && text && toggle) found.push({ card, block, text, toggle });
  }
  return found;
}

const isExpanded = ({ text }: Description) => "expanded" in text.dataset;

/**
 * 分几轮处理所有卡片，每一轮先全部写入、再全部读取，
 * 这样浏览器只需重新布局几次，而不是每张卡片一次：
 * 1. 去掉统一行高，取消收起状态文字的截断，读出全文高度。
 *    有些浏览器里，被截断元素的 scrollHeight 不包含隐藏的行。
 * 2. 所有文字恢复默认行数（展开的也一样），「展开全文」都显示，
 *    以最高的卡片作为每行的最小高度。展开的卡片按收起时的高度计算，
 *    这样展开一张卡片不会让其他行变矮。
 * 3. 读出每个收起状态的介绍现在有多少空间。
 * 4. 应用计算结果。
 */
function fillRows(container: HTMLElement) {
  const all = descriptions(container);
  const collapsed = all.filter((description) => !isExpanded(description));

  container.style.removeProperty(ROW_MIN);
  for (const { text } of all) delete text.dataset.fits;
  for (const { text } of collapsed) {
    text.style.setProperty("-webkit-line-clamp", "none");
  }
  const unclamped = collapsed.map((description) => ({
    ...description,
    fullHeight: description.text.getBoundingClientRect().height,
  }));

  for (const description of all) {
    description.text.style.removeProperty("-webkit-line-clamp");
    if (isExpanded(description)) description.text.dataset.measuring = "";
  }
  const rowMin = Math.max(
    0,
    ...all.map(({ card }) => card.getBoundingClientRect().height),
  );
  for (const { text } of all) delete text.dataset.measuring;
  container.style.setProperty(ROW_MIN, `${Math.ceil(rowMin)}px`);

  const planned = unclamped.map((description) => ({
    text: description.text,
    plan: measure(description),
  }));

  for (const { text, plan } of planned) {
    if (plan.kind === "all") {
      text.style.setProperty("-webkit-line-clamp", "none");
      text.dataset.fits = "";
    } else if (plan.kind === "lines") {
      text.style.setProperty("-webkit-line-clamp", String(plan.lines));
    }
  }
}

function measure({
  block,
  text,
  toggle,
  fullHeight,
}: Description & { fullHeight: number }): ClampPlan {
  const lineHeight = parseFloat(getComputedStyle(text).lineHeight);
  if (!(lineHeight > 0)) return { kind: "base" };
  const textBox = text.getBoundingClientRect();
  return planClamp({
    space: block.getBoundingClientRect().height,
    fullHeight,
    baseHeight: textBox.height,
    toggleHeight: toggle.getBoundingClientRect().bottom - textBox.bottom,
    lineHeight,
  });
}
