import { useEffect, useState } from "react";
import { BrandMark } from "./Brand";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exitTimer = window.setTimeout(() => setLeaving(true), reducedMotion ? 150 : 1100);
    const removeTimer = window.setTimeout(() => setVisible(false), reducedMotion ? 250 : 1600);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-all duration-500 ${
        leaving ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0 opacity-100"
      }`}
      role="status"
      aria-label="Loading Kaafi Tech website"
    >
      <div className="flex w-64 flex-col items-center">
        <div className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-primary/20">
          <div className="absolute inset-0 animate-spin-slow rounded-full border-t-2 border-primary" />
          <BrandMark className="h-14 w-14" />
        </div>
        <p className="font-display text-2xl font-bold tracking-tight">
          Kaafi <span className="text-primary">Tech</span>
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Developers & IT Solutions
        </p>
        <div className="mt-7 h-0.5 w-full overflow-hidden rounded-full bg-secondary">
          <div className="preloader-progress h-full origin-left bg-primary" />
        </div>
      </div>
    </div>
  );
}
