import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardVariant = "default" | "elevated" | "outlined";
export type CardPadding = "sm" | "md" | "lg";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  children?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = "default", padding = "sm", className, children, ...rest },
  ref,
) {
  const classes = [
    "ds-card",
    `ds-card--${variant}`,
    `ds-card--pad-${padding}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {children}
    </div>
  );
});

export function CardStarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 1.2l2.06 4.18 4.61.67-3.34 3.25.79 4.6L8 11.73l-4.12 2.17.79-4.6L1.33 6.05l4.61-.67L8 1.2z" />
    </svg>
  );
}

export function CardHeartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="rgba(28,28,28,0.45)" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d="M12 20.5s-7.5-4.7-9.6-9.2C1.1 8.4 2.7 5 6.2 4.6c2-.2 3.8.8 4.8 2.3 1-1.5 2.8-2.5 4.8-2.3 3.5.4 5.1 3.8 3.8 6.7-2.1 4.5-9.6 9.2-9.6 9.2z" />
    </svg>
  );
}
