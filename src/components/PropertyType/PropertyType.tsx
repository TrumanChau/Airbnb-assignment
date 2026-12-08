import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./PropertyType.css";

export interface PropertyTypeProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Selected state */
  selected?: boolean;
  /** Property type icon */
  icon?: ReactNode;
  /** Property type label */
  label?: string;
}

export const PropertyType = forwardRef<HTMLButtonElement, PropertyTypeProps>(function PropertyType(
  { selected = false, icon, label, className, type = "button", disabled, ...rest },
  ref,
) {
  const classes = ["ds-property-type", selected && "ds-property-type--selected", className].filter(Boolean).join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-testid="ds-property-type" aria-pressed={selected} disabled={disabled} {...rest}>
      {icon && <span className="ds-property-type__icon">{icon}</span>}
      {label && <span className="ds-property-type__label">{label}</span>}
    </button>
  );
});
