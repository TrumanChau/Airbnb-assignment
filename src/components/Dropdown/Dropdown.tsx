import { forwardRef, useEffect, useId, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode, SelectHTMLAttributes } from "react";
import "./Dropdown.css";
import { useText } from "../../lib/i18n";

export type DropdownType = "default" | "inline";
export type DropdownSize = "sm" | "md" | "lg";
export type DropdownIcon = "chevron" | "cc" | null;

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

// div の defaultValue は string | number | readonly string[] い our string と衝突する。
export interface DropdownProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Figma: Type */
  type?: DropdownType;
  /** Figma: Size */
  size?: DropdownSize;
  /** Figma: Disabled */
  disabled?: boolean;
  /** Figma: Invalid */
  invalid?: boolean;
  /** Figma: Loading */
  loading?: boolean;
  /** Figma: Icon */
  icon?: DropdownIcon;
  /** Use native <select> element instead of custom dropdown */
  native?: boolean;
  label?: string;
  items?: DropdownOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  helperText?: string;
  /** Not named onSelect, because onSelect is already a native DOM event and can't be used. */
  onValueChange?: (value: string) => void;
  /** Native select onChange handler */
  onChange?: SelectHTMLAttributes<HTMLSelectElement>["onChange"];
  children?: ReactNode;
}

/**
 * A unified dropdown component that can be either a custom dropdown or a native select.
 *
 * Custom mode (default): Follows the WAI-ARIA combobox + listbox pattern.
 * Native mode (native={true}): Uses native <select> element for better mobile experience.
 *
 * Use native mode when you don't need custom option formatting.
 * Use custom mode when options need custom formatting (icons, images, etc.).
 */
