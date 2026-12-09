import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./DropDown.css";

export interface DropDownProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Optional label above the main content */
  label?: string;
  /** Optional left-side icon (e.g., credit card icon) */
  leftIcon?: ReactNode;
  /** Loading state — shows ellipses instead of text */
  loading?: boolean;
  children?: ReactNode;
}

/**
 * A dropdown trigger (select box) with optional label, left icon, and loading state.
 *
 * The component is just the trigger — the consumer manages the dropdown menu.
 * The chevron on the right is always present as the dropdown indicator.
 */
export const DropDown = forwardRef<HTMLButtonElement, DropDownProps>(function DropDown(
  { label, leftIcon, loading = false, className, children, type = "button", ...rest },
  ref,
) {
  const classes = ["ds-drop-down", className].filter(Boolean).join(" ");

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-drop-down"
      data-has-label={label ? "true" : undefined}
      data-has-left-icon={leftIcon ? "true" : undefined}
      data-loading={loading || undefined}
      {...rest}
    >
      {label && <span className="ds-drop-down__label">{label}</span>}
      <span className="ds-drop-down__content">
        {leftIcon && <span className="ds-drop-down__left-icon">{leftIcon}</span>}
        <span className="ds-drop-down__text">{children}</span>
        <svg
          className="ds-drop-down__ellipses"
          viewBox="0 0 36 8"
          width="36"
          height="8"
          aria-hidden
          focusable="false"
        >
          <circle cx="4" cy="4" r="4" fill="white" />
          <circle cx="18" cy="4" r="4" fill="#B0B0B0" />
          <circle cx="32" cy="4" r="4" fill="#222222" />
        </svg>
        <svg
          className="ds-drop-down__chevron"
          viewBox="0 0 16 16"
          width="16"
          height="16"
          aria-hidden
          focusable="false"
        >
          <path
            d="M2.66667 6L8 11.3333L13.3333 6"
            stroke="currentColor"
            strokeWidth="1.77778"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
});
