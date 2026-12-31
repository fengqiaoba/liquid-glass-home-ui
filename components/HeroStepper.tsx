import React from "react";

export interface HeroStepperProps {
  /** Current numeric value */
  value: number;
  /** Minimum allowed value */
  min: number;
  /** Maximum allowed value */
  max: number;
  /** Step increment (e.g., 0.5 for climate temperature, 1 for curtain percentage) */
  step?: number;
  /** Optional unit suffix when formatValue is not provided (e.g., "°", "%") */
  unit?: string;
  /** Custom value formatter (e.g., (v) => `${v.toFixed(1)}°`) */
  formatValue?: (val: number) => string;
  /** Callback invoked with clamped & snapped next value */
  onChange: (nextValue: number) => void;
  decrementLabel?: string;
  incrementLabel?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * Centered Liquid Glass Hero Stepper ([ - ] Value [ + ]).
 * Uses tabular numerals (tnum) and >= 44x44px hit targets for zero-misclick climate & shade tuning.
 */
export const HeroStepper: React.FC<HeroStepperProps> = React.memo(
  ({
    value,
    min,
    max,
    step = 1,
    unit = "",
    formatValue,
    onChange,
    decrementLabel = "Decrease value",
    incrementLabel = "Increase value",
    disabled = false,
    className = "",
  }) => {
    const decimals = String(step).includes(".") ? String(step).split(".")[1].length : 0;

    const applyDelta = (direction: -1 | 1) => {
      if (disabled) return;
      const raw = value + direction * step;
      const clamped = Math.max(min, Math.min(max, Number(raw.toFixed(Math.max(decimals, 2)))));
      if (clamped !== value) {
        onChange(clamped);
      }
    };

    const atMin = disabled || value <= min;
    const atMax = disabled || value >= max;
    const displayText = formatValue
      ? formatValue(value)
      : `${decimals > 0 ? value.toFixed(decimals) : Math.round(value)}${unit}`;

    return (
      <div className={`lg-hero-stepper ${className}`.trim()} role="group" aria-label="Numeric stepper">
        <button
          type="button"
          className="lg-stepper-btn"
          disabled={atMin}
          aria-label={decrementLabel}
          onClick={() => applyDelta(-1)}
        >
          <span aria-hidden="true">−</span>
        </button>
        <div className="lg-stepper-readout" aria-live="polite">
          {displayText}
        </div>
        <button
          type="button"
          className="lg-stepper-btn"
          disabled={atMax}
          aria-label={incrementLabel}
          onClick={() => applyDelta(1)}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>
    );
  }
);

HeroStepper.displayName = "HeroStepper";
