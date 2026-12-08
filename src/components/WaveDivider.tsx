import React from "react";

interface WaveDividerProps {
  variant?: "top" | "bottom";
  fillClass?: string;
  className?: string;
}

export function WaveDivider({
  variant = "bottom",
  fillClass = "fill-background",
  className = "",
}: WaveDividerProps) {
  if (variant === "top") {
    return (
      <div className={`w-full overflow-hidden leading-[0] ${className}`}>
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="w-full h-[40px] md:h-[60px] block"
        >
          <path
            d="M0,80 C360,0 720,60 1080,20 C1260,0 1380,10 1440,30 L1440,80 Z"
            className={fillClass}
          />
        </svg>
      </div>
    );
  }

  return (
    <div className={`w-full overflow-hidden leading-[0] ${className}`}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-[40px] md:h-[60px] block"
      >
        <path
          d="M0,30 C180,60 360,0 720,40 C1080,80 1260,20 1440,50 L1440,0 L0,0 Z"
          className={fillClass}
        />
      </svg>
    </div>
  );
}
