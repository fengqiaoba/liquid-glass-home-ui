import React from "react";

export interface SheetLayoutProps {
  children: React.ReactNode;
  footer?: React.ReactNode;
  footerTestId?: string;
}

/**
 * Standard 3-part drawer interior: scrollable body paired with a sticky single-row
 * 71px footer bar (10px top + 48px CTA + 16px bottom safe area).
 * Rendered directly inside `.sheet-container` (flex-direction: column).
 */
export const SheetLayout: React.FC<SheetLayoutProps> = ({ children, footer, footerTestId }) => {
  return (
    <>
      <div className={`sheet-body ${footer ? "" : "no-footer"}`.trim()}>{children}</div>
      {footer ? (
        <div className="sheet-footer" data-sheet-footer={footerTestId || "1"}>
          {footer}
        </div>
      ) : null}
    </>
  );
};
