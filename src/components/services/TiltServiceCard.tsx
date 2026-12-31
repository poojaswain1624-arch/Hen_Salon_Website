"use client";

import { useState, type ReactNode } from "react";

export function TiltServiceCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [transform, setTransform] = useState(
    "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
  );

  const handleMove = (clientX: number, clientY: number, el: HTMLDivElement) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width - 0.5;
    const y = (clientY - rect.top) / rect.height - 0.5;
    const rotateY = x * 7;
    const rotateX = -y * 7;
    setTransform(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`
    );
  };

  const reset = () => {
    setTransform(
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
    );
  };

  return (
    <div
      onMouseMove={(e) => handleMove(e.clientX, e.clientY, e.currentTarget)}
      onMouseLeave={reset}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        if (touch) handleMove(touch.clientX, touch.clientY, e.currentTarget);
      }}
      onTouchEnd={reset}
      style={{ transform }}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
