import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import "./MapChip.css";

export interface MapChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Price text to display */
  price: string;
  /** Figma: Selected state */
  selected?: boolean;
  /** Figma: Viewed state */
  viewed?: boolean;
  /** Figma: Favorited state (shows heart icon) */
  favorited?: boolean;
}

export const MapChip = forwardRef<HTMLButtonElement, MapChipProps>(function MapChip(
  { price, selected = false, viewed = false, favorited = false, className, type = "button", disabled, ...rest },
  ref,
) {
  const classes = [
    "ds-map-chip",
    selected && "ds-map-chip--selected",
    viewed && "ds-map-chip--viewed",
    favorited && "ds-map-chip--favorited",
    className,
  ].filter(Boolean).join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-testid="ds-map-chip" disabled={disabled} {...rest}>
      <span>{price}</span>
      {favorited && (
        <svg className="ds-map-chip__heart" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M4.66667 2C2.826 2 1.33333 3.47733 1.33333 5.3C1.33333 6.77133 1.91667 10.2633 7.65867 13.7933C7.76152 13.8559 7.8796 13.889 8 13.889C8.1204 13.889 8.23848 13.8559 8.34133 13.7933C14.0833 10.2633 14.6667 6.77133 14.6667 5.3C14.6667 3.47733 13.174 2 11.3333 2C9.49267 2 8 4 8 4C8 4 6.50733 2 4.66667 2Z" fill="currentColor"/>
        </svg>
      )}
    </button>
  );
});
