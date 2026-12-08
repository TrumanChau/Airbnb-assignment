import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./TextInput.css";

export type TextInputIcon = "calendar" | null;

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Label text above the input */
  label?: string;
  /** Helper text below the input */
  helperText?: string;
  /** Error state */
  error?: boolean;
  /** Error message (shown when error is true) */
  errorMessage?: string;
  /** Icon to show inside the input */
  icon?: TextInputIcon;
  children?: ReactNode;
}

/**
 * Single-line text input with label, helper text, and optional icon.
 *
 * The ref points to the `<input>`, so form libraries (register) and focus() work as they are.
 */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { label, helperText, error = false, errorMessage, icon = null, className, children, id: idProp, "aria-describedby": describedBy, value, defaultValue, disabled, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helpId = `${id}-help`;

  const hasValue = (value !== undefined && value !== "") || (defaultValue !== undefined && defaultValue !== "");
  const classes = [
    "ds-textinput",
    hasValue && "ds-textinput--filled",
    error && "ds-textinput--error",
    disabled && "ds-textinput--disabled",
    className,
  ].filter(Boolean).join(" ");

  const helperId = error && errorMessage ? helpId : helperText ? helpId : undefined;
  const described = [describedBy, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={classes} data-testid="ds-textinput">
      {label ? (
        <label className="ds-textinput__label" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <div className="ds-textinput__field-wrapper">
        {error && (
          <svg className="ds-textinput__icon--error" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M8 1L15 14H1L8 1Z" fill="currentColor" />
            <path d="M8 6V9M8 11V11.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        )}
        <input
          ref={ref}
          id={id}
          className="ds-textinput__field"
          aria-invalid={error || undefined}
          aria-describedby={described}
          disabled={disabled}
          value={value}
          defaultValue={defaultValue}
          {...rest}
        />
        {icon === "calendar" && (
          <svg className="ds-textinput__icon" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M5 1V3M11 1V3M2 6H14M3 3H13C13.5523 3 14 3.44772 14 4V13C14 13.5523 13.5523 14 13 14H3C2.44772 14 2 13.5523 2 13V4C2 3.44772 2.44772 3 3 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      {error && errorMessage ? (
        <span id={helpId} className="ds-textinput__help">
          {errorMessage}
        </span>
      ) : helperText ? (
        <span id={helpId} className="ds-textinput__help">
          {helperText}
        </span>
      ) : null}
      {children}
    </div>
  );
});
