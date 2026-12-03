"use client";
// One line of text that shrinks to fit its box instead of touching or
// spilling over the edge (long amounts such as "MAD 1,234,567.89" in a
// narrow tile). The full final text sizes the box, so a number that is
// still counting up never changes the size mid-animation.
import { ReactNode, useLayoutEffect, useRef } from "react";

/** ``children`` on one line, scaled down (to ``min`` at most) to fit. */
export function FitText({ text, children, min = 0.5 }: {
  text: string; children?: ReactNode; min?: number;
}) {
  const box = useRef<HTMLSpanElement>(null);
  const sizer = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = box.current, sz = sizer.current;
    if (!el || !sz) return;
    const fit = () => {
      el.style.setProperty("--fit", "1");
      const need = sz.scrollWidth, room = el.clientWidth;
      const k = need > room && need > 0 ? Math.max(min, room / need) : 1;
      el.style.setProperty("--fit", k.toFixed(3));
    };
    fit();
    let width = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth !== width) { width = el.clientWidth; fit(); }
    });
    ro.observe(el);
    document.fonts?.ready.then(fit).catch(() => undefined);
    return () => ro.disconnect();
  }, [text, min]);
  return (
    <span className="fit-text" ref={box}>
      <span className="fit-sizer" ref={sizer} aria-hidden>{text}</span>
      <span className="fit-shown">{children ?? text}</span>
    </span>
  );
}
