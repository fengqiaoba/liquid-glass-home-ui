import React, { useState } from "react";
import { Icon } from "../icons/react/Icons";

export interface CollapsibleBadge {
  text: string;
  tone?: "red" | "amber" | "cool" | "teal" | "neutral";
}

export interface CollapsibleSectionProps {
  title: string;
  summary?: string;
  badge?: CollapsibleBadge;
  expandHint?: string;
  collapseHint?: string;
  defaultOpen?: boolean;
  testId?: string;
  children: React.ReactNode;
}

/**
 * Apple iOS 26 Liquid Glass progressive-disclosure collapsible section.
 * Keeps 80% high-frequency controls exposed while neatly folding 20% secondary settings,
 * using CSS grid-template-rows animation and HTML `inert` for focus isolation when closed.
 */
export const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  title,
  summary,
  badge,
  expandHint,
  collapseHint = "收起",
  defaultOpen = false,
  testId,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const hintText = open ? (expandHint ? collapseHint : undefined) : expandHint;

  return (
    <div
      className={`collapsible-card ${open ? "is-open" : ""}`}
      data-collapsible={testId || "section"}
      data-collapsible-open={open ? "1" : "0"}
    >
      <button
        type="button"
        className="collapsible-header"
        aria-expanded={open}
        data-collapsible-trigger={testId || "section"}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="collapsible-title">{title}</span>
        <span className="collapsible-right">
          {badge ? (
            <span
              className={`collapsible-badge is-${badge.tone || "neutral"}`}
              data-collapsible-badge={testId || "section"}
            >
              {badge.text}
            </span>
          ) : null}
          {!badge && summary && !open ? (
            <span className="collapsible-summary">{summary}</span>
          ) : null}
          {hintText ? <span className="collapsible-hint">{hintText}</span> : null}
          <span className="collapsible-chevron" aria-hidden="true">
            <Icon name="chevronDown" className="xs" />
          </span>
        </span>
      </button>
      <div className="collapsible-panel" aria-hidden={!open} inert={!open}>
        <div className="collapsible-inner">
          <div className="collapsible-content">{children}</div>
        </div>
      </div>
    </div>
  );
};
