import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export interface SegmentedOption<T extends string = string> {
  value: T;
  label: string;
  badge?: string | number;
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string = string> {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Apple iOS 26 Liquid Glass Segmented Control.
 * Features a smoothly sliding glass indicator pill calculated from real DOM geometry
 * (cubic-bezier(0.32, 0.72, 0, 1)) and full WAI-ARIA tablist keyboard navigation.
 */
export function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = "md",
  className = "",
}: SegmentedControlProps<T>): React.ReactElement {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const activeIdx = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  );

  const measure = useCallback(() => {
    const track = trackRef.current;
    const activeBtn = btnRefs.current[activeIdx];
    if (!track || !activeBtn) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [activeIdx]);

  useLayoutEffect(() => {
    measure();
  }, [measure, options.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(track);
    return () => ro.disconnect();
  }, [measure]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (options.length <= 1) return;
    let delta = 0;
    if (e.key === "ArrowRight") delta = 1;
    else if (e.key === "ArrowLeft") delta = -1;
    else if (e.key === "Home") {
      e.preventDefault();
      const first = options.find((o) => !o.disabled);
      if (first) onChange(first.value);
      return;
    } else if (e.key === "End") {
      e.preventDefault();
      const rev = [...options].reverse().find((o) => !o.disabled);
      if (rev) onChange(rev.value);
      return;
    }
    if (!delta) return;
    e.preventDefault();
    for (let step = 1; step <= options.length; step++) {
      const nextIdx = (activeIdx + delta * step + options.length) % options.length;
      const cand = options[nextIdx];
      if (cand && !cand.disabled) {
        onChange(cand.value);
        btnRefs.current[nextIdx]?.focus();
        break;
      }
    }
  };

  return (
    <div
      ref={trackRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`lg-seg-bar ${size === "sm" ? "is-compact" : ""} ${className}`.trim()}
      onKeyDown={handleKeyDown}
    >
      <div
        className={`lg-seg-pill ${indicator.ready ? "is-ready" : ""}`}
        aria-hidden="true"
        style={{
          width: `${indicator.width}px`,
          transform: `translate3d(${indicator.left}px, 0, 0)`,
        }}
      />
      {options.map((opt, idx) => {
        const isActive = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            disabled={opt.disabled}
            className={`lg-seg-btn ${isActive ? "active" : ""}`}
            onClick={() => {
              if (!opt.disabled && opt.value !== value) {
                onChange(opt.value);
              }
            }}
          >
            <span className="lg-seg-label">{opt.label}</span>
            {opt.badge !== undefined && <span className="lg-seg-badge">{opt.badge}</span>}
          </button>
        );
      })}
    </div>
  );
}
