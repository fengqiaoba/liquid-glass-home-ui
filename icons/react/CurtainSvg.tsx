import React from "react";

export interface CurtainSvgProps {
  /** Curtain opening percentage from 0 (fully closed) to 100 (fully open) */
  openPct: number;
  size?: number;
  className?: string;
}

/**
 * Dynamic single-side right-stacking motorized curtain SVG (0-100% live pleats).
 * Aligned to the 24x24 SF Symbols 6 geometric icon grid (stroke-width 1.75).
 */
export const CurtainSvg: React.FC<CurtainSvgProps> = React.memo(({ openPct, size, className = "" }) => {
  const pct = Math.max(0, Math.min(100, openPct));
  const clothW = Math.max(2.8, 15.6 * (1 - pct / 100) + 2.8 * (pct / 100));
  const leftX = 19.8 - clothW;
  const pleat1 = leftX + clothW * 0.34;
  const pleat2 = leftX + clothW * 0.67;
  const singlePleat = leftX + clothW * 0.5;

  return (
    <svg
      className={`svg-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <g strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M3.0 4.4h18.0" />
        <rect
          x="4.2"
          y="6.6"
          width="15.6"
          height="12.8"
          rx="1.8"
          opacity={0.24}
          strokeWidth={1.4}
        />
        <rect
          x={leftX.toFixed(2)}
          y="5.5"
          width={clothW.toFixed(2)}
          height="14.2"
          rx="1.3"
          fill="currentColor"
          fillOpacity={0.2}
          strokeWidth={1.65}
        />
        {clothW > 6.4 ? (
          <>
            <line
              x1={pleat1.toFixed(2)}
              y1="6.7"
              x2={pleat1.toFixed(2)}
              y2="18.5"
              strokeWidth={1.25}
              opacity={0.56}
            />
            <line
              x1={pleat2.toFixed(2)}
              y1="6.7"
              x2={pleat2.toFixed(2)}
              y2="18.5"
              strokeWidth={1.25}
              opacity={0.56}
            />
          </>
        ) : clothW > 4.2 ? (
          <line
            x1={singlePleat.toFixed(2)}
            y1="6.7"
            x2={singlePleat.toFixed(2)}
            y2="18.5"
            strokeWidth={1.25}
            opacity={0.56}
          />
        ) : null}
      </g>
    </svg>
  );
});

CurtainSvg.displayName = "CurtainSvg";

export interface CurtainProgressDiscProps {
  /** Curtain opening percentage from 0 to 100 */
  openPct: number;
  /** Disable ring transition while dragging for 60fps feedback */
  isDragging?: boolean;
}

/**
 * Circular Liquid Glass icon disc with synchronized 60fps clockwise SVG progress ring.
 */
export const CurtainProgressDisc: React.FC<CurtainProgressDiscProps> = React.memo(
  ({ openPct, isDragging = false }) => {
    const pct = Math.max(0, Math.min(100, openPct));
    const isClosed = pct <= 1;
    const isFull = pct >= 99;
    const r = 15.6;
    const circumference = 2 * Math.PI * r;
    const dashOffset = circumference * (1 - pct / 100);

    return (
      <span
        className={`icon-disc sm curtain-ring-disc ${
          isFull ? "is-full" : !isClosed ? "is-partial" : "is-closed"
        } ${isDragging ? "is-dragging" : ""}`.trim()}
        data-curtain-pct={Math.round(pct)}
      >
        <svg className="curtain-ring-svg" viewBox="0 0 34 34" aria-hidden="true">
          <circle className="curtain-ring-track" cx="17" cy="17" r={r} />
          <circle
            className="curtain-ring-fill"
            cx="17"
            cy="17"
            r={r}
            strokeDasharray={circumference.toFixed(2)}
            strokeDashoffset={dashOffset.toFixed(2)}
          />
        </svg>
        <CurtainSvg openPct={pct} className="sm" />
      </span>
    );
  }
);

CurtainProgressDisc.displayName = "CurtainProgressDisc";
