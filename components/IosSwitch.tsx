import React from "react";

export interface IosSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  disabled?: boolean;
  className?: string;
  stopPropagation?: boolean;
}

/**
 * Accessible Apple iOS 26 toggle switch using native `<button role="switch">`
 * for built-in Enter/Space activation and screen-reader state announcements.
 */
export const IosSwitch: React.FC<IosSwitchProps> = React.memo(
  ({
    checked,
    onChange,
    label,
    disabled = false,
    className = "",
    stopPropagation = false,
  }) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (stopPropagation) e.stopPropagation();
      if (disabled) return;
      onChange(!checked);
    };

    return (
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        className={`ios-switch ${checked ? "on" : ""} ${className}`.trim()}
        onClick={handleClick}
      />
    );
  }
);

IosSwitch.displayName = "IosSwitch";
