import { forwardRef, useState } from "react";
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import "./Toggle.css";

export type ToggleSize = "sm" | "md";

export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "defaultChecked"> {
  /** Figma: Size */
  size?: ToggleSize;
  /** Figma: Status — controlled. */
  checked?: boolean;
  /** Starting state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Figma 218:1869: Label text displayed to the left of the switch. */
  label?: string;
  /** Figma 218:1869: Subtext displayed under the label. */
  description?: string;
  children?: ReactNode;
}

/**
 * On/off switch matching Figma Toggle (234:4190) and Toggle with Labels (218:1869).
 */
export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  {
    size = "md",
    checked,
    defaultChecked = false,
    onCheckedChange,
    label,
    description,
    className,
    children,
    onClick,
    type = "button",
    ...rest
  },
  ref,
) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const text = label ?? children;

  const handle = (e: MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (checked === undefined) setInner(!on);
    onCheckedChange?.(!on);
  };

  const classes = [
    "ds-toggle",
    `ds-toggle--${size}`,
    on && "ds-toggle--checked",
    text && "ds-toggle--with-label",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={type}
      role="switch"
      aria-checked={on}
      className={classes}
      data-testid="ds-toggle"
      onClick={handle}
      {...rest}
    >
      {text ? (
        <span className="ds-toggle__text">
          <span className="ds-toggle__label">{text}</span>
          {description ? <span className="ds-toggle__description">{description}</span> : null}
        </span>
      ) : null}
      <span className="ds-toggle__track" aria-hidden>
        <span className="ds-toggle__thumb" />
      </span>
    </button>
  );
});
