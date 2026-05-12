import React, { CSSProperties } from "react";

interface RippleProps {
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  numCircles?: number;
  className?: string;
}

export const Ripple = React.memo(
  function Ripple({
    mainCircleSize = 210,
    mainCircleOpacity = 0.24,
    numCircles = 8,
    className,
  }: RippleProps) {
    return (
      <div
        className={`pointer-events-none absolute inset-0 select-none [mask-image:radial-gradient(ellipse_at_center,white,transparent_80%)] overflow-hidden flex items-center justify-center ${className || ""}`}
      >
        {Array.from({ length: numCircles }, (_, i) => {
          const size = mainCircleSize + i * (mainCircleSize * 0.35); // Scaling up per ring
          const opacity = Math.max(0, mainCircleOpacity - i * 0.03);
          const animationDelay = `${i * 0.15}s`;
          const borderStyle = i === numCircles - 1 ? "dashed" : "solid";

          return (
            <div
              key={i}
              className="absolute animate-ripple rounded-full border border-brand shadow-[0_0_15px_rgba(0,240,255,0.05)]"
              style={
                {
                  width: `${size}px`,
                  height: `${size}px`,
                  opacity,
                  animationDelay,
                  borderStyle,
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%) scale(1)",
                } as CSSProperties
              }
            />
          );
        })}
      </div>
    );
  }
);

Ripple.displayName = "Ripple";