export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(function Dropdown(
  { type = "default", size = "md", disabled = false, invalid = false, loading = false, icon = "chevron", native = false, label, items = [], value, defaultValue, placeholder: placeholderProp, helperText, onValueChange, onChange, className, children, ...rest },
  ref,
) {
  const t = useText();
  const placeholder = placeholderProp ?? t.selectPlaceholder;
  const base = useId();
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(defaultValue ?? "");
  const [activeIndex, setActiveIndex] = useState(-1);
  const root = useRef<HTMLDivElement | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  const selected = value ?? inner;
  const usable = items.map((_, i) => i).filter((i) => !items[i]?.disabled);
  const current = items.find((o) => o.value === selected);

  const choose = (index: number) => {
    const option = items[index];
    if (!option || option.disabled) return;
    if (value === undefined) setInner(option.value);
    onValueChange?.(option.value);
    setOpen(false);
    trigger.current?.focus();
  };

  // 外を叩いたら閉じる。開いている時だけ聞く。
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const move = (delta: number) => {
    if (!usable.length) return;
    const at = usable.indexOf(activeIndex);
    const next = at === -1 ? usable[0] : usable[(at + delta + usable.length) % usable.length];
    if (next !== undefined) setActiveIndex(next);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      setOpen(true);
      const start = items.findIndex((o) => o.value === selected);
      setActiveIndex(start >= 0 ? start : (usable[0] ?? -1));
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Home") { e.preventDefault(); setActiveIndex(usable[0] ?? -1); }
    else if (e.key === "End") { e.preventDefault(); setActiveIndex(usable[usable.length - 1] ?? -1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(activeIndex); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "Tab") setOpen(false);
  };

  const classes = ["ds-dropdown", `ds-dropdown--${type}`, `ds-dropdown--${size}`, loading && "ds-dropdown--loading", className].filter(Boolean).join(" ");
  const listId = `${base}-list`;
  const labelId = `${base}-label`;
  const helpId = `${base}-help`;

  // Native select mode
  if (native) {
    const initial = placeholder && value === undefined && defaultValue === undefined ? { defaultValue: "" } : {};
    return (
      <div ref={ref} className={classes} data-testid="ds-dropdown" aria-disabled={disabled || undefined} {...rest}>
        {label ? <span id={labelId} className="ds-dropdown__label">{label}</span> : null}
        <div className="ds-dropdown__field">
          <select
            className="ds-dropdown__native"
            aria-labelledby={label ? labelId : undefined}
            aria-invalid={invalid || undefined}
            aria-describedby={helperText ? helpId : undefined}
            disabled={disabled || loading}
            value={value}
            {...initial}
            onChange={(e) => {
              onValueChange?.(e.target.value);
              onChange?.(e);
            }}
          >
            {placeholder ? (
              <option value="" disabled>
                {placeholder}
              </option>
            ) : null}
            {items.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
          {loading ? (
            <span className="ds-dropdown__loading">
              <svg width="36" height="8" viewBox="0 0 36 8" fill="none" aria-hidden>
                <circle cx="4" cy="4" r="4" fill="white" />
                <circle cx="18" cy="4" r="4" fill="#B0B0B0" />
                <circle cx="32" cy="4" r="4" fill="#222222" />
              </svg>
            </span>
          ) : (
            <>
              {icon === "chevron" ? (
                <svg className="ds-dropdown__chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden focusable="false">
                  <path d="M2.66667 6L8 11.3333L13.3333 6" stroke="currentColor" strokeWidth="1.77778" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : icon === "cc" ? (
                <svg className="ds-dropdown__chevron" viewBox="0 0 42 31" width="42" height="31" fill="none" aria-hidden>
                  <rect x="1" y="1" width="40" height="29" rx="2" stroke="currentColor" strokeWidth="2" />
                  <line x1="2" y1="7" x2="40" y2="7" stroke="currentColor" strokeWidth="2" />
                  <circle cx="32" cy="25" r="1" fill="currentColor" />
                  <circle cx="36" cy="25" r="1" fill="currentColor" />
                </svg>
              ) : null}
            </>
          )}
        </div>
        {helperText ? (
          <span id={helpId} className={invalid ? "ds-dropdown__help ds-dropdown__help--invalid" : "ds-dropdown__help"}>
            {helperText}
          </span>
        ) : null}
        {children}
      </div>
    );
  }

  // Custom dropdown mode
  return (
    <div ref={ref} className={classes} data-testid="ds-dropdown" aria-disabled={disabled || undefined} {...rest}>
      {label ? <span id={labelId} className="ds-dropdown__label">{label}</span> : null}
      <div ref={root} className="ds-dropdown__field">
        <button
          type="button"
          ref={trigger}
          className="ds-dropdown__trigger"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={listId}
          aria-labelledby={label ? labelId : undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={helperText ? helpId : undefined}
          aria-activedescendant={open && activeIndex >= 0 ? `${base}-o-${activeIndex}` : undefined}
          disabled={disabled || loading}
          onClick={() => setOpen((v) => !v)}
          onKeyDown={onKeyDown}
        >
          {loading ? (
            <span className="ds-dropdown__loading">
              <svg width="36" height="8" viewBox="0 0 36 8" fill="none" aria-hidden>
                <circle cx="4" cy="4" r="4" fill="white" />
                <circle cx="18" cy="4" r="4" fill="#B0B0B0" />
                <circle cx="32" cy="4" r="4" fill="#222222" />
              </svg>
            </span>
          ) : (
            <>
              <span className={current ? "ds-dropdown__value" : "ds-dropdown__placeholder"}>
                {current?.label ?? placeholder}
              </span>
              {icon === "chevron" ? (
                <svg className="ds-dropdown__chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden focusable="false">
                  <path d="M2.66667 6L8 11.3333L13.3333 6" stroke="currentColor" strokeWidth="1.77778" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : icon === "cc" ? (
                <svg className="ds-dropdown__chevron" viewBox="0 0 42 31" width="42" height="31" fill="none" aria-hidden>
                  <rect x="1" y="1" width="40" height="29" rx="2" stroke="currentColor" strokeWidth="2" />
                  <line x1="2" y1="7" x2="40" y2="7" stroke="currentColor" strokeWidth="2" />
                  <circle cx="32" cy="25" r="1" fill="currentColor" />
                  <circle cx="36" cy="25" r="1" fill="currentColor" />
                </svg>
              ) : null}
            </>
          )}
        </button>

        <ul id={listId} role="listbox" className="ds-dropdown__list" aria-labelledby={label ? labelId : undefined} hidden={!open}>
          {items.map((option, i) => (
            <li
              key={option.value}
              id={`${base}-o-${i}`}
              role="option"
              className="ds-dropdown__option"
              aria-selected={option.value === selected}
              aria-disabled={option.disabled || undefined}
              data-active={i === activeIndex || undefined}
              // ポインターを移さないので mousedown で処理する(blur より先に起こる)。
              onMouseDown={(e) => { e.preventDefault(); choose(i); }}
              onMouseEnter={() => setActiveIndex(i)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      </div>
      {helperText ? (
        <span id={helpId} className={invalid ? "ds-dropdown__help ds-dropdown__help--invalid" : "ds-dropdown__help"}>
          {helperText}
        </span>
      ) : null}
      {children}
    </div>
  );
});
