import { forwardRef } from "react";
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import "./Navigation.css";

export type NavigationType = "main" | "stays" | "expanded";

export interface NavigationProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Type */
  type?: NavigationType;
  /** Logo slot (main navigation only) */
  logo?: ReactNode;
  /** Actions slot (main navigation only) */
  actions?: ReactNode;
  /** Search button click handler */
  onSearch?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  children?: ReactNode;
}

export const Navigation = forwardRef<HTMLDivElement, NavigationProps>(function Navigation(
  { type = "main", logo, actions, onSearch, className, children, ...rest },
  ref,
) {
  const classes = ["ds-navigation", `ds-navigation--${type}`, className].filter(Boolean).join(" ");

  if (type === "main") {
    return (
      <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
        <div className="ds-navigation__logo">{logo}</div>
        <div className="ds-navigation__search-dropdown">
          <div className="ds-navigation__search-items">
            <div className="ds-navigation__search-item">
              <span className="ds-navigation__search-label">Anywhere</span>
              <span className="ds-navigation__search-divider" />
              <span className="ds-navigation__search-label">Any week</span>
              <span className="ds-navigation__search-divider" />
              <span className="ds-navigation__search-placeholder">Add guests</span>
            </div>
          </div>
          <button type="button" className="ds-navigation__search-button" aria-label="Search" onClick={onSearch}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M7.33333 12.6667C10.2789 12.6667 12.6667 10.2789 12.6667 7.33333C12.6667 4.38781 10.2789 2 7.33333 2C4.38781 2 2 4.38781 2 7.33333C2 10.2789 4.38781 12.6667 7.33333 12.6667Z" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 14L11.2667 11.2667" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        <div className="ds-navigation__actions">{actions}</div>
      </nav>
    );
  }

  if (type === "stays") {
    return (
      <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
        <div className="ds-navigation__search-items">
          <span className="ds-navigation__search-label">Anywhere</span>
          <span className="ds-navigation__search-divider" />
          <span className="ds-navigation__search-label">Any week</span>
          <span className="ds-navigation__search-divider" />
          <span className="ds-navigation__search-placeholder">Add guests</span>
        </div>
        <button type="button" className="ds-navigation__search-button" aria-label="Search" onClick={onSearch}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M7.33333 12.6667C10.2789 12.6667 12.6667 10.2789 12.6667 7.33333C12.6667 4.38781 10.2789 2 7.33333 2C4.38781 2 2 4.38781 2 7.33333C2 10.2789 4.38781 12.6667 7.33333 12.6667Z" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14 14L11.2667 11.2667" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </nav>
    );
  }

  // Expanded
  return (
    <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
      <div className="ds-navigation__expanded-field">
        <span className="ds-navigation__expanded-label">Where</span>
        <span className="ds-navigation__expanded-placeholder">Search destinations</span>
      </div>
      <div className="ds-navigation__expanded-field">
        <span className="ds-navigation__expanded-label">Check in</span>
        <span className="ds-navigation__expanded-placeholder">Add dates</span>
      </div>
      <div className="ds-navigation__expanded-field">
        <span className="ds-navigation__expanded-label">Check out</span>
        <span className="ds-navigation__expanded-placeholder">Add dates</span>
      </div>
      <div className="ds-navigation__expanded-field">
        <span className="ds-navigation__expanded-label">Who</span>
        <span className="ds-navigation__expanded-placeholder">Add guests</span>
      </div>
      <button type="button" className="ds-navigation__expanded-button" aria-label="Search" onClick={onSearch}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {children}
    </nav>
  );
});
