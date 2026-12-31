import React, { useRef, useState } from "react";

export interface LiquidRangeProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
  "aria-label"?: string;
  onLiveChange?: (val: number) => void;
  onCommit: (val: number) => void;
  onCancel?: () => void;
}

const THUMB_HALF_PX = 12;

/**
 * Apple iOS 26 Liquid Glass range slider.
 * Features 34px ergonomic hit target, 60fps pointer capture dragging,
 * pointercancel rollback protection, and full WAI-ARIA slider keyboard navigation.
 */
export const LiquidRange: React.FC<LiquidRangeProps> = React.memo(
  ({
    min,
    max,
    step = 1,
    value,
    className = "ios-range",
    disabled = false,
    ariaLabel,
    "aria-label": ariaLabelAttr,
    onLiveChange,
    onCommit,
    onCancel,
  }) => {
    const resolvedAriaLabel = ariaLabel ?? ariaLabelAttr;
    const rootRef = useRef<HTMLDivElement | null>(null);
    const [dragVal, setDragVal] = useState<number | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const activePointerIdRef = useRef<number | null>(null);
    const latestValRef = useRef(value);

    const snapValue = (raw: number): number => {
      if (max <= min) return min;
      const clamped = Math.max(min, Math.min(max, raw));
      const steps = Math.round((clamped - min) / step);
      const snapped = min + steps * step;
      const bounded = Math.max(min, Math.min(max, snapped));
      return Number(bounded.toFixed(4));
    };

    const calcFromClientX = (clientX: number): number => {
      const el = rootRef.current;
      if (!el || max <= min) return snapValue(value);
      const rect = el.getBoundingClientRect();
      const usable = Math.max(1, rect.width - THUMB_HALF_PX * 2);
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left - THUMB_HALF_PX) / usable));
      return snapValue(min + ratio * (max - min));
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (disabled) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      activePointerIdRef.current = e.pointerId;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore pointer capture failures in synthetic environments
      }
      const next = calcFromClientX(e.clientX);
      latestValRef.current = next;
      setDragVal(next);
      onLiveChange?.(next);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (disabled || activePointerIdRef.current !== e.pointerId) return;
      e.preventDefault();
      e.stopPropagation();
      const next = calcFromClientX(e.clientX);
      if (next !== latestValRef.current) {
        latestValRef.current = next;
        setDragVal(next);
        onLiveChange?.(next);
      }
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
      if (activePointerIdRef.current !== e.pointerId) return;
      e.preventDefault();
      e.stopPropagation();
      activePointerIdRef.current = null;
      setIsDragging(false);
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }
      const hasCoords = Number.isFinite(e.clientX) && (e.clientX !== 0 || e.clientY !== 0);
      const finalVal = hasCoords ? calcFromClientX(e.clientX) : latestValRef.current;
      latestValRef.current = finalVal;
      setDragVal(null);
      onLiveChange?.(finalVal);
      onCommit(finalVal);
    };

    const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
      if (activePointerIdRef.current !== e.pointerId) return;
      activePointerIdRef.current = null;
      setIsDragging(false);
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }
      setDragVal(null);
      onCancel?.();
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return;
      const cur = dragVal !== null ? dragVal : value;
      const bigStep = step * 5;
      let next: number | null = null;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") next = snapValue(cur + step);
      else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = snapValue(cur - step);
      else if (e.key === "PageUp") next = snapValue(cur + bigStep);
      else if (e.key === "PageDown") next = snapValue(cur - bigStep);
      else if (e.key === "Home") next = min;
      else if (e.key === "End") next = max;
      if (next !== null) {
        e.preventDefault();
        e.stopPropagation();
        latestValRef.current = next;
        onLiveChange?.(next);
        onCommit(next);
      }
    };

    const shown = dragVal !== null ? dragVal : Math.max(min, Math.min(max, value));
    const ratio = max > min ? Math.max(0, Math.min(1, (shown - min) / (max - min))) : 0;
    const pct = ratio * 100;

    return (
      <div
        ref={rootRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={resolvedAriaLabel}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={shown}
        aria-disabled={disabled}
        data-liquid-range="1"
        data-value={shown}
        className={`${className} ${isDragging ? "is-dragging" : ""} ${disabled ? "is-disabled" : ""}`.trim()}
        style={
          {
            "--range-pct": `${pct.toFixed(2)}%`,
            "--range-ratio": ratio.toFixed(4),
          } as React.CSSProperties
        }
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="ios-range-track">
          <div className="ios-range-fill" />
        </div>
        <div className="ios-range-thumb" />
      </div>
    );
  }
);

LiquidRange.displayName = "LiquidRange";
