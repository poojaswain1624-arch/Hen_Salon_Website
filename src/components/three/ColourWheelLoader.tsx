"use client";

import dynamic from "next/dynamic";
import { Component, useSyncExternalStore, type ReactNode } from "react";

const ColourWheelCanvas = dynamic(() => import("./ColourWheelCanvas"), {
  ssr: false,
  loading: () => null,
});

class WheelErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const SEASONAL_SWATCHES = [
  { name: "Spring", tone: "Warm & Clear", hex: "#F3C49B" },
  { name: "Summer", tone: "Cool & Soft", hex: "#CFA9BE" },
  { name: "Autumn", tone: "Warm & Rich", hex: "#C77B58" },
  { name: "Winter", tone: "Cool & Vivid", hex: "#7B2D52" },
];

function subscribeReducedMotion(cb: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

let wheelWebGLSupported: boolean | null = null;
function getWheelWebGLSnapshot() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  if (wheelWebGLSupported !== null) return wheelWebGLSupported;
  try {
    const c = document.createElement("canvas");
    wheelWebGLSupported = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    wheelWebGLSupported = false;
  }
  return wheelWebGLSupported;
}

export function ColourWheelLoader() {
  const canWebGL = useSyncExternalStore(
    subscribeReducedMotion,
    getWheelWebGLSnapshot,
    () => false
  );

  const staticWheel = (
    <div className="grid h-full w-full grid-cols-2 gap-3 p-4">
      {SEASONAL_SWATCHES.map((s) => (
        <div
          key={s.name}
          className="flex flex-col justify-end rounded-2xl border border-ivory/20 p-4 text-ivory"
          style={{ backgroundColor: s.hex }}
        >
          <span className="rounded-lg bg-plum/75 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
            {s.name} · {s.tone}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="relative flex h-72 w-full flex-col overflow-hidden rounded-3xl border border-gold bg-mauve sm:h-80">
      <div className="flex items-center justify-between border-b border-ivory/25 px-4 py-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ivory">
        <span>3D Seasonal Colour Wheel</span>
        <span>For Salon Approval</span>
      </div>
      <div className="relative flex-1">
        {canWebGL ? (
          <WheelErrorBoundary fallback={staticWheel}>
            <ColourWheelCanvas />
          </WheelErrorBoundary>
        ) : (
          staticWheel
        )}
      </div>
    </div>
  );
}
