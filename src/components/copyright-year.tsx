"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();

/**
 * Pages are prerendered at build time; this shows the visitor's current year after hydration
 * (like the old client-rendered footer) without a hydration mismatch.
 */
export function CopyrightYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => buildYear);
}
