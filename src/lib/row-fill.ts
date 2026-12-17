/**
 * 同一网格行里的卡片高度相同，所以某张卡片展开后，旁边的卡片会多出空间。
 * 这里决定收起状态的介绍文字怎样利用这些空间。
 */
export type ClampPlan =
  /** 全文放得下：不截断，也不显示「展开全文」。 */
  | { readonly kind: "all" }
  /** 在「展开全文」上方能放下比默认更多的行。 */
  | { readonly kind: "lines"; readonly lines: number }
  /** 没有多余空间：保持当前断点的默认行数。 */
  | { readonly kind: "base" };

/** 单位都是 CSS 像素，在文字处于默认行数、「展开全文」显示时测量。 */
export interface ClampMeasure {
  /** 介绍区（文字加「展开全文」）可以占用的高度。 */
  readonly space: number;
  /** 不截断时全文的高度。 */
  readonly fullHeight: number;
  /** 默认行数下文字的高度。 */
  readonly baseHeight: number;
  /** 「展开全文」在文字下方占用的高度，含外边距。 */
  readonly toggleHeight: number;
  readonly lineHeight: number;
}

/** 布局尺寸会按设备像素取整；差距在这个范围内的都算放得下。 */
const TOLERANCE = 1;

export function planClamp({
  space,
  fullHeight,
  baseHeight,
  toggleHeight,
  lineHeight,
}: ClampMeasure): ClampPlan {
  if (fullHeight <= space + TOLERANCE) return { kind: "all" };

  const lines = Math.floor((space - toggleHeight + TOLERANCE) / lineHeight);
  const baseLines = Math.round(baseHeight / lineHeight);
  return lines > baseLines ? { kind: "lines", lines } : { kind: "base" };
}
