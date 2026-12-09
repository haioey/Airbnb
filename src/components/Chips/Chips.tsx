import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chips.css";

export interface ChipsProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: State=Select */
  selected?: boolean;
  children?: ReactNode;
}

export const Chips = forwardRef<HTMLButtonElement, ChipsProps>(function Chips(
  { selected = false, className, children, type = "button", ...rest },
  ref,
) {
  const classes = ["ds-chips", selected && "ds-chips--selected", className].filter(Boolean).join(" ");

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      aria-pressed={selected}
      data-testid="ds-chips"
      {...rest}
    >
      {children}
    </button>
  );
});
