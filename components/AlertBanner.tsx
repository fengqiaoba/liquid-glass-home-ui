import React from "react";
import { Icon } from "../icons/react/Icons";

export interface AlertBannerProps {
  /** Number of pending alerts; when <= 0, the banner automatically collapses to 0px (renders null) */
  count: number;
  /** Semantic severity: red urgent vs amber maintenance */
  severity?: "urgent" | "maintenance";
  /** Primary single-line summary text */
  title: string;
  /** Optional right-side pill text (defaults to `${count} 项待处理`) */
  pillText?: string;
  /** Click handler to open the Alert & Live Center */
  onClick?: () => void;
  className?: string;
}

/**
 * Scheme A: 44px Layered Pending Alert Bar.
 * Occupies exactly 44px when alerts exist, and 0px (returns null) once cleared.
 */
export const AlertBanner: React.FC<AlertBannerProps> = React.memo(
  ({ count, severity = "urgent", title, pillText, onClick, className = "" }) => {
    if (count <= 0) return null;

    const isUrgent = severity === "urgent";
    const resolvedPill = pillText ?? `${count} 项待处理`;

    return (
      <button
        type="button"
        className={`alert-slim ${isUrgent ? "is-urgent" : "is-maintenance"} ${className}`.trim()}
        onClick={onClick}
        aria-label={`${title} ${resolvedPill}`}
      >
        <span className="alert-slim-icon" aria-hidden="true">
          <Icon name="alert" className="sm" />
          {isUrgent && <span className="alert-slim-dot" />}
        </span>
        <span className="alert-slim-title">{title}</span>
        <span className={`alert-slim-pill ${isUrgent ? "is-urgent" : "is-maintenance"}`}>
          <span>{resolvedPill}</span>
          <Icon name="chevron" className="xs" />
        </span>
      </button>
    );
  }
);

AlertBanner.displayName = "AlertBanner";
