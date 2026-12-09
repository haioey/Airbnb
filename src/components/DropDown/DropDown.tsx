import { forwardRef } from "react";
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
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
          <circle cx="4" cy="4" r="4" fill="var(--color-border-strong)" />
          <circle cx="18" cy="4" r="4" fill="var(--color-text-secondary)" />
          <circle cx="32" cy="4" r="4" fill="var(--color-text)" />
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

export interface DropDownMenuItem {
  id: string;
  label: string;
  leftIcon?: ReactNode;
  selected?: boolean;
}

export interface DropDownMenuProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma 233:1943 "Menu / Open" items */
  items: DropDownMenuItem[];
  onSelectItem?: (id: string) => void;
}

export const DropDownMenu = forwardRef<HTMLDivElement, DropDownMenuProps>(function DropDownMenu(
  { items, onSelectItem, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="listbox"
      className={["ds-drop-down-menu", className].filter(Boolean).join(" ")}
      data-testid="ds-drop-down-menu"
      {...rest}
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="option"
          aria-selected={Boolean(item.selected)}
          className={`ds-drop-down-menu__item ${item.selected ? "ds-drop-down-menu__item--selected" : ""}`}
          onClick={() => onSelectItem?.(item.id)}
        >
          {item.leftIcon && <span className="ds-drop-down__left-icon">{item.leftIcon}</span>}
          <span className="ds-drop-down-menu__label">{item.label}</span>
          {item.selected && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
      ))}
    </div>
  );
});

export interface DropDownOpenProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma 237:2184 "Drop down / Open" */
  onAction?: (action: string) => void;
}

export const DropDownOpen = forwardRef<HTMLDivElement, DropDownOpenProps>(function DropDownOpen(
  { onAction, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="menu"
      className={["ds-drop-down-open", className].filter(Boolean).join(" ")}
      data-testid="ds-drop-down-open"
      {...rest}
    >
      <button type="button" role="menuitem" className="ds-drop-down-open__item ds-drop-down-open__item--bold" onClick={() => onAction?.("Sign up")}>
        Sign up
      </button>
      <button type="button" role="menuitem" className="ds-drop-down-open__item" onClick={() => onAction?.("Log in")}>
        Log in
      </button>
      <hr className="ds-drop-down-open__divider" />
      <button type="button" role="menuitem" className="ds-drop-down-open__item" onClick={() => onAction?.("Host your home")}>
        Host your home
      </button>
      <button type="button" role="menuitem" className="ds-drop-down-open__item" onClick={() => onAction?.("Host an experience")}>
        Host an experience
      </button>
      <button type="button" role="menuitem" className="ds-drop-down-open__item" onClick={() => onAction?.("Help")}>
        Help
      </button>
    </div>
  );
});
