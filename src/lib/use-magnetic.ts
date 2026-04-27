// Magnetic effect — element gently follows cursor within a radius.
import { useEffect, useRef } from "react";

export function useMagnetic<T extends HTMLElement>(strength = 0.35, radius = 120) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(hover: none), (pointer: coarse)").matches) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < radius) {
        const f = 1 - dist / radius;
        el.style.transform = `translate3d(${dx * strength * f}px, ${dy * strength * f}px, 0)`;
      } else {
        el.style.transform = "translate3d(0,0,0)";
      }
    };
    const onLeave = () => { el.style.transform = "translate3d(0,0,0)"; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [strength, radius]);
  return ref;
}
