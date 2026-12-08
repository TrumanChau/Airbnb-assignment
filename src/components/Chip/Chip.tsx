import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Select state */
  selected?: boolean;
  children?: ReactNode;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { selected = false, className, children, type = "button", disabled, ...rest },
  ref,
) {
  const classes = ["ds-chip", selected && "ds-chip--selected", className].filter(Boolean).join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-testid="ds-chip" aria-pressed={selected} disabled={disabled} {...rest}>
      {children}
    </button>
  );
});
