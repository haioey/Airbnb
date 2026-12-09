import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Navigation.css";

export type NavigationVariant = "main" | "stays" | "expanded";

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  /** Figma: Type */
  variant?: NavigationVariant;
  brand?: ReactNode;
  center?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}

function SearchIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="7" cy="7" r="4.75" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  );
}

function BrandLogo() {
  return (
    <span className="ds-navigation__brand">
      <svg width="30" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 3.5c-2.1 0-4 2.1-6.1 6.3-2.3 4.6-4.2 9.4-4.2 12.6 0 3.7 2.8 6.4 6.2 6.4 1.8 0 3.1-.8 4.1-2.1 1 1.3 2.3 2.1 4.1 2.1 3.4 0 6.2-2.7 6.2-6.4 0-3.2-1.9-8-4.2-12.6C20 5.6 18.1 3.5 16 3.5z" />
        <path d="M16 26.7c-1.8-2-3-4.3-3-6.2 0-1.7 1.3-3 3-3s3 1.3 3 3c0 1.9-1.2 4.2-3 6.2z" />
      </svg>
      <span>airbnb</span>
    </span>
  );
}

function StaysPill() {
  return (
    <div className="ds-navigation ds-navigation--stays">
      <div className="ds-navigation__stays-items">
        <span className="ds-navigation__stays-item">Anywhere</span>
        <span className="ds-navigation__divider" />
        <span className="ds-navigation__stays-item">Any week</span>
        <span className="ds-navigation__divider" />
        <span className="ds-navigation__stays-item ds-navigation__stays-item--muted">Add guests</span>
      </div>
      <button type="button" className="ds-navigation__search-btn" aria-label="Search">
        <SearchIcon size={14} />
      </button>
    </div>
  );
}

function ExpandedPill() {
  return (
    <div className="ds-navigation ds-navigation--expanded">
      <button type="button" className="ds-navigation__segment ds-navigation__segment--wide">
        <span className="ds-navigation__seg-label">Where</span>
        <span className="ds-navigation__seg-placeholder">Search destinations</span>
      </button>
      <span className="ds-navigation__divider" />
      <button type="button" className="ds-navigation__segment">
        <span className="ds-navigation__seg-label">Check-in</span>
        <span className="ds-navigation__seg-placeholder">Add dates</span>
      </button>
      <span className="ds-navigation__divider" />
      <button type="button" className="ds-navigation__segment">
        <span className="ds-navigation__seg-label">Check-out</span>
        <span className="ds-navigation__seg-placeholder">Add dates</span>
      </button>
      <span className="ds-navigation__divider" />
      <button type="button" className="ds-navigation__segment ds-navigation__segment--wide">
        <span className="ds-navigation__seg-label">Who</span>
        <span className="ds-navigation__seg-placeholder">Add guests</span>
      </button>
      <button type="button" className="ds-navigation__search-btn ds-navigation__search-btn--lg" aria-label="Search">
        <SearchIcon size={16} />
      </button>
    </div>
  );
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  { variant = "main", brand, center, actions, className, children, ...rest },
  ref,
) {
  if (variant === "stays" && !children) {
    return (
      <nav ref={ref} className={className} data-testid="ds-navigation" {...rest}>
        <StaysPill />
      </nav>
    );
  }

  if (variant === "expanded" && !children) {
    return (
      <nav ref={ref} className={className} data-testid="ds-navigation" {...rest}>
        <ExpandedPill />
      </nav>
    );
  }

  const classes = ["ds-navigation", `ds-navigation--${variant}`, className].filter(Boolean).join(" ");

  return (
    <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
      {children ?? (
        <>
          {brand ?? <BrandLogo />}
          <div className="ds-navigation__center">{center ?? <StaysPill />}</div>
          <div className="ds-navigation__actions">
            {actions ?? (
              <>
                <button type="button" className="ds-navigation__host">Become a Host</button>
                <button type="button" className="ds-navigation__globe" aria-label="Language">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <circle cx="8" cy="8" r="6.5" />
                    <ellipse cx="8" cy="8" rx="3" ry="6.5" />
                    <path d="M1.5 8h13" />
                  </svg>
                </button>
                <button type="button" className="ds-navigation__profile" aria-label="Account menu">
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M1 1h12M1 5h12M1 9h12" />
                  </svg>
                  <span className="ds-navigation__avatar">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <circle cx="8" cy="5.5" r="2.5" />
                      <path d="M3 13.5c0-2.5 2.2-4 5-4s5 1.5 5 4" />
                    </svg>
                    <span className="ds-navigation__status-dot" aria-hidden="true" />
                  </span>
                </button>
              </>
            )}
          </div>
        </>
      )}
    </nav>
  );
});
