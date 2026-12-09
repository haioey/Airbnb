import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./MapChip.css";

export interface MapChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Whether the chip is in the selected state (dark bg, white text) */
  selected?: boolean;
  /** Whether the chip is in the viewed state (grey bg, border) */
  viewed?: boolean;
  /** Whether the chip is in the favorited state (shows heart icon) */
  favorited?: boolean;
  children?: ReactNode;
}

/**
 * A pill-shaped price chip for maps.
 *
 * Shows a price (like "$99") with visual feedback for hover/press and persistent states
 * for selected/viewed/favorited. The Favorited state includes a heart icon.
 */
export const MapChip = forwardRef<HTMLButtonElement, MapChipProps>(function MapChip(
  { selected = false, viewed = false, favorited = false, className, children, type = "button", ...rest },
  ref,
) {
  const classes = ["ds-map-chip", className].filter(Boolean).join(" ");

  // Determine the data-state attribute based on boolean props
  // Priority: favorited > selected > viewed > default
  const state = favorited ? "favorited" : selected ? "selected" : viewed ? "viewed" : "default";

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-map-chip"
      data-state={state}
      {...rest}
    >
      {children}
      {favorited && (
        <svg
          className="ds-map-chip__heart"
          viewBox="0 0 16 16"
          width="16"
          height="16"
          aria-hidden
          focusable="false"
        >
          <rect width="16" height="16" fill="white" />
          <path
            d="M4.66667 2C2.826 2 1.33333 3.47733 1.33333 5.3C1.33333 6.77133 1.91667 10.2633 7.65867 13.7933C7.76152 13.8559 7.8796 13.889 8 13.889C8.1204 13.889 8.23848 13.8559 8.34133 13.7933C14.0833 10.2633 14.6667 6.77133 14.6667 5.3C14.6667 3.47733 13.174 2 11.3333 2C9.49267 2 8 4 8 4C8 4 6.50733 2 4.66667 2Z"
            fill="var(--color-primary)"
          />
        </svg>
      )}
    </button>
  );
});
