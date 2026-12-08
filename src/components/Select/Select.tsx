import { forwardRef, useId } from "react";
import type { SelectHTMLAttributes, ReactNode } from "react";
import "./Select.css";

export type SelectSize = "sm" | "md" | "lg";

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  /** Figma: Size */
  size?: SelectSize;
  /** Figma: Invalid */
  invalid?: boolean;
  label?: string;
  children?: ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { size = "md", invalid = false, label, className, children, id: idProp, ...rest },
  ref,
) {
  const autoId = useId();
  // 밖에서 id 를 주면 그것을 쓴다. 안 그러면 라벨의 htmlFor 가 엉뚱한 id 를 가리킨다.
  const id = idProp ?? autoId;
  const classes = ["ds-select", `ds-select--${size}`, className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-testid="ds-select">
      {label ? (
        <label className="ds-select__label" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <select ref={ref} id={id} className="ds-select__field" aria-invalid={invalid || undefined} {...rest}>{children}</select>
    </div>
  );
});
