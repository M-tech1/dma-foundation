"use client";

import { Fragment, useRef, type KeyboardEvent } from "react";

/**
 * Renders copy and highlights any [bracketed] placeholder (brackets kept), using the
 * site's existing `.ph` placeholder style. Highlighting shows while SHOW_PLACEHOLDERS is on.
 */
export function Ph({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => (p.startsWith("[") && p.endsWith("]") ? <span key={i} className="ph">{p}</span> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}

/** Smooth-scrolls to a section (the global scroll-padding keeps it clear of the sticky header), then optionally focuses a field. */
export function goTo(id: string, focusSelector?: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
  if (focusSelector) el.querySelector<HTMLElement>(focusSelector)?.focus({ preventScroll: true });
}

/** Focuses the call-back form's first field. */
export const goToCallback = () => goTo("callback", "input[name='name']");

/**
 * Roving keyboard support for an ARIA tablist: arrow keys move and select,
 * Home/End jump to the first/last tab. Works for horizontal and vertical lists.
 */
export function useTabKeys(count: number, active: number, select: (i: number) => void) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next: number | null = null;
    if (e.key in keys) next = (active + keys[e.key] + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    if (next === null) return;
    e.preventDefault();
    select(next);
    refs.current[next]?.focus();
  };
  const ref = (i: number) => (el: HTMLButtonElement | null) => { refs.current[i] = el; };
  return { onKeyDown, ref };
}
